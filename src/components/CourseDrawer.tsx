import React, { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { COURSE_META, CURRICULUM_LIST } from '../data/curriculum';
import { LessonSection } from '../types';

interface CourseDrawerProps {
  open: boolean;
  onClose: () => void;
  sections: LessonSection[];
  currentPart: number;
  onSelectLesson: (part: number) => void;
}

export const CourseDrawer: React.FC<CourseDrawerProps> = ({
  open,
  onClose,
  sections,
  currentPart,
  onSelectLesson,
}) => {
  const [tab, setTab] = useState<'outline' | 'course'>('outline');

  if (!open) return null;

  const jumpTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-black/45" onClick={onClose} />

      <aside className="relative z-10 w-[290px] max-w-[85vw] h-full bg-[var(--slide-bg)] border-r border-[var(--border-color)] flex flex-col">
        <div className="p-3.5 border-b border-[var(--border-color)] flex items-center justify-between">
          <div className="inline-flex rounded-lg bg-[var(--slide-subtle)] p-0.5 border border-[var(--border-color)] text-xs">
            <button
              type="button"
              onClick={() => setTab('outline')}
              className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                tab === 'outline'
                  ? 'bg-[var(--slide-bg)] text-[var(--accent-blue)] shadow-xs'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              本节大纲
            </button>
            <button
              type="button"
              onClick={() => setTab('course')}
              className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                tab === 'course'
                  ? 'bg-[var(--slide-bg)] text-[var(--accent-blue)] shadow-xs'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              课程目录
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {tab === 'outline'
            ? sections.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => jumpTo(s.id)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs text-[var(--text-secondary)] hover:bg-[var(--slide-subtle)] hover:text-[var(--text-primary)] cursor-pointer flex items-baseline gap-2.5"
                >
                  <span className="font-mono text-[11px] font-bold text-[var(--accent-blue)] shrink-0">
                    {s.num}
                  </span>
                  <span className="truncate">{s.title}</span>
                </button>
              ))
            : CURRICULUM_LIST.map((ep) => {
                const isCurrent = ep.part === currentPart;
                if (ep.ready) {
                  return (
                    <button
                      key={ep.part}
                      type="button"
                      onClick={() => {
                        onSelectLesson(ep.part);
                        onClose();
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        isCurrent
                          ? 'bg-[var(--accent-blue-soft)] text-[var(--accent-blue)] font-semibold border border-[var(--accent-blue-border)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--slide-subtle)] font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[11px] opacity-75 shrink-0">
                          P{String(ep.part).padStart(2, '0')}
                        </span>
                        <span className="truncate">{ep.title}</span>
                      </div>
                      <span
                        className={`text-[10px] shrink-0 ${
                          isCurrent ? 'text-[var(--accent-blue)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {isCurrent ? '正在看' : '已整理'}
                      </span>
                    </button>
                  );
                }

                return (
                  <div
                    key={ep.part}
                    className="px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 text-[var(--text-muted)] hover:bg-[var(--slide-subtle)]"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[11px] opacity-70 shrink-0">
                        P{String(ep.part).padStart(2, '0')}
                      </span>
                      <span className="truncate">{ep.title}</span>
                    </div>
                    <a
                      href={`${COURSE_META.bilibiliUrl}?p=${ep.part}`}
                      target="_blank"
                      rel="noreferrer"
                      title="B 站原视频"
                      className="text-[var(--text-muted)] hover:text-[var(--accent-blue)] shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                );
              })}
        </div>
      </aside>
    </div>
  );
};
