/** Small repository-owned bone and spring runtime for the Q pet overlay. */
import type { PetDisplayMode } from './activity-source.ts';
/** Public transform values for one rendered bone, including spring velocity. */
export interface PetRigBone {
    readonly x: number;
    readonly y: number;
    readonly rotation: number;
    readonly velocityX: number;
    readonly velocityY: number;
    readonly velocityRotation: number;
}
/** Complete immutable frame consumed by the DOM renderer. */
export interface PetRigFrame {
    readonly timeMs: number;
    readonly root: PetRigBone;
    readonly pelvis: PetRigBone;
    readonly torso: PetRigBone;
    readonly head: PetRigBone;
    readonly hair: PetRigBone;
    readonly tail: PetRigBone;
}
/** Inputs that affect the next rig frame. */
export interface PetRigInput {
    readonly mode: PetDisplayMode;
    readonly reducedMotion: boolean;
}
/**
 * Create a neutral frame with no accumulated spring velocity.
 * @returns an immutable neutral rig frame.
 */
export declare function createPetRigFrame(): PetRigFrame;
/**
 * Advance the Q pet bone tree by one clamped frame.
 * @param frame - previous immutable rig frame.
 * @param input - semantic activity mode and motion preference.
 * @param deltaMs - elapsed wall-clock time since the previous frame.
 * @returns the next immutable rig frame.
 */
export declare function advancePetRig(frame: PetRigFrame, input: PetRigInput, deltaMs: number): PetRigFrame;
/**
 * Convert a frame to CSS custom properties consumed by the rig layers.
 * @param frame - immutable rig frame.
 * @returns CSS custom-property values in pixels and degrees.
 */
export declare function petRigStyle(frame: PetRigFrame): Record<string, string>;
//# sourceMappingURL=pet-rig.d.ts.map