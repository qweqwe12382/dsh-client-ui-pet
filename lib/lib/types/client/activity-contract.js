/** Content-free activity values assembled from the selected Session event log. */
/** Stable empty value used before a session has a matching Turn. */
export const EMPTY_PET_ACTIVITY_SNAPSHOT = { activity: null };
/**
 * Compare content-free activity values before publishing to React.
 * @param left - first activity value.
 * @param right - second activity value.
 * @returns whether both values have identical semantic fields.
 */
export function samePetActivity(left, right) {
    return left === right || (left !== null && right !== null
        && left.active === right.active
        && left.mode === right.mode
        && left.outcome === right.outcome
        && left.startedAt === right.startedAt
        && left.completedAt === right.completedAt
        && left.turn === right.turn);
}
//# sourceMappingURL=activity-contract.js.map