import { pciChaptersPart1 } from './pciChapters1';
import { pciChaptersPart2 } from './pciChapters2';
import { pciChaptersPart3 } from './pciChapters3';
import { Chapter } from '../types';

export const pciChapters: Chapter[] = [
  ...pciChaptersPart1,
  ...pciChaptersPart2,
  ...pciChaptersPart3
];
