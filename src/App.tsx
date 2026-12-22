import { useEffect, useState } from 'react';
import { List, Moon, Sun } from 'lucide-react';
import { LESSON_01_HANDOUT } from './data/lessons/lesson01';
import { getCachedLesson, getLessonMeta, isLessonReady, loadLesson } from './data/lessons';
import { getTaxonomyCoord } from './data/taxonomy';
import { LessonHandout } from './types';
import { LessonDocument } from './components/LessonDocument';
import { CourseDrawer, CourseViewMode, DrawerTab } from './components/CourseDrawer';

const PREFS_KEY = 'xiaohaozi_notes_prefs_v3';

interface Prefs {
  darkMode: boolean;
  showFurigana: boolean;
}

function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) return { darkMode: false, showFurigana: true, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return { darkMode: false, showFurigana: true };
}

function getInitialPart(): number {
  if (typeof window === 'undefined') return 1;
  const match = window.location.hash.match(/^#p(\d+)$/i);
  if (match) {
    const num = Number(match[1]);
    if (isLessonReady(num)) return num;
  }
  return 1;
}

export function App() {
  const [currentPart, setCurrentPart] = useState<number>(getInitialPart);
  const [lesson, setLesson] = useState<LessonHandout>(
    () => getCachedLesson(getInitialPart()) || LESSON_01_HANDOUT
  );
  const [drawerState, setDrawerState] = useState<{
    open: boolean;
    tab: DrawerTab;
    courseMode: CourseViewMode;
    focusPillarId: string | null;
  }>({
    open: false,
    tab: 'outline',
    courseMode: 'serial',
    focusPillarId: null,
  });
  const [prefs, setPrefs] = useState<Prefs>(loadPrefs);

  const taxonomyCoord = getTaxonomyCoord(lesson.part);
  const prevLesson = getLessonMeta(currentPart - 1);
  const nextLesson = getLessonMeta(currentPart + 1);

  useEffect(() => {
    let cancelled = false;
    const cached = getCachedLesson(currentPart);
    if (cached) {
      setLesson(cached);
    } else {
      loadLesson(currentPart).then((loaded) => {
        if (!cancelled) setLesson(loaded);
      });
    }
    return () => {
      cancelled = true;
    };
  }, [currentPart]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', prefs.darkMode);
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
  }, [prefs]);

  useEffect(() => {
    const pad = String(lesson.part).padStart(2, '0');
    document.title = `P${pad} ${lesson.title} · 小昊子 0-N1 日语语法讲义`;
    const targetHash = `#p${pad}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [lesson]);

  useEffect(() => {
    const onHashChange = () => {
      const match = window.location.hash.match(/^#p(\d+)$/i);
      if (match) {
        const num = Number(match[1]);
        if (isLessonReady(num)) setCurrentPart(num);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectLesson = (part: number) => {
    if (!isLessonReady(part)) return;
    setCurrentPart(part);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Ultra-minimal Header: ONLY 目录 + 课名 | 假名 + 暗黑 */}
      <header className="sticky top-0 z-30 bg-[var(--desk-bg)]/90 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="max-w-[780px] mx-auto px-5 sm:px-8 h-13 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() =>
                setDrawerState({
                  open: true,
                  tab: 'outline',
                  courseMode: 'serial',
                  focusPillarId: null,
                })
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer shrink-0"
            >
              <List className="w-3.5 h-3.5" />
              <span>目录</span>
            </button>
            <span className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] truncate">
              P{String(lesson.part).padStart(2, '0')} · {lesson.title}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPrefs((p) => ({ ...p, showFurigana: !p.showFurigana }))}
              className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                prefs.showFurigana
                  ? 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                  : 'bg-[var(--slide-bg)] border-[var(--border-color)] text-[var(--text-muted)]'
              }`}
            >
              假名
            </button>

            <button
              type="button"
              onClick={() => setPrefs((p) => ({ ...p, darkMode: !p.darkMode }))}
              aria-label="切换浅色/暗黑模式"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
            >
              {prefs.darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{prefs.darkMode ? '浅色' : '暗黑'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Single-Page Notion / Typora Reading Flow */}
      <main className="flex-1">
        <LessonDocument
          lesson={lesson}
          showFurigana={prefs.showFurigana}
          taxonomyCoord={taxonomyCoord}
          onOpenTaxonomy={(pillarId) =>
            setDrawerState({
              open: true,
              tab: 'course',
              courseMode: 'taxonomy',
              focusPillarId: pillarId,
            })
          }
          prevLesson={prevLesson}
          nextLesson={nextLesson}
          onSelectLesson={handleSelectLesson}
        />
      </main>

      {/* Slide-out Outline & Course Drawer (Serial 1-100 & Thematic Knowledge Tree) */}
      <CourseDrawer
        open={drawerState.open}
        onClose={() => setDrawerState((s) => ({ ...s, open: false }))}
        sections={lesson.sections}
        currentPart={currentPart}
        onSelectLesson={handleSelectLesson}
        initialTab={drawerState.tab}
        initialCourseMode={drawerState.courseMode}
        focusPillarId={drawerState.focusPillarId}
      />
    </div>
  );
}

export default App;
