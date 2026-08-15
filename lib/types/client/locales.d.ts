/** Q pet overlay copy. */
/** Dictionary namespace owned by this plugin. */
export declare const NS = "pet";
/** Speech lines per display mode; PetOverlay picks by speechSeed % count. */
export declare const SPEECH_COUNT: Record<SpeechMode, number>;
/** Modes that carry selectable speech lines. */
export type SpeechMode = 'resting' | 'thinking' | 'reading' | 'editing' | 'working' | 'replying' | 'celebrating' | 'troubled';
/** Complete key set for the Q pet's compact controls and status labels. */
export type PetKey = 'action.hide' | 'action.show' | 'action.switchToFlash' | 'action.switchToPro' | 'character.flash' | 'character.pro' | SpeechKey | 'status.celebrating' | 'status.editing' | 'status.reading' | 'status.replying' | 'status.resting' | 'status.thinking' | 'status.troubled' | 'status.working';
type SpeechKey = {
    [M in SpeechMode]: `speech.${M}.${number}`;
}[SpeechMode];
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        /** The Q pet overlay's labels. */
        pet: PetKey;
    }
}
/** Simplified Chinese dictionary. */
export declare const zh: Record<PetKey, string>;
/** English dictionary. */
export declare const en: Record<PetKey, string>;
export {};
//# sourceMappingURL=locales.d.ts.map