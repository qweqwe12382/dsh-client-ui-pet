/** Browser Q pet plugin: private activity projection plus one root overlay. */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client';
export { PetOverlay } from './PetOverlay.tsx';
export type { PetDisplayMode, PetDisplayPhase, PetDisplaySnapshot } from './activity-source.ts';
export type { PetActivity, PetMode, PetOutcome } from './activity-contract.ts';
export type { PetCharacter, PetPreferences } from './pet-store.ts';
/** Required registry, session, slot, and localization services. */
export declare const inject: string[];
/**
 * Register the private activity view and the root overlay. The activity source
 * is owned by the plugin fiber, so unload removes both subscriptions and the
 * overlay registration.
 * @param ctx - client root context.
 */
export declare function apply(ctx: ClientContext): void;
//# sourceMappingURL=index.d.ts.map