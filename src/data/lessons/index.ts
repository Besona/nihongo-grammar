import { LessonHandout } from '../../types';
import { LESSON_01_HANDOUT } from './lesson01';
import { LESSON_02_HANDOUT } from './lesson02';
import { LESSON_03_HANDOUT } from './lesson03';
import { LESSON_04_HANDOUT } from './lesson04';
import { LESSON_05_HANDOUT } from './lesson05';
import { LESSON_06_HANDOUT } from './lesson06';
import { LESSON_07_HANDOUT } from './lesson07';
import { LESSON_08_HANDOUT } from './lesson08';
import { LESSON_09_HANDOUT } from './lesson09';
import { LESSON_10_HANDOUT } from './lesson10';
import { LESSON_11_HANDOUT } from './lesson11';
import { LESSON_12_HANDOUT } from './lesson12';
import { LESSON_13_HANDOUT } from './lesson13';
import { LESSON_14_HANDOUT } from './lesson14';
import { LESSON_15_HANDOUT } from './lesson15';
import { LESSON_16_HANDOUT } from './lesson16';
import { LESSON_17_HANDOUT } from './lesson17';
import { LESSON_18_HANDOUT } from './lesson18';
import { LESSON_19_HANDOUT } from './lesson19';
import { LESSON_20_HANDOUT } from './lesson20';

export const LESSONS_MAP: Record<number, LessonHandout> = {
  1: LESSON_01_HANDOUT,
  2: LESSON_02_HANDOUT,
  3: LESSON_03_HANDOUT,
  4: LESSON_04_HANDOUT,
  5: LESSON_05_HANDOUT,
  6: LESSON_06_HANDOUT,
  7: LESSON_07_HANDOUT,
  8: LESSON_08_HANDOUT,
  9: LESSON_09_HANDOUT,
  10: LESSON_10_HANDOUT,
  11: LESSON_11_HANDOUT,
  12: LESSON_12_HANDOUT,
  13: LESSON_13_HANDOUT,
  14: LESSON_14_HANDOUT,
  15: LESSON_15_HANDOUT,
  16: LESSON_16_HANDOUT,
  17: LESSON_17_HANDOUT,
  18: LESSON_18_HANDOUT,
  19: LESSON_19_HANDOUT,
  20: LESSON_20_HANDOUT,
};

export const READY_PARTS = Object.keys(LESSONS_MAP)
  .map(Number)
  .sort((a, b) => a - b);
