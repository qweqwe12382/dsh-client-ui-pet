var __rewriteRelativeImportExtension = (this && this.__rewriteRelativeImportExtension) || function (path, preserveJsx) {
    if (typeof path === "string" && /^\.\.?\//.test(path)) {
        return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function (m, tsx, d, ext, cm) {
            return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : (d + ext + "." + cm.toLowerCase() + "js");
        });
    }
    return path;
};
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/** Browser adapter for the repository's Inochi2D WebAssembly runtime. */
import { useEffect, useRef, useState } from 'react';
import css from './PetOverlay.module.css';
const MANIFEST_URL = '/inochi2d/manifest.json';
const emotionFor = (mode, expression) => {
    switch (mode) {
        case 'thinking': return 'thinking';
        case 'replying': return 'speaking';
        case 'celebrating': return 'happy';
        case 'troubled': return 'sad';
        case 'reading':
        case 'editing':
        case 'working': return 'focused';
        case 'resting': return expression === 'idle' ? 'neutral' : expression;
    }
};
const reactionFor = (mode) => {
    switch (mode) {
        case 'thinking': return 'small_nod';
        case 'replying': return 'speaking';
        case 'celebrating': return 'emphasis';
        case 'troubled': return 'look_left';
        default: return undefined;
    }
};
const resolveAsset = (value, base) => new URL(value, base).toString();
const canvasMetrics = (canvas, maxDevicePixelRatio) => {
    const parent = canvas.parentElement;
    const width = parent?.clientWidth || canvas.clientWidth || 1;
    const height = parent?.clientHeight || canvas.clientHeight || 1;
    const ratio = typeof window !== 'undefined' && window.devicePixelRatio > 0 ? window.devicePixelRatio : 1;
    return { width, height, devicePixelRatio: maxDevicePixelRatio ? Math.min(ratio, maxDevicePixelRatio) : ratio };
};
/** Render one Q character through Inochi2D when a host manifest is present. */
export function PetInochiRig({ image, character, expression, mode }) {
    const canvasRef = useRef(null);
    const controllerRef = useRef(null);
    const [status, setStatus] = useState('loading');
    const [error, setError] = useState(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || typeof window === 'undefined')
            return;
        if (!canvas.getContext('webgl2') && !canvas.getContext('webgl')) {
            setStatus('fallback');
            return;
        }
        let disposed = false;
        let resizeObserver;
        const load = async () => {
            try {
                const manifestUrl = new URL(MANIFEST_URL, window.location.href).toString();
                const response = await fetch(manifestUrl);
                if (!response.ok)
                    throw new Error(`manifest ${response.status}`);
                const manifest = await response.json();
                const model = manifest.models.find(entry => entry.id === character);
                if (!model) {
                    setStatus('fallback');
                    return;
                }
                const bridgeUrl = resolveAsset(manifest.runtime.bridge, manifestUrl);
                const wasmUrl = resolveAsset(manifest.runtime.wasm, manifestUrl);
                const bridge = await import(__rewriteRelativeImportExtension(/* @vite-ignore */ bridgeUrl));
                if (typeof bridge.createInochi2DController !== 'function')
                    throw new Error('invalid bridge');
                const controller = await bridge.createInochi2DController({ wasmUrl });
                if (disposed) {
                    await controller.unmount();
                    return;
                }
                await controller.mount(canvas);
                const metrics = canvasMetrics(canvas, manifest.runtime.maxDevicePixelRatio);
                await controller.resize(metrics.width, metrics.height, metrics.devicePixelRatio);
                const modelUrl = resolveAsset(model.model, manifestUrl);
                const motionUrl = model.motion ? resolveAsset(model.motion, manifestUrl) : undefined;
                await controller.loadModel(modelUrl, motionUrl);
                await controller.setCameraTransform(model.camera?.x ?? 0, model.camera?.y ?? 1450, model.camera?.scale ?? 0.32);
                await controller.configureAnimationGroups?.({
                    idleAnimations: model.idleAnimations,
                    idleAnimationProfiles: model.idleAnimationProfiles,
                    reactionAnimations: model.reactionAnimations,
                    emotionAnimations: model.emotionAnimations,
                });
                controllerRef.current = controller;
                resizeObserver = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(() => {
                    const next = canvasMetrics(canvas, manifest.runtime.maxDevicePixelRatio);
                    void controller.resize(next.width, next.height, next.devicePixelRatio);
                });
                resizeObserver?.observe(canvas.parentElement ?? canvas);
                if (model.autoAnimation) {
                    await controller.playAnimation?.(model.autoAnimation, { loop: true, restart: true, kind: 'idle' });
                }
                setStatus('ready');
            }
            catch (loadError) {
                if (disposed)
                    return;
                setError(loadError instanceof Error ? loadError.message : String(loadError));
                setStatus('error');
            }
        };
        void load();
        return () => {
            disposed = true;
            resizeObserver?.disconnect();
            const controller = controllerRef.current;
            controllerRef.current = null;
            if (controller)
                void controller.unmount();
        };
    }, [character]);
    useEffect(() => {
        const controller = controllerRef.current;
        if (!controller || status !== 'ready')
            return;
        const emotion = emotionFor(mode, expression);
        const reaction = reactionFor(mode);
        void controller.playEmotionAnimation?.(emotion);
        if (reaction)
            void controller.playReactionAnimation?.(reaction);
        if (mode !== 'replying') {
            void controller.setLipSyncValue?.(0, { immediate: false, viseme: 'neutral' });
            return;
        }
        let tick = 0;
        const interval = window.setInterval(() => {
            tick += 1;
            const value = 0.22 + (Math.sin(tick * 1.7) * 0.5 + 0.5) * 0.58;
            const viseme = tick % 5 === 0 ? 'o' : tick % 3 === 0 ? 'a' : 'i';
            void controller.setLipSyncValue?.(value, { viseme, immediate: false });
        }, 90);
        return () => {
            window.clearInterval(interval);
            void controller.setLipSyncValue?.(0, { immediate: false, viseme: 'neutral' });
        };
    }, [expression, mode, status]);
    return (_jsxs("div", { className: css.inochiViewport, "data-inochi-status": status, "data-inochi-error": error ?? undefined, "aria-hidden": "true", children: [_jsx("canvas", { ref: canvasRef, className: css.inochiCanvas }), (status === 'fallback' || status === 'error') && _jsx("img", { className: css.inochiFallback, src: image, alt: "" })] }));
}
//# sourceMappingURL=PetInochiRig.js.map