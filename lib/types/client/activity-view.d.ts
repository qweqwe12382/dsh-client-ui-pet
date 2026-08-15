/** Private Conversation target that projects one Turn into safe pet activity. */
import type { Context } from '@deepseek-ai/cordis';
import type { ConversationNodeDefinition, ConversationViewBuilder, ConversationViewDefinition } from '@deepseek-ai/dsh-client-runtime/client';
import { type PetActivity, type PetActivitySnapshot, type PetActivityViewNode, type PetMode } from './activity-contract.ts';
interface PetTurnState {
    readonly turn: number;
    readonly startedAt: number;
    readonly tools: ReadonlyMap<string, Exclude<PetMode, 'thinking' | 'replying'>>;
    readonly replying: boolean;
    readonly completedAt: number | null;
    readonly outcome: PetActivity['outcome'];
}
/** Turn-local state machine that retains only pet display categories. */
export declare const petActivityDefinition: ConversationNodeDefinition<PetTurnState>;
/** Per-Session newest-Turn builder with stable snapshots for ignored deltas. */
export declare class PetActivitySnapshotBuilder implements ConversationViewBuilder<PetActivityViewNode, PetActivitySnapshot> {
    readonly empty: PetActivitySnapshot;
    private current;
    private snapshot;
    replace(input: {
        readonly nodes: readonly PetActivityViewNode[];
    }): PetActivitySnapshot;
    apply(input: {
        readonly upserts: readonly PetActivityViewNode[];
    }): PetActivitySnapshot;
    private publish;
}
/** Private View factory for `pet-activity`. */
export declare const petActivityViewDefinition: ConversationViewDefinition<PetActivityViewNode, PetActivitySnapshot>;
/**
 * Register the activity Definition and target builder.
 * @param ctx - client context receiving both private contributions.
 */
export declare function registerPetActivityView(ctx: Context): void;
export {};
//# sourceMappingURL=activity-view.d.ts.map