/** Current-session bridge from the private Conversation View to a React hook. */
import type { HostObservable, SessionMaybeProvideInfo } from '@deepseek-ai/dsh-client-ui-slots';
/** Display mode delivered to the overlay without transcript content. */
export type PetDisplayMode = 'resting' | 'thinking' | 'reading' | 'editing' | 'working' | 'replying' | 'celebrating' | 'troubled';
/** Motion phase delivered after an eligible activity remains open long enough. */
export type PetDisplayPhase = 'base' | 'extended';
/** Reference-stable source snapshot consumed through the slot hooks compartment. */
export interface PetDisplaySnapshot {
    readonly mode: PetDisplayMode;
    readonly phase: PetDisplayPhase;
    readonly sessionId: string | undefined;
    /** Stable per-episode seed selecting one of the mode's speech lines. */
    readonly speechSeed: number;
}
/**
 * Owns current-session rebinding and semantic deduplication. The first
 * snapshot after a session switch is a baseline, so historical completion and
 * error events cannot trigger a new reaction.
 */
export declare class PetActivitySource implements HostObservable<PetDisplaySnapshot> {
    private readonly current;
    private readonly listeners;
    private readonly unlistenCurrent;
    private unlistenSession;
    private session;
    private previous;
    private snapshot;
    private longActivityTimer;
    private longActivityKey;
    private phase;
    /** @param current - selected session's standard-props projection. */
    constructor(current: HostObservable<SessionMaybeProvideInfo>);
    /** @returns the latest deduplicated display state. */
    getSnapshot(): PetDisplaySnapshot;
    /** @param fn - listener called when the semantic state changes. @returns disposer. */
    subscribe(fn: () => void): () => void;
    /** Detach both source subscriptions and make late notifications inert. */
    dispose(): void;
    private rebind;
    private sample;
    private updateLongActivity;
    private resetLongActivity;
    private publish;
}
//# sourceMappingURL=activity-source.d.ts.map