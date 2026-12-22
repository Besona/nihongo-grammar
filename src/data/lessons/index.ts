import { LessonHandout } from '../../types';
import { LESSON_01_HANDOUT } from './lesson01';
import { LESSON_02_HANDOUT } from './lesson02';
import { LESSON_03_HANDOUT } from './lesson03';
import { LESSON_04_HANDOUT } from './lesson04';
import { LESSON_05_HANDOUT } from './lesson05';
import { LESSON_06_HANDOUT } from './lesson06';

export const LESSONS_MAP: Record<number, LessonHandout> = {
  1: LESSON_01_HANDOUT,
  2: LESSON_02_HANDOUT,
  3: LESSON_03_HANDOUT,
  4: LESSON_04_HANDOUT,
  5: LESSON_05_HANDOUT,
  6: LESSON_06_HANDOUT,
};

export const READY_PARTS = Object.keys(LESSONS_MAP)
  .map(Number)
  .sort((a, b) => a - b);
