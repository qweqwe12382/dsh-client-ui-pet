/** Content-free activity values assembled from the selected Session event log. */
import type { ConversationViewNode } from '@deepseek-ai/dsh-client-runtime/client';
/** Coarse activity categories that the pet may represent. */
export type PetMode = 'thinking' | 'reading' | 'editing' | 'working' | 'replying';
/** Settlement shown only after the source observed the current episode active. */
export type PetOutcome = 'completed' | 'troubled';
/** Latest semantic Turn activity; it contains no model or Tool content. */
export interface PetActivity {
    readonly active: boolean;
    readonly mode: PetMode;
    readonly outcome: PetOutcome | null;
    readonly startedAt: number;
    readonly completedAt: number | null;
    readonly turn: number;
}
/** The private target's per-session snapshot. */
export interface PetActivitySnapshot {
    readonly activity: PetActivity | null;
}
/** One private Conversation View contribution. */
export interface PetActivityViewNode extends ConversationViewNode {
    readonly target: 'pet-activity';
    readonly anchorSeq: number;
    readonly data: PetActivity;
}
/** Stable empty value used before a session has a matching Turn. */
export declare const EMPTY_PET_ACTIVITY_SNAPSHOT: PetActivitySnapshot;
/**
 * Compare content-free activity values before publishing to React.
 * @param left - first activity value.
 * @param right - second activity value.
 * @returns whether both values have identical semantic fields.
 */
export declare function samePetActivity(left: PetActivity | null, right: PetActivity | null): boolean;
//# sourceMappingURL=activity-contract.d.ts.map