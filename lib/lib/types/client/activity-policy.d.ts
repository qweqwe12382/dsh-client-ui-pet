/** Deterministic Tool-category and Turn-settlement policy for the Q pet. */
import type { PetMode, PetOutcome } from './activity-contract.ts';
type ActiveToolMode = Exclude<PetMode, 'thinking' | 'replying'>;
/**
 * Reduce a Tool name to an intentionally small display category. Unknown names
 * remain general work rather than being described with false precision.
 * @param name - Tool name from a `tool/call` event.
 * @returns its ambient activity category.
 */
export declare function classifyTool(name: string): ActiveToolMode;
/**
 * Apply the visible priority to active Tool categories.
 * @param tools - the currently open Tool categories for one Turn.
 * @returns the pet's most specific safe activity category.
 */
export declare function activeToolMode(tools: Iterable<ActiveToolMode>): ActiveToolMode | undefined;
/**
 * Convert a durable Turn-end discriminator into the pet's nonverbal result.
 * @param reason - the `turn/end` reason kind.
 * @returns completion only for the normal completed discriminator.
 */
export declare function outcomeFor(reason: string): PetOutcome;
export {};
//# sourceMappingURL=activity-policy.d.ts.map