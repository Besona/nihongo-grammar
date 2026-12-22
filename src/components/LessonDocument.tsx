import React, { useState } from 'react';
import { AlertCircle, ChevronLeft, ChevronRight, ExternalLink, Volume2 } from 'lucide-react';
import { COURSE_META } from '../data/curriculum';
import { TaxonomyCoord } from '../data/taxonomy';
import { GenericTableBlock, JpSegment, LessonHandout } from '../types';
import { speakJapanese } from '../utils/speech';
import { RichText } from './RichText';

interface LessonDocumentProps {
  lesson: LessonHandout;
  showFurigana: boolean;
  taxonomyCoord?: TaxonomyCoord | null;
  onOpenTaxonomy?: (pillarId: string) => void;
  prevLesson?: { part: number; title: string };
  nextLesson?: { part: number; title: string };
  onSelectLesson: (part: number) => void;
}

const JpText: React.FC<{ segments: JpSegment[]; showFurigana: boolean }> = ({
  segments,
  showFurigana,
}) => (
  <span className="font-jp">
    {segments.map((seg, i) => {
      const cls =
        seg.accent === 'blue'
          ? 'text-[var(--accent-blue)] font-bold'
          : seg.accent === 'red'
            ? 'text-[var(--accent-red)] font-bold'
            : seg.accent === 'muted'
              ? 'text-[var(--text-muted)] text-[0.82em] font-normal'
              : '';

      if (showFurigana && seg.reading) {
        return (
          <ruby key={i} className={cls}>
            {seg.text}
            <rt>{seg.reading}</rt>
          </ruby>
        );
      }
      return (
        <span key={i} className={cls}>
          {seg.text}
        </span>
      );
    })}
  </span>
);

const SpeakIcon: React.FC<{ text: string }> = ({ text }) => {
  const [playing, setPlaying] = useState(false);

  const onClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPlaying(true);
    const ok = speakJapanese(text, 0.92, () => setPlaying(false));
    if (!ok) setPlaying(false);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      title="听发音"
      aria-label="听发音"
      className={`inline-flex items-center justify-center w-6 h-6 rounded-md transition-colors cursor-pointer shrink-0 ${
        playing
          ? 'text-[var(--accent-blue)] bg-[var(--accent-blue-soft)]'
          : 'text-[var(--text-muted)] hover:text-[var(--accent-blue)] hover:bg-[var(--slide-subtle)]'
      }`}
    >
      <Volume2 className={`w-3.5 h-3.5 ${playing ? 'animate-pulse' : ''}`} />
    </button>
  );
};

const DataTable: React.FC<{ table: GenericTableBlock }> = ({ table }) => (
  <div className="space-y-1.5">
    {table.heading && (
      <div className="text-xs font-bold text-[var(--text-muted)]">{table.heading}</div>
    )}
    {table.lead && (
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed pb-1">
        <RichText parts={table.lead} />
      </p>
    )}
    <div className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)]">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="bg-[var(--slide-subtle)] border-b border-[var(--border-color)]">
            {table.headers.map((h, i) => (
              <th key={i} className="px-3 py-2.5 font-bold whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-color)]">
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx} className={row.highlight ? 'bg-[var(--accent-blue-soft)]/50' : ''}>
              {row.cells.map((cell, cIdx) => {
                const accentCls =
                  cell.accent === 'blue'
                    ? 'text-[var(--accent-blue)]'
                    : cell.accent === 'red'
                      ? 'text-[var(--accent-red)]'
                      : cell.accent === 'muted'
                        ? 'text-[var(--text-muted)]'
                        : 'text-[var(--text-secondary)]';

                return (
                  <td
                    key={cIdx}
                    className={`px-3 py-2.5 leading-relaxed ${cell.jp ? 'font-jp' : ''} ${
                      cell.bold ? 'font-semibold text-[var(--text-primary)]' : ''
                    } ${accentCls} ${cell.nowrap ? 'whitespace-nowrap' : ''}`}
                  >
                    {cell.speakText ? (
                      <div className="flex items-center gap-1">
                        <span>{cell.rich ? <RichText parts={cell.rich} /> : cell.text}</span>
                        <SpeakIcon text={cell.speakText} />
                      </div>
                    ) : cell.rich ? (
                      <RichText parts={cell.rich} />
                    ) : (
                      cell.text
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {table.note && (
      <p className="text-xs text-[var(--text-muted)] pt-0.5 leading-relaxed">
        <RichText parts={table.note} />
      </p>
    )}
  </div>
);

export const LessonDocument: React.FC<LessonDocumentProps> = ({
  lesson,
  showFurigana,
  taxonomyCoord,
  onOpenTaxonomy,
  prevLesson,
  nextLesson,
  onSelectLesson,
}) => {
  return (
    <article className="max-w-[780px] mx-auto px-5 sm:px-8 py-8 sm:py-12 space-y-11">
      {/* Lesson Opening Header & Brief Agenda */}
      <header className="space-y-4 pb-7 border-b border-[var(--border-color)]">
        {taxonomyCoord && (
          <button
            type="button"
            onClick={() => onOpenTaxonomy?.(taxonomyCoord.pillarId)}
            title="在知识体系树中查看位置"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
          >
            <span>{taxonomyCoord.pillarLabel}</span>
            <span className="opacity-50">›</span>
            <span>{taxonomyCoord.groupTitle}</span>
          </button>
        )}

        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="font-mono text-sm font-bold text-[var(--accent-blue)]">
            P{String(lesson.part).padStart(2, '0')}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            {lesson.title}
          </h1>
          <span className="text-sm font-jp text-[var(--text-muted)]">{lesson.jpTitle}</span>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          <RichText parts={lesson.intro} />
        </p>

        <div className="rounded-xl bg-[var(--slide-subtle)] border border-[var(--border-color)] px-4 py-3.5 space-y-1.5">
          <div className="text-xs font-bold text-[var(--text-muted)] tracking-wide">本节内容一览</div>
          <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-primary)]">
            {lesson.agenda.map((line, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-mono text-[11px] font-bold text-[var(--accent-blue)] mt-0.5">
                  {i + 1}.
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* Flowing Notion / Typora Lecture Sections */}
      {lesson.sections.map((sec) => {
        const { block } = sec;

        return (
          <section key={sec.id} id={sec.id} className="scroll-mt-20 space-y-4">
            <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              <span className="font-mono text-xs font-bold text-[var(--accent-blue)]">{sec.num}</span>
              <span>{sec.title}</span>
            </h2>

            {/* Formula Block */}
            {block.type === 'formula' && (
              <div className="space-y-4">
                <div className="rounded-xl bg-[var(--slide-subtle)] border border-[var(--border-color)] p-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                  {block.parts.map((part, idx) => (
                    <React.Fragment key={idx}>
                      <div
                        className={`px-3.5 py-2 rounded-lg border text-center min-w-[96px] ${
                          part.accent === 'blue'
                            ? 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                            : part.accent === 'red'
                              ? 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]'
                              : 'bg-[var(--slide-bg)] border-[var(--border-color)] text-[var(--text-primary)]'
                        }`}
                      >
                        <div className="text-base sm:text-lg font-bold font-jp">{part.text}</div>
                        <div className="text-[11px] opacity-80">{part.sub}</div>
                      </div>
                      {idx < block.parts.length - 1 && (
                        <span className="text-[var(--text-muted)] text-sm font-medium">+</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <ul className="space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed pl-1">
                  {block.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)] mt-2 shrink-0" />
                      <span>
                        <RichText parts={b} />
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] px-4 py-3 flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="text-lg sm:text-xl leading-[1.9]">
                      <JpText segments={block.example.jp} showFurigana={showFurigana} />
                    </div>
                    <div className="text-sm text-[var(--text-primary)]">{block.example.cn}</div>
                    {block.example.note && (
                      <div className="text-xs text-[var(--text-muted)]">{block.example.note}</div>
                    )}
                  </div>
                  <SpeakIcon text={block.example.plainJp} />
                </div>
              </div>
            )}

            {/* Structured Items Block */}
            {block.type === 'items' && (
              <div className="space-y-3">
                {block.lead && (
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    <RichText parts={block.lead} />
                  </p>
                )}

                <div className="divide-y divide-[var(--border-color)] rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)]">
                  {block.items.map((item, idx) => (
                    <div key={idx} className="p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[var(--slide-subtle)] text-[var(--text-secondary)]">
                            {item.label}
                          </span>
                          <span className="text-base sm:text-lg font-medium leading-[1.9]">
                            <JpText segments={item.pattern} showFurigana={showFurigana} />
                          </span>
                        </div>
                        {item.plainPattern && <SpeakIcon text={item.plainPattern} />}
                      </div>

                      {item.notes && (
                        <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pl-4 list-disc">
                          {item.notes.map((n, i) => (
                            <li key={i}>
                              <RichText parts={n} />
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.warning && (
                        <div className="flex items-start gap-2 text-xs sm:text-sm text-[var(--accent-red)] bg-[var(--accent-red-soft)] border border-[var(--accent-red-border)] rounded-lg px-3 py-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>
                            <RichText parts={item.warning} />
                          </span>
                        </div>
                      )}

                      {item.example && (
                        <div className="pt-2 flex items-center justify-between gap-2 text-sm">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                            <span className="text-[11px] font-semibold text-[var(--text-muted)]">例</span>
                            <span className="text-base leading-[1.9]">
                              <JpText segments={item.example.jp} showFurigana={showFurigana} />
                            </span>
                            <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
                              {item.example.cn}
                            </span>
                          </div>
                          <SpeakIcon text={item.example.plainJp} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {block.callout && (
                  <div
                    className={`rounded-lg px-3.5 py-2.5 text-xs sm:text-sm border flex items-start gap-2 ${
                      block.callout.kind === 'warning'
                        ? 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]'
                        : 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                    }`}
                  >
                    {block.callout.kind === 'warning' && (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>
                      <RichText parts={block.callout.text} />
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Contrast Block */}
            {block.type === 'contrast' && (
              <div className="space-y-3.5">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  <RichText parts={block.lead} />
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {block.columns.map((col, idx) => {
                    const isBlue = col.accent === 'blue';
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-4 space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded border ${
                              isBlue
                                ? 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                                : 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]'
                            }`}
                          >
                            {col.tag}
                          </span>
                          <SpeakIcon text={col.plainJp} />
                        </div>

                        <div className="text-sm font-bold text-[var(--text-primary)]">{col.title}</div>

                        <div className="rounded-lg bg-[var(--slide-subtle)] px-3.5 py-2.5 space-y-0.5">
                          <div className="text-xl font-medium leading-[1.9]">
                            <JpText segments={col.sentence} showFurigana={showFurigana} />
                          </div>
                          <div className="text-sm font-semibold text-[var(--text-primary)]">{col.cn}</div>
                        </div>

                        <div className="text-xs font-medium text-[var(--text-muted)]">{col.scene}</div>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                          <RichText parts={col.note} />
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="text-xs sm:text-sm font-medium text-[var(--text-primary)] bg-[var(--slide-subtle)] border border-[var(--border-color)] rounded-lg px-3.5 py-2.5">
                  <RichText parts={block.rule} />
                </div>
              </div>
            )}

            {/* Standalone Table Block */}
            {block.type === 'table' && <DataTable table={block.table} />}

            {/* Comprehensive Lesson Summary Block — Unified outside-heading + crisp card style */}
            {block.type === 'summary' && (
              <div className="space-y-5">
                {block.tables.map((tbl, idx) => (
                  <DataTable key={idx} table={tbl} />
                ))}

                {/* Rules block: heading OUTSIDE card, matching tables 一 / 二 identically */}
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-[var(--text-muted)]">
                    {block.rulesHeading}
                  </div>
                  <div className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-4">
                    <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pl-0.5">
                      {block.keyRules.map((rule, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="font-mono text-[11px] font-bold text-[var(--accent-blue)] mt-0.5 shrink-0">
                            {i + 1}.
                          </span>
                          <span>
                            <RichText parts={rule} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {block.takeaway && (
                  <div className="text-xs text-[var(--text-muted)]">
                    <RichText parts={block.takeaway} />
                  </div>
                )}
              </div>
            )}
          </section>
        );
      })}

      {/* Clean Footer with Prev/Next Lesson Links & Bilibili Source */}
      <footer className="pt-8 border-t border-[var(--border-color)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => onSelectLesson(prevLesson.part)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>
                上一课：P{String(prevLesson.part).padStart(2, '0')} {prevLesson.title}
              </span>
            </button>
          ) : (
            <span />
          )}

          {nextLesson ? (
            <button
              type="button"
              onClick={() => onSelectLesson(nextLesson.part)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
            >
              <span>
                下一课：P{String(nextLesson.part).padStart(2, '0')} {nextLesson.title}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <span className="text-xs text-[var(--text-muted)]">下节预告：{lesson.nextPreview}</span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>日语学习 0-N1语法全掌握 1.0 · 个人学习笔记</span>
          <a
            href={`${COURSE_META.bilibiliUrl}?p=${lesson.part}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--accent-blue)] transition-colors"
          >
            B 站原视频（日语翻译小昊子 · P{lesson.part}）
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </footer>
    </article>
  );
};
