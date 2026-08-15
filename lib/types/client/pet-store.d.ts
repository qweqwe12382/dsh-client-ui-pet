/** Root-scoped viewing preferences for the two Q pet characters. */
import { type EngineStoreHandle } from '@deepseek-ai/dsh-client-runtime/client';
/** The two supplied visual character identities. */
export type PetCharacter = 'flash' | 'pro';
/** Persisted Q pet viewing preferences. */
export interface PetPreferences {
    character: PetCharacter;
    visible: boolean;
}
type PetActions = {
    toggleCharacter: (draft: PetPreferences) => void;
    hide: (draft: PetPreferences) => void;
    show: (draft: PetPreferences) => void;
};
/**
 * Create the root overlay store handle. It is a factory so HMR replacement
 * gets a fresh registration identity while localStorage retains preferences.
 * @returns the Q pet preference store handle.
 */
export declare function createPetStore(): EngineStoreHandle<PetPreferences, PetActions>;
export {};
//# sourceMappingURL=pet-store.d.ts.map