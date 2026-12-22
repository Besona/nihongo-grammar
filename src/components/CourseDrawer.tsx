import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, X } from 'lucide-react';
import { COURSE_META, CURRICULUM_LIST } from '../data/curriculum';
import { GRAMMAR_TAXONOMY, getTaxonomyCoord } from '../data/taxonomy';
import { CurriculumEntry, LessonSection } from '../types';

export type DrawerTab = 'outline' | 'course';
export type CourseViewMode = 'serial' | 'taxonomy';

interface CourseDrawerProps {
  open: boolean;
  onClose: () => void;
  sections: LessonSection[];
  currentPart: number;
  onSelectLesson: (part: number) => void;
  initialTab?: DrawerTab;
  initialCourseMode?: CourseViewMode;
  focusPillarId?: string | null;
}

export const CourseDrawer: React.FC<CourseDrawerProps> = ({
  open,
  onClose,
  sections,
  currentPart,
  onSelectLesson,
  initialTab = 'outline',
  initialCourseMode = 'serial',
  focusPillarId = null,
}) => {
  const [tab, setTab] = useState<DrawerTab>(initialTab);
  const [courseMode, setCourseMode] = useState<CourseViewMode>(initialCourseMode);
  const [expandedPillars, setExpandedPillars] = useState<Record<string, boolean>>({});

  const entryMap = useMemo(() => {
    const map: Record<number, CurriculumEntry> = {};
    for (const ep of CURRICULUM_LIST) map[ep.part] = ep;
    return map;
  }, []);

  // Sync drawer initial view when opened (e.g. from header button vs breadcrumb click)
  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    setCourseMode(initialCourseMode);

    const activePillarId = focusPillarId || getTaxonomyCoord(currentPart)?.pillarId || GRAMMAR_TAXONOMY[0].id;
    setExpandedPillars({ [activePillarId]: true });
  }, [open, initialTab, initialCourseMode, focusPillarId, currentPart]);

  if (!open) return null;

  const jumpTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const togglePillar = (pillarId: string) => {
    setExpandedPillars((prev) => ({ ...prev, [pillarId]: !prev[pillarId] }));
  };

  const renderEpisodeRow = (ep: CurriculumEntry) => {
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
          className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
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
        className="px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 text-[var(--text-muted)] hover:bg-[var(--slide-subtle)]"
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
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-black/45" onClick={onClose} />

      <aside className="relative z-10 w-[312px] max-w-[88vw] h-full bg-[var(--slide-bg)] border-r border-[var(--border-color)] flex flex-col">
        {/* Top Drawer Tabs */}
        <div className="p-3.5 border-b border-[var(--border-color)] space-y-2.5">
          <div className="flex items-center justify-between">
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

          {/* Sub-switch inside 课程目录: 按集数 vs 按体系 */}
          {tab === 'course' && (
            <div className="grid grid-cols-2 rounded-lg bg-[var(--slide-subtle)] p-0.5 border border-[var(--border-color)] text-[11px]">
              <button
                type="button"
                onClick={() => setCourseMode('serial')}
                className={`py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  courseMode === 'serial'
                    ? 'bg-[var(--slide-bg)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
              >
                按集数 1–100
              </button>
              <button
                type="button"
                onClick={() => {
                  setCourseMode('taxonomy');
                  const currentPillar = getTaxonomyCoord(currentPart)?.pillarId;
                  if (currentPillar && !Object.values(expandedPillars).some(Boolean)) {
                    setExpandedPillars({ [currentPillar]: true });
                  }
                }}
                className={`py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  courseMode === 'taxonomy'
                    ? 'bg-[var(--slide-bg)] text-[var(--accent-blue)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
              >
                按知识体系树
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {tab === 'outline' &&
            sections.map((s) => (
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
            ))}

          {tab === 'course' &&
            courseMode === 'serial' &&
            CURRICULUM_LIST.map((ep) => renderEpisodeRow(ep))}

          {tab === 'course' && courseMode === 'taxonomy' && (
            <div className="space-y-1.5">
              {GRAMMAR_TAXONOMY.map((pillar) => {
                const isExpanded = !!expandedPillars[pillar.id];
                const allParts = pillar.groups.flatMap((g) => g.parts);
                const readyCount = allParts.filter((p) => entryMap[p]?.ready).length;
                const containsCurrent = allParts.includes(currentPart);

                return (
                  <div
                    key={pillar.id}
                    className={`rounded-xl border transition-colors ${
                      containsCurrent
                        ? 'border-[var(--accent-blue-border)] bg-[var(--slide-subtle)]/40'
                        : 'border-[var(--border-color)] bg-[var(--slide-bg)]'
                    }`}
                  >
                    {/* Collapsible Pillar Header */}
                    <button
                      type="button"
                      onClick={() => togglePillar(pillar.id)}
                      className="w-full text-left px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {isExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <div
                            className={`text-xs font-bold truncate ${
                              containsCurrent ? 'text-[var(--accent-blue)]' : 'text-[var(--text-primary)]'
                            }`}
                          >
                            {pillar.num}、{pillar.title}
                          </div>
                          <div className="text-[10px] font-jp text-[var(--text-muted)] truncate">
                            {pillar.jpTitle}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-[var(--text-muted)] shrink-0">
                        {readyCount > 0 ? `${readyCount}/${allParts.length}` : `${allParts.length}课`}
                      </span>
                    </button>

                    {/* Light Sub-Groups inside Expanded Pillar */}
                    {isExpanded && (
                      <div className="px-2 pb-2.5 pt-1 space-y-2.5 border-t border-[var(--border-color)]">
                        {pillar.groups.map((grp, gIdx) => (
                          <div key={gIdx} className="space-y-0.5">
                            <div className="px-2 pt-1 pb-0.5 text-[10px] font-bold tracking-wide text-[var(--text-muted)]">
                              {grp.title}
                            </div>
                            {grp.parts.map((partNum) => {
                              const ep = entryMap[partNum];
                              return ep ? renderEpisodeRow(ep) : null;
                            })}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
