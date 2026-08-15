/** Floating Q pet renderer for the root `shell.overlay` slot. */
import type { HostObservable, InjectFace, PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots';
import type { PetDisplaySnapshot } from './activity-source.ts';
import { createPetStore } from './pet-store.ts';
/** Hook compartment supplied by the registration, not an application service. */
export interface PetOverlayInjected {
    hooks: {
        petActivity: HostObservable<PetDisplaySnapshot>;
    };
}
/** Full slot-derived prop surface for the Q pet root overlay. */
export type PetOverlayProps = PropsRuntime<'shell.overlay'> & PropsLocale<'pet'> & PropsStore<ReturnType<typeof createPetStore>> & InjectFace<PetOverlayInjected>;
/**
 * Render the supplied Flash Q or Pro Q concept image under semantic CSS state
 * animation. The image itself stays decorative; status and controls have
 * localized text alternatives.
 * @param props - standardized root-slot, locale, store, and activity props.
 * @returns the pointer-enabled pet control surface.
 */
export declare function PetOverlay({ useStore, actions, usePetActivity, t }: PetOverlayProps): import("react").JSX.Element;
//# sourceMappingURL=PetOverlay.d.ts.map