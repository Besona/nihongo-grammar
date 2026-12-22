import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HelpCircle, X } from 'lucide-react';
import { GRAMMAR_GLOSSARY } from '../data/glossary';
import { RichTextPart } from '../types';

const TermChip: React.FC<{ termKey: string }> = ({ termKey }) => {
  const def = GRAMMAR_GLOSSARY[termKey];
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [pos, setPos] = useState<{ placeBelow: boolean; shiftX: number }>({
    placeBelow: false,
    shiftX: 0,
  });

  const wrapRef = useRef<HTMLSpanElement>(null);
  const popRef = useRef<HTMLSpanElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (!open || !wrapRef.current || !popRef.current) return;
    const triggerRect = wrapRef.current.getBoundingClientRect();
    const popRect = popRef.current.getBoundingClientRect();
    const margin = 12;

    // Flip below if not enough room above sticky header
    const placeBelow = triggerRect.top - popRect.height - 12 < 60;

    // Compute horizontal clamp inside viewport
    const idealLeft = triggerRect.left + triggerRect.width / 2 - popRect.width / 2;
    let shiftX = 0;
    if (idealLeft < margin) {
      shiftX = margin - idealLeft;
    } else if (idealLeft + popRect.width > window.innerWidth - margin) {
      shiftX = window.innerWidth - margin - (idealLeft + popRect.width);
    }

    setPos({ placeBelow, shiftX });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
        setPinned(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setPinned(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!def) return <span>{termKey}</span>;

  const cancelClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    if (pinned) return;
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => setOpen(false), 140);
  };

  return (
    <span
      ref={wrapRef}
      className="relative inline-block"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (pinned) {
            setPinned(false);
            setOpen(false);
          } else {
            setPinned(true);
            setOpen(true);
          }
        }}
        className="inline-flex items-center font-medium text-[var(--accent-blue)] border-b border-dashed border-[var(--accent-blue)] hover:bg-[var(--accent-blue-soft)] px-0.5 rounded-t-xs transition-colors cursor-pointer leading-snug"
      >
        {def.term}
      </button>

      {open && (
        <span
          ref={popRef}
          role="dialog"
          aria-label={`术语解释：${def.term}`}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          style={{
            transform: `translateX(calc(-50% + ${pos.shiftX}px))`,
          }}
          className={`term-popover absolute left-1/2 z-50 w-[300px] sm:w-[330px] max-w-[90vw] rounded-xl p-4 text-left block ${
            pos.placeBelow ? 'top-full mt-2' : 'bottom-full mb-2'
          }`}
        >
          <span className="flex items-start justify-between gap-2 pb-2 mb-2 border-b border-[var(--border-color)]">
            <span className="flex items-baseline gap-2">
              <span className="inline-flex items-center gap-1 text-sm font-bold text-[var(--accent-blue)]">
                <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                {def.term}
              </span>
              <span className="text-[11px] font-jp text-[var(--text-muted)]">{def.jp}</span>
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPinned(false);
                setOpen(false);
              }}
              aria-label="关闭"
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>

          <span className="block space-y-2 text-xs leading-relaxed">
            <span className="block text-[var(--text-primary)] font-medium">{def.oneLiner}</span>
            <span className="block text-[var(--text-secondary)] bg-[var(--slide-subtle)] rounded-lg px-2.5 py-2">
              💡 {def.metaphor}
            </span>
            <span className="flex flex-wrap gap-1.5 pt-0.5">
              {def.examples.map((ex, idx) => (
                <span
                  key={idx}
                  className="font-jp text-[11px] px-2 py-0.5 rounded bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]"
                >
                  {ex}
                </span>
              ))}
            </span>
            <span className="block text-[10px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-color)]">
              课程详讲：{def.courseRef}
            </span>
          </span>
        </span>
      )}
    </span>
  );
};

export const RichText: React.FC<{ parts: RichTextPart[] }> = ({ parts }) => (
  <>
    {parts.map((part, i) => {
      if (typeof part === 'string') return <React.Fragment key={i}>{part}</React.Fragment>;
      if ('term' in part) return <TermChip key={i} termKey={part.term} />;
      if ('strong' in part)
        return (
          <strong key={i} className="font-semibold text-[var(--text-primary)]">
            {part.strong}
          </strong>
        );
      if ('blue' in part)
        return (
          <span key={i} className="font-semibold text-[var(--accent-blue)]">
            {part.blue}
          </span>
        );
      if ('red' in part)
        return (
          <span key={i} className="font-semibold text-[var(--accent-red)]">
            {part.red}
          </span>
        );
      return null;
    })}
  </>
);
