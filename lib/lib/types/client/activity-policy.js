/** Deterministic Tool-category and Turn-settlement policy for the Q pet. */
const EDITING_TOOLS = new Set([
    'edit', 'write', 'str_replace_editor', 'apply_patch', 'create', 'delete', 'move', 'rename',
]);
const READING_TOOLS = new Set([
    'read', 'read_image', 'glob', 'grep', 'lsp', 'web_search', 'web_fetch', 'list',
]);
/**
 * Reduce a Tool name to an intentionally small display category. Unknown names
 * remain general work rather than being described with false precision.
 * @param name - Tool name from a `tool/call` event.
 * @returns its ambient activity category.
 */
export function classifyTool(name) {
    if (EDITING_TOOLS.has(name))
        return 'editing';
    if (READING_TOOLS.has(name))
        return 'reading';
    return 'working';
}
/**
 * Apply the visible priority to active Tool categories.
 * @param tools - the currently open Tool categories for one Turn.
 * @returns the pet's most specific safe activity category.
 */
export function activeToolMode(tools) {
    let current;
    for (const tool of tools) {
        if (tool === 'editing')
            return 'editing';
        if (tool === 'reading')
            current = current === 'working' ? 'reading' : current ?? 'reading';
        if (tool === 'working')
            current ??= 'working';
    }
    return current;
}
/**
 * Convert a durable Turn-end discriminator into the pet's nonverbal result.
 * @param reason - the `turn/end` reason kind.
 * @returns completion only for the normal completed discriminator.
 */
export function outcomeFor(reason) {
    return reason === 'completed' ? 'completed' : 'troubled';
}
//# sourceMappingURL=activity-policy.js.map