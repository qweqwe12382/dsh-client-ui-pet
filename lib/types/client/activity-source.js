/** Current-session bridge from the private Conversation View to a React hook. */
const RESTING = { mode: 'resting', phase: 'base', sessionId: undefined, speechSeed: 0 };
const LONG_ACTIVITY_DELAY_MS = 8_000;
const EXTENDED_MODES = new Set(['thinking', 'reading', 'editing', 'working']);
function activeMode(activity) {
    return activity.mode;
}
function completedMode(activity) {
    return activity.outcome === 'completed' ? 'celebrating' : 'troubled';
}
/**
 * Owns current-session rebinding and semantic deduplication. The first
 * snapshot after a session switch is a baseline, so historical completion and
 * error events cannot trigger a new reaction.
 */
export class PetActivitySource {
    current;
    listeners = new Set();
    unlistenCurrent;
    unlistenSession;
    session;
    previous = null;
    snapshot = RESTING;
    longActivityTimer;
    longActivityKey;
    phase = 'base';
    /** @param current - selected session's standard-props projection. */
    constructor(current) {
        this.current = current;
        this.unlistenCurrent = current.subscribe(() => { this.rebind(); });
        this.rebind();
    }
    /** @returns the latest deduplicated display state. */
    getSnapshot() {
        return this.snapshot;
    }
    /** @param fn - listener called when the semantic state changes. @returns disposer. */
    subscribe(fn) {
        this.listeners.add(fn);
        return () => { this.listeners.delete(fn); };
    }
    /** Detach both source subscriptions and make late notifications inert. */
    dispose() {
        this.unlistenCurrent();
        this.unlistenSession?.();
        this.unlistenSession = undefined;
        this.session = undefined;
        this.resetLongActivity();
        this.listeners.clear();
    }
    rebind() {
        this.unlistenSession?.();
        this.unlistenSession = undefined;
        this.resetLongActivity();
        const info = this.current.getSnapshot();
        const session = info.hooks.session;
        this.session = session;
        this.previous = null;
        if (session === undefined) {
            this.publish({ mode: 'resting', phase: 'base', sessionId: info.sessionId, speechSeed: 0 });
            return;
        }
        this.sample(true);
        this.unlistenSession = session.subscribe(() => { this.sample(false); });
    }
    sample(baseline) {
        const session = this.session;
        if (session === undefined)
            return;
        const sessionId = this.current.getSnapshot().sessionId;
        const views = session.getSnapshot().views;
        const view = views.get('pet-activity');
        const activity = view?.activity ?? null;
        let mode = 'resting';
        let phase = 'base';
        if (activity?.active === true) {
            mode = activeMode(activity);
            phase = this.updateLongActivity(activity, sessionId, mode);
        }
        else if (!baseline && this.previous?.active === true && activity !== null) {
            this.resetLongActivity();
            mode = completedMode(activity);
        }
        else {
            this.resetLongActivity();
        }
        this.previous = activity;
        // The episode start time seeds the speech line selection; it is stable
        // within one episode and differs across episodes.
        const speechSeed = activity?.startedAt ?? 0;
        this.publish({ mode, phase, sessionId, speechSeed });
    }
    updateLongActivity(activity, sessionId, mode) {
        if (!EXTENDED_MODES.has(mode)) {
            this.resetLongActivity();
            return 'base';
        }
        const key = `${sessionId ?? ''}:${String(activity.turn)}:${String(activity.startedAt)}`;
        if (this.longActivityKey !== key) {
            this.resetLongActivity();
            this.longActivityKey = key;
            this.longActivityTimer = setTimeout(() => {
                this.longActivityTimer = undefined;
                if (this.longActivityKey !== key || this.previous?.active !== true)
                    return;
                this.phase = 'extended';
                this.publish({
                    mode: activeMode(this.previous),
                    phase: this.phase,
                    sessionId: this.current.getSnapshot().sessionId,
                    speechSeed: activity.startedAt,
                });
            }, LONG_ACTIVITY_DELAY_MS);
        }
        return this.phase;
    }
    resetLongActivity() {
        if (this.longActivityTimer !== undefined)
            clearTimeout(this.longActivityTimer);
        this.longActivityTimer = undefined;
        this.longActivityKey = undefined;
        this.phase = 'base';
    }
    publish(next) {
        if (next.mode === this.snapshot.mode
            && next.phase === this.snapshot.phase
            && next.sessionId === this.snapshot.sessionId
            && next.speechSeed === this.snapshot.speechSeed)
            return;
        this.snapshot = next;
        for (const listener of [...this.listeners])
            listener();
    }
}
//# sourceMappingURL=activity-source.js.map