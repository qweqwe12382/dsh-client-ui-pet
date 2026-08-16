/** Small repository-owned bone and spring runtime for the Q pet overlay. */
const TARGETS = {
    resting: {
        rootX: 0, rootY: 0, rootRotation: 0, torsoRotation: 0, headRotation: 0,
        hairRotation: 0, tailRotation: 0, breathing: 1,
    },
    thinking: {
        rootX: -1, rootY: -1, rootRotation: -1.4, torsoRotation: -0.8, headRotation: -2.6,
        hairRotation: -1.2, tailRotation: -2, breathing: 0.75,
    },
    reading: {
        rootX: 0, rootY: 0, rootRotation: 0.5, torsoRotation: 0.4, headRotation: 1.8,
        hairRotation: 0.8, tailRotation: 1.4, breathing: 0.65,
    },
    editing: {
        rootX: 0.5, rootY: 0, rootRotation: 0.7, torsoRotation: 0.5, headRotation: 0.9,
        hairRotation: 0.6, tailRotation: 1.8, breathing: 0.8,
    },
    working: {
        rootX: 0, rootY: -0.5, rootRotation: 0.4, torsoRotation: 0.4, headRotation: -0.8,
        hairRotation: -0.5, tailRotation: -1, breathing: 0.9,
    },
    replying: {
        rootX: 0, rootY: 0, rootRotation: 0, torsoRotation: 0.25, headRotation: 0.4,
        hairRotation: 0.25, tailRotation: 0.5, breathing: 0.85,
    },
    celebrating: {
        rootX: 0, rootY: -4, rootRotation: -1.2, torsoRotation: -1.4, headRotation: -1.8,
        hairRotation: -2.4, tailRotation: -4, breathing: 0,
    },
    troubled: {
        rootX: 0, rootY: 2, rootRotation: 1.6, torsoRotation: 1.2, headRotation: 2.1,
        hairRotation: 1.4, tailRotation: 3, breathing: 0,
    },
};
const ZERO_CHANNEL = { value: 0, velocity: 0 };
function bone(x = ZERO_CHANNEL, y = ZERO_CHANNEL, rotation = ZERO_CHANNEL) {
    return {
        x: x.value,
        y: y.value,
        rotation: rotation.value,
        velocityX: x.velocity,
        velocityY: y.velocity,
        velocityRotation: rotation.velocity,
    };
}
function channel(value, velocity) {
    return { value, velocity };
}
function stepChannel(current, target, stiffness, damping, dt) {
    const acceleration = (target - current.value) * stiffness - current.velocity * damping;
    const velocity = current.velocity + acceleration * dt;
    return channel(current.value + velocity * dt, velocity);
}
function channelsFromBone(value) {
    return {
        x: channel(value.x, value.velocityX),
        y: channel(value.y, value.velocityY),
        rotation: channel(value.rotation, value.velocityRotation),
    };
}
/**
 * Create a neutral frame with no accumulated spring velocity.
 * @returns an immutable neutral rig frame.
 */
export function createPetRigFrame() {
    return {
        timeMs: 0,
        root: bone(),
        pelvis: bone(),
        torso: bone(),
        head: bone(),
        hair: bone(),
        tail: bone(),
    };
}
/**
 * Advance the Q pet bone tree by one clamped frame.
 * @param frame - previous immutable rig frame.
 * @param input - semantic activity mode and motion preference.
 * @param deltaMs - elapsed wall-clock time since the previous frame.
 * @returns the next immutable rig frame.
 */
export function advancePetRig(frame, input, deltaMs) {
    const elapsedMs = Math.max(0, Math.min(deltaMs, 50));
    const dt = elapsedMs / 1000;
    const timeMs = frame.timeMs + elapsedMs;
    const target = TARGETS[input.mode];
    if (input.reducedMotion) {
        return {
            timeMs,
            root: bone(channel(target.rootX, 0), channel(target.rootY, 0), channel(target.rootRotation, 0)),
            pelvis: bone(),
            torso: bone(channel(0, 0), channel(0, 0), channel(target.torsoRotation, 0)),
            head: bone(channel(0, 0), channel(0, 0), channel(target.headRotation, 0)),
            hair: bone(channel(0, 0), channel(0, 0), channel(target.hairRotation, 0)),
            tail: bone(channel(0, 0), channel(0, 0), channel(target.tailRotation, 0)),
        };
    }
    const root = channelsFromBone(frame.root);
    const torso = channelsFromBone(frame.torso);
    const head = channelsFromBone(frame.head);
    const hair = channelsFromBone(frame.hair);
    const tail = channelsFromBone(frame.tail);
    const breathing = Math.sin(timeMs / 1200) * target.breathing;
    const rootSway = Math.sin(timeMs / 2600 + 0.2) * 1.6 * target.breathing;
    const nextRootX = stepChannel(root.x, target.rootX + Math.sin(timeMs / 3100) * 1.2 * target.breathing, 54, 12, dt);
    const nextRootY = stepChannel(root.y, target.rootY + breathing * 3.2, 54, 12, dt);
    const nextRootRotation = stepChannel(root.rotation, target.rootRotation + rootSway, 44, 10, dt);
    const nextTorsoRotation = stepChannel(torso.rotation, target.torsoRotation + breathing * 1.8, 40, 9, dt);
    // Head sway is halved: the head atlas is a separately feathered layer, and
    // large rotations would show its edge against the static body underneath.
    const headSway = Math.sin(timeMs / 1900) * 0.9 * target.breathing;
    const nextHeadX = stepChannel(head.x, headSway, 24, 7, dt);
    const nextHeadRotation = stepChannel(head.rotation, target.headRotation + headSway, 34, 8, dt);
    const secondaryAmount = 0.35 + target.breathing * 0.65;
    const hairSway = Math.sin(timeMs / 1350 + 0.4) * 2.6 * secondaryAmount
        + Math.sin(timeMs / 2700) * 0.8 * secondaryAmount;
    const tailSway = Math.sin(timeMs / 2050 + 1.1) * 5.2 * secondaryAmount
        + Math.sin(timeMs / 3300) * 1.1 * secondaryAmount;
    const nextHairX = stepChannel(hair.x, Math.sin(timeMs / 1750 + 0.7) * 1.2 * secondaryAmount, 16, 5.2, dt);
    const nextHairY = stepChannel(hair.y, Math.cos(timeMs / 1480) * 1.4 * secondaryAmount, 15, 5.1, dt);
    const nextHairRotation = stepChannel(hair.rotation, nextHeadRotation.value * 0.38 + target.hairRotation + hairSway, 22, 6.5, dt);
    const nextTailX = stepChannel(tail.x, Math.sin(timeMs / 2250 + 1.2) * 1.8 * secondaryAmount, 13, 5, dt);
    const nextTailY = stepChannel(tail.y, Math.cos(timeMs / 1820 + 0.4) * 1.1 * secondaryAmount, 12, 4.8, dt);
    const nextTailRotation = stepChannel(tail.rotation, nextRootRotation.value * 0.45 + target.tailRotation + tailSway, 18, 6, dt);
    return {
        timeMs,
        root: bone(nextRootX, nextRootY, nextRootRotation),
        pelvis: bone(),
        torso: bone(ZERO_CHANNEL, channel(breathing * 1.4, 0), nextTorsoRotation),
        head: bone(nextHeadX, channel(breathing * 0.6, 0), nextHeadRotation),
        hair: bone(nextHairX, nextHairY, nextHairRotation),
        tail: bone(nextTailX, nextTailY, nextTailRotation),
    };
}
/**
 * Convert a frame to CSS custom properties consumed by the rig layers.
 * @param frame - immutable rig frame.
 * @returns CSS custom-property values in pixels and degrees.
 */
export function petRigStyle(frame) {
    return {
        '--pet-rig-root-x': `${frame.root.x.toFixed(3)}px`,
        '--pet-rig-root-y': `${frame.root.y.toFixed(3)}px`,
        '--pet-rig-root-rotation': `${frame.root.rotation.toFixed(3)}deg`,
        '--pet-rig-torso-y': `${frame.torso.y.toFixed(3)}px`,
        '--pet-rig-torso-rotation': `${frame.torso.rotation.toFixed(3)}deg`,
        '--pet-rig-head-x': `${frame.head.x.toFixed(3)}px`,
        '--pet-rig-head-y': `${frame.head.y.toFixed(3)}px`,
        '--pet-rig-head-rotation': `${frame.head.rotation.toFixed(3)}deg`,
        '--pet-rig-hair-x': `${frame.hair.x.toFixed(3)}px`,
        '--pet-rig-hair-y': `${frame.hair.y.toFixed(3)}px`,
        '--pet-rig-hair-rotation': `${frame.hair.rotation.toFixed(3)}deg`,
        '--pet-rig-tail-x': `${frame.tail.x.toFixed(3)}px`,
        '--pet-rig-tail-y': `${frame.tail.y.toFixed(3)}px`,
        '--pet-rig-tail-rotation': `${frame.tail.rotation.toFixed(3)}deg`,
        '--pet-rig-head-x-legacy': `${(frame.head.x * 0.2).toFixed(3)}px`,
        '--pet-rig-head-y-legacy': `${(frame.head.y * 0.2).toFixed(3)}px`,
        '--pet-rig-hair-x-legacy': `${(frame.hair.x * 0.12).toFixed(3)}px`,
        '--pet-rig-hair-y-legacy': `${(frame.hair.y * 0.12).toFixed(3)}px`,
        '--pet-rig-tail-x-legacy': `${(frame.tail.x * 0.12).toFixed(3)}px`,
        '--pet-rig-tail-y-legacy': `${(frame.tail.y * 0.12).toFixed(3)}px`,
        '--pet-rig-hair-rotation-legacy': `${(frame.hair.rotation * 0.08).toFixed(3)}deg`,
        '--pet-rig-tail-rotation-legacy': `${(frame.tail.rotation * 0.05).toFixed(3)}deg`,
    };
}
//# sourceMappingURL=pet-rig.js.map