import { PRACTICE_URDU_PART_1, type PracticeGuideUrdu } from './practiceUrduPart1';
import { PRACTICE_URDU_PART_2 } from './practiceUrduPart2';

export type { PracticeGuideUrdu } from './practiceUrduPart1';

export const PRACTICE_URDU_MAP: Record<string, PracticeGuideUrdu> = {
  ...PRACTICE_URDU_PART_1,
  ...PRACTICE_URDU_PART_2,
};

export function getPracticeUrdu(guideId: string): PracticeGuideUrdu | undefined {
  return PRACTICE_URDU_MAP[guideId];
}
