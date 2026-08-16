/** Root-scoped viewing preferences for the two Q pet characters. */
import { defineStore } from '@deepseek-ai/dsh-client-runtime/client';
/**
 * Create the root overlay store handle. It is a factory so HMR replacement
 * gets a fresh registration identity while localStorage retains preferences.
 * @returns the Q pet preference store handle.
 */
export function createPetStore() {
    return defineStore({
        init: () => ({ character: 'pro', visible: true }),
        persist: 'dsh.ui-pet.v1',
        actions: {
            toggleCharacter: (draft) => {
                draft.character = draft.character === 'flash' ? 'pro' : 'flash';
            },
            hide: (draft) => { draft.visible = false; },
            show: (draft) => { draft.visible = true; },
        },
    });
}
//# sourceMappingURL=pet-store.js.map