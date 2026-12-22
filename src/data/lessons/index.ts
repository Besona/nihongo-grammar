import { LessonHandout } from '../../types';
import { CURRICULUM_LIST } from '../curriculum';
import { LESSON_01_HANDOUT } from './lesson01';

type LessonModule = Record<string, LessonHandout>;

// Vite splits each lesson file into its own tiny chunk for instant page load
const lessonModules = import.meta.glob<LessonModule>(['./lesson*.ts', '!./lesson01.ts']);

const lessonCache: Record<number, LessonHandout> = {
  1: LESSON_01_HANDOUT,
};

export const READY_PARTS = CURRICULUM_LIST.filter((ep) => ep.ready).map((ep) => ep.part);
const READY_SET = new Set(READY_PARTS);

export function isLessonReady(part: number): boolean {
  return READY_SET.has(part);
}

export function getLessonMeta(part: number): { part: number; title: string } | undefined {
  if (!READY_SET.has(part)) return undefined;
  const entry = CURRICULUM_LIST.find((ep) => ep.part === part);
  return entry ? { part: entry.part, title: entry.title } : undefined;
}

export function getCachedLesson(part: number): LessonHandout | undefined {
  return lessonCache[part];
}

export async function loadLesson(part: number): Promise<LessonHandout> {
  if (lessonCache[part]) return lessonCache[part];
  const pad = String(part).padStart(2, '0');
  const loader = lessonModules[`./lesson${pad}.ts`];
  if (!loader) return LESSON_01_HANDOUT;

  const mod = await loader();
  const handout = Object.values(mod).find(
    (v): v is LessonHandout => !!v && typeof v === 'object' && 'sections' in v
  );
  if (!handout) return LESSON_01_HANDOUT;
  lessonCache[part] = handout;
  return handout;
}
