/** Private Conversation target that projects one Turn into safe pet activity. */
import { EMPTY_PET_ACTIVITY_SNAPSHOT, samePetActivity, } from "./activity-contract.js";
import { activeToolMode, classifyTool, outcomeFor } from "./activity-policy.js";
function turnOf(event) {
    if (!('turn' in event.data) || typeof event.data.turn !== 'number')
        return undefined;
    return event.data.turn;
}
function activityOf(state) {
    const active = state.completedAt === null;
    const tool = activeToolMode(state.tools.values());
    return {
        active,
        mode: state.replying ? 'replying' : tool ?? 'thinking',
        outcome: state.outcome,
        startedAt: state.startedAt,
        completedAt: state.completedAt,
        turn: state.turn,
    };
}
function startState(match) {
    if (match.event.type !== 'turn/start')
        throw new Error('pet activity start requires turn/start');
    return {
        turn: match.event.data.turn,
        startedAt: match.event.time,
        tools: new Map(),
        replying: false,
        completedAt: null,
        outcome: null,
    };
}
function updateState(state, match) {
    const event = match.event;
    if (event.type === 'turn/end') {
        return {
            ...state,
            replying: false,
            tools: new Map(),
            completedAt: event.time,
            outcome: outcomeFor(event.data.reason.kind),
        };
    }
    if (event.type === 'tool/call') {
        const tools = new Map(state.tools);
        tools.set(String(event.data.callId), classifyTool(event.data.name));
        return { ...state, tools, replying: false };
    }
    if (event.type === 'tool/result') {
        const tools = new Map(state.tools);
        tools.delete(String(event.data.message.source.callId));
        return { ...state, tools };
    }
    if (event.type === 'step/start' || event.type === 'step/end' || event.type === 'assistant/message') {
        return state.replying ? { ...state, replying: false } : state;
    }
    if (event.type === 'assistant/chunk') {
        return state.replying ? state : { ...state, replying: true };
    }
    return state;
}
function nodeOf(context) {
    if (context.state === undefined)
        return null;
    return {
        key: context.key,
        kind: context.kind,
        id: context.id,
        target: 'pet-activity',
        anchorSeq: context.start?.event.seq ?? 0,
        data: activityOf(context.state),
    };
}
/** Turn-local state machine that retains only pet display categories. */
export const petActivityDefinition = {
    kind: 'pet-activity-turn',
    target: 'pet-activity',
    match: (event) => {
        if (event.type === 'turn/start')
            return { id: String(event.data.turn), role: 'start' };
        if (event.type !== 'turn/end'
            && event.type !== 'tool/call'
            && event.type !== 'tool/result'
            && event.type !== 'step/start'
            && event.type !== 'step/end'
            && event.type !== 'assistant/chunk'
            && event.type !== 'assistant/message')
            return null;
        const turn = turnOf(event);
        return turn === undefined ? null : { id: String(turn), role: 'update' };
    },
    start: (_context, match) => startState(match),
    update: (context, match) => updateState(context.state, match),
    publication: match => match.event.type === 'assistant/chunk' ? 'animation-frame' : 'immediate',
    buildViewNode: nodeOf,
};
/** Per-Session newest-Turn builder with stable snapshots for ignored deltas. */
export class PetActivitySnapshotBuilder {
    empty = EMPTY_PET_ACTIVITY_SNAPSHOT;
    current;
    snapshot = EMPTY_PET_ACTIVITY_SNAPSHOT;
    replace(input) {
        this.current = undefined;
        for (const node of input.nodes) {
            if (this.current === undefined || node.anchorSeq >= this.current.anchorSeq)
                this.current = node;
        }
        return this.publish();
    }
    apply(input) {
        for (const node of input.upserts) {
            if (this.current === undefined
                || node.key === this.current.key
                || node.anchorSeq >= this.current.anchorSeq)
                this.current = node;
        }
        return this.publish();
    }
    publish() {
        const activity = this.current?.data ?? null;
        if (samePetActivity(this.snapshot.activity, activity))
            return this.snapshot;
        this.snapshot = { activity };
        return this.snapshot;
    }
}
/** Private View factory for `pet-activity`. */
export const petActivityViewDefinition = {
    target: 'pet-activity',
    create: () => new PetActivitySnapshotBuilder(),
};
/**
 * Register the activity Definition and target builder.
 * @param ctx - client context receiving both private contributions.
 */
export function registerPetActivityView(ctx) {
    ctx.conversationEvents.register(petActivityDefinition);
    ctx.conversationViews.register(petActivityViewDefinition);
}
//# sourceMappingURL=activity-view.js.map