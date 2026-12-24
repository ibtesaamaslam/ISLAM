import { DISCOVER_URDU_PART_1, type DiscoverTopicUrdu } from './discoverUrduPart1';
import { DISCOVER_URDU_PART_2 } from './discoverUrduPart2';

export type { DiscoverTopicUrdu, DiscoverViewUrdu } from './discoverUrduPart1';

export const DISCOVER_URDU_MAP: Record<string, DiscoverTopicUrdu> = {
  ...DISCOVER_URDU_PART_1,
  ...DISCOVER_URDU_PART_2,
};

export function getDiscoverUrdu(topicId: string): DiscoverTopicUrdu | undefined {
  return DISCOVER_URDU_MAP[topicId];
}
