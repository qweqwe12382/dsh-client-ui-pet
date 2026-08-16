/** Browser adapter for the repository's Inochi2D WebAssembly runtime. */
import type { PetDisplayMode } from './activity-source.ts';
import type { PetCharacter } from './pet-store.ts';
import type { PetRigExpression } from './PetRig.tsx';
/** Render one Q character through Inochi2D when a host manifest is present. */
export declare function PetInochiRig({ image, character, expression, mode }: {
    readonly image: string;
    readonly character: PetCharacter;
    readonly expression: PetRigExpression;
    readonly mode: PetDisplayMode;
}): import("react").JSX.Element;
//# sourceMappingURL=PetInochiRig.d.ts.map