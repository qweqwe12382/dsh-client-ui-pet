/** Browser Q pet plugin: private activity projection plus one root overlay. */
import { PetActivitySource } from "./activity-source.js";
import { registerPetActivityView } from "./activity-view.js";
import { en, NS, zh } from "./locales.js";
import { PetOverlay } from "./PetOverlay.js";
import { createPetStore } from "./pet-store.js";
export { PetOverlay } from "./PetOverlay.js";
/** Required registry, session, slot, and localization services. */
export const inject = ['slots', 'sessions', 'conversationEvents', 'conversationViews', 'locale'];
/**
 * Register the private activity view and the root overlay. The activity source
 * is owned by the plugin fiber, so unload removes both subscriptions and the
 * overlay registration.
 * @param ctx - client root context.
 */
export function apply(ctx) {
    ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'ui-pet: dictionaries');
    registerPetActivityView(ctx);
    const activity = new PetActivitySource(ctx.sessions.currentProvideInfo);
    ctx.effect(() => () => { activity.dispose(); }, 'ui-pet: activity source');
    ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'q-pet',
        order: 100,
        locale: NS,
        store: createPetStore,
        inject: () => ({ hooks: { petActivity: activity } }),
    }, PetOverlay));
}
//# sourceMappingURL=index.js.map