/** DOM renderer for the repository-owned Q pet bone tree. */
import type { PetDisplayMode } from './activity-source.ts';
import type { PetCharacter } from './pet-store.ts';
/** Expression atlas row selected independently from the bone motion. */
export type PetRigExpression = 'idle' | 'thinking' | 'focused' | 'talking' | 'celebrating' | 'troubled';
interface PetRigProps {
    readonly image: string;
    readonly character: PetCharacter;
    readonly expression: PetRigExpression;
    readonly mode: PetDisplayMode;
    readonly renderer?: 'legacy' | 'layered' | 'inochi2d';
}
/**
 * Render one character as a complete picture. The default renderer shows the
 * full-cell expression atlas and animates it purely by CSS frame switches;
 * the explicit legacy renderer keeps the complete expression sheet.
 * @param props - character role, fallback image, expression, and semantic activity mode.
 * @returns the animated picture subtree.
 */
export declare function PetRig({ image, character, expression, mode, renderer }: PetRigProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=PetRig.d.ts.map