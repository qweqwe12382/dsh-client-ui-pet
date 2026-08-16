import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/** DOM renderer for the repository-owned Q pet bone tree. */
import { useEffect, useState } from 'react';
import { advancePetRig, createPetRigFrame, petRigStyle } from "./pet-rig.js";
import { petSourceRigAssets } from "./pet-source-rig-assets.js";
import { PetInochiRig } from "./PetInochiRig.js";
import css from './PetOverlay.module.css';
function reducedMotion() {
    return typeof window !== 'undefined'
        && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function useReducedMotion() {
    const [value, setValue] = useState(reducedMotion);
    useEffect(() => {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function')
            return;
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => { setValue(media.matches); };
        update();
        media.addEventListener('change', update);
        return () => { media.removeEventListener('change', update); };
    }, []);
    return value;
}
function usePetRig(mode) {
    const motionReduced = useReducedMotion();
    const [frame, setFrame] = useState(() => createPetRigFrame());
    useEffect(() => {
        const neutral = createPetRigFrame();
        setFrame(motionReduced ? advancePetRig(neutral, { mode, reducedMotion: true }, 0) : neutral);
        if (motionReduced)
            return;
        if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function')
            return;
        let disposed = false;
        let animationFrame = 0;
        let previous = typeof performance === 'undefined' ? Date.now() : performance.now();
        let accumulator = 0;
        const fixedStep = 1000 / 60;
        const tick = (now) => {
            if (disposed)
                return;
            const delta = now - previous;
            previous = now;
            accumulator = Math.min(accumulator + Math.max(0, Math.min(delta, 50)), 100);
            const steps = Math.floor(accumulator / fixedStep);
            if (steps > 0) {
                accumulator -= steps * fixedStep;
                setFrame((current) => {
                    let next = current;
                    for (let index = 0; index < steps; index += 1) {
                        next = advancePetRig(next, { mode, reducedMotion: false }, fixedStep);
                    }
                    return next;
                });
            }
            if (document.visibilityState !== 'hidden')
                animationFrame = window.requestAnimationFrame(tick);
        };
        const resume = () => {
            if (document.visibilityState === 'hidden' || disposed || animationFrame !== 0)
                return;
            previous = typeof performance === 'undefined' ? Date.now() : performance.now();
            animationFrame = window.requestAnimationFrame(tick);
        };
        const pause = () => {
            if (animationFrame !== 0)
                window.cancelAnimationFrame(animationFrame);
            animationFrame = 0;
            accumulator = 0;
        };
        const visibility = () => {
            if (document.visibilityState === 'hidden')
                pause();
            else
                resume();
        };
        document.addEventListener('visibilitychange', visibility);
        resume();
        return () => {
            disposed = true;
            pause();
            document.removeEventListener('visibilitychange', visibility);
        };
    }, [mode, motionReduced]);
    return frame;
}
/**
 * Render one character as a complete picture. The default renderer shows the
 * full-cell expression atlas and animates it purely by CSS frame switches;
 * the explicit legacy renderer keeps the complete expression sheet.
 * @param props - character role, fallback image, expression, and semantic activity mode.
 * @returns the animated picture subtree.
 */
export function PetRig({ image, character, expression, mode, renderer = 'layered' }) {
    const frame = usePetRig(mode);
    const layers = petSourceRigAssets[character];
    return (_jsxs("div", { className: css.rig, "data-rig-mode": mode, "data-rig-renderer": renderer, style: petRigStyle(frame), children: [renderer === 'inochi2d' ? _jsx(PetInochiRig, { image: image, character: character, expression: expression, mode: mode }) : null, _jsx("div", { className: css.boneRoot, children: _jsx("div", { className: css.bonePelvis, style: renderer === 'inochi2d' ? { display: 'none' } : undefined, children: _jsx("div", { className: css.boneTorso, children: renderer === 'layered' ? (_jsx(SourceSkeletonPet, { character: character, layers: layers, expression: expression })) : (_jsx("div", { className: css.boneHead, children: _jsx("div", { className: css.boneHair, children: _jsx("div", { className: css.boneTail, children: _jsx("div", { className: css.spriteViewport, "data-expression": expression, "data-renderer": renderer, children: _jsx("div", { className: css.legacySprite, "aria-hidden": "true", children: _jsx("img", { className: css.sprite, src: image, alt: "" }) }) }) }) }) })) }) }) })] }));
}
function SourceSkeletonPet({ character, layers, expression }) {
    return (_jsx("div", { className: css.skeletonViewport, "data-character": character, "data-expression": expression, "data-layered-expression": expression, "data-renderer": "layered", "aria-hidden": "true", children: _jsx("img", { className: css.skeletonHeadAtlas, src: layers.headAtlas, alt: "" }) }));
}
//# sourceMappingURL=PetRig.js.map