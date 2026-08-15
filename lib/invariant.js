//#region lib/types/invariant.js
/**
* Package-owned invariant companion for `@deepseek-ai/dsh-client-ui-pet`.
* @module @deepseek-ai/dsh-client-ui-pet/invariant
*/
const PACKAGE_NAME = "@deepseek-ai/dsh-client-ui-pet";
/** Cordis companion plugin name. */
const name = "client-ui-pet-invariant";
/** Service required before the companion can reserve package ownership. */
const inject = ["invariants"];
/**
* No runtime invariant: the package owns no cross-plugin mutable state. Its
* activity source, view registry entries, store, and overlay registration all
* live under one client fiber and are removed by that fiber's disposer.
*/
const install = () => {};
/**
* Register this package's invariant companion.
* @param ctx - Cordis context carrying the invariant service.
* @returns the installed registration's disposer after setup succeeds.
*/
const apply = (ctx) => Promise.resolve(ctx.invariants.register(PACKAGE_NAME, install));
//#endregion
export { apply, inject, name };
