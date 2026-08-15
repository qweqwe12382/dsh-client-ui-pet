import type { PetCharacter } from './pet-store.ts';
/** Independent image layers used by the first calibrated Q-pet preview. */
export interface PetLayerAssets {
    readonly faceBase: string;
    readonly backHair: string;
    readonly leftLongHair: string;
    readonly rightLongHair: string;
    readonly sideLocks: string;
    readonly leftBang: string;
    readonly centerBang: string;
    readonly rightBang: string;
    readonly headwear: string;
    readonly leftEye: string;
    readonly rightEye: string;
    readonly closedEyes: string;
    readonly eyebrows: string;
    readonly neutralMouth: string;
    readonly smileMouth: string;
    readonly openMouth: string;
    readonly outfit: string;
    readonly tailBase: string;
    readonly tailFin: string;
    readonly boneBody: string;
    readonly boneHead: string;
    readonly boneTail: string;
    readonly headAtlas: string;
}
/** Calibrated independent layer assets keyed by Q-pet character role. */
export declare const petLayerAssets: Record<PetCharacter, PetLayerAssets>;
//# sourceMappingURL=pet-layer-assets.d.ts.map