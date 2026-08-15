import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import flashExpressionSheet from '../assets/flash-q-expression-sheet-v2.png';
import proExpressionSheet from '../assets/pro-q-expression-sheet-v2.png';
import { PetRig } from "./PetRig.js";
import { SPEECH_COUNT } from "./locales.js";
import css from './PetOverlay.module.css';
const expressionSheetFor = {
    flash: flashExpressionSheet,
    pro: proExpressionSheet,
};
function expressionFor(mode) {
    switch (mode) {
        case 'thinking': return 'thinking';
        case 'reading':
        case 'editing':
        case 'working': return 'focused';
        case 'replying': return 'talking';
        case 'celebrating': return 'celebrating';
        case 'troubled': return 'troubled';
        case 'resting': return 'idle';
    }
}
function rendererForPreview() {
    if (typeof window === 'undefined')
        return 'layered';
    const requested = new URLSearchParams(window.location.search).get('petRig');
    if (requested === 'legacy' || requested === 'layered' || requested === 'inochi2d')
        return requested;
    return 'layered';
}
/**
 * Render the supplied Flash Q or Pro Q concept image under semantic CSS state
 * animation. The image itself stays decorative; status and controls have
 * localized text alternatives.
 * @param props - standardized root-slot, locale, store, and activity props.
 * @returns the pointer-enabled pet control surface.
 */
export function PetOverlay({ useStore, actions, usePetActivity, t }) {
    const preferences = useStore(state => state);
    const activity = usePetActivity(state => state);
    if (!preferences.visible) {
        return (_jsx("aside", { className: css.root, "aria-label": t('action.show'), children: _jsxs("button", { className: css.restore, type: "button", onClick: () => { actions.show(); }, children: [_jsx("span", { "aria-hidden": "true", children: "Q" }), _jsx("span", { className: css.srOnly, children: t('action.show') })] }) }));
    }
    // Flash Q is temporarily hidden: the overlay always renders Pro Q.
    const character = 'pro';
    const mode = activity.mode;
    const status = `status.${mode}`;
    const speech = `speech.${mode}.${activity.speechSeed % SPEECH_COUNT[mode]}`;
    const expression = expressionFor(activity.mode);
    const renderer = rendererForPreview();
    const characterLabel = 'character.pro';
    return (_jsxs("aside", { className: css.root, "data-character": character, "data-mode": activity.mode, "data-phase": activity.phase, "aria-label": `${t(characterLabel)}：${t(status)}`, children: [_jsxs("div", { className: css.thoughts, "aria-hidden": "true", children: [_jsx("i", {}), _jsx("i", {}), _jsx("i", {})] }), _jsx("div", { className: css.petFrame, "data-renderer": renderer, children: _jsx(PetRig, { character: character, image: expressionSheetFor[character], expression: expression, mode: activity.mode, renderer: renderer }) }), _jsx("div", { className: css.speech, "data-mode": activity.mode, "aria-hidden": "true", children: t(speech) }), _jsx("div", { className: css.caption, "aria-hidden": "true", children: t(status) }), _jsx("div", { className: css.controls, children: _jsxs("button", { className: css.control, type: "button", onClick: () => { actions.hide(); }, children: ["\u00D7", _jsx("span", { className: css.srOnly, children: t('action.hide') })] }) })] }));
}
//# sourceMappingURL=PetOverlay.js.map