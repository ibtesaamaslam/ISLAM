export * from './discoverTypes';
import { DISCOVER_PART_1 } from './discoverPart1';
import { DISCOVER_PART_2 } from './discoverPart2';
import type { DiscoverModernTopic } from './discoverTypes';

export const DISCOVER_MODERN_TOPICS: DiscoverModernTopic[] = [
  ...DISCOVER_PART_1,
  ...DISCOVER_PART_2,
];
