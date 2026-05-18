import type { createBashToolDefinition, createEditToolDefinition, createReadToolDefinition, createWriteToolDefinition } from "@earendil-works/pi-coding-agent";
/**
 * Shape of the four tool-definition factory functions this extension
 * needs to bind sandboxed `bash`/`read`/`write`/`edit` tools.
 *
 * Host runtimes expose the same public surface for these factories, so the
 * rest of the codebase can stay agnostic about which runtime is active by
 * accepting a `ToolFactories` parameter and letting each entry file provide the
 * concrete implementation via its own static imports.
 *
 * Using a structural interface means there is no runtime dependency on
 * any host module here — entry files wire the binding, so the compiled
 * `register-tools.js` contains no import of host-specific modules.
 */
export interface ToolFactories {
    readonly createBashToolDefinition: typeof createBashToolDefinition;
    readonly createReadToolDefinition: typeof createReadToolDefinition;
    readonly createWriteToolDefinition: typeof createWriteToolDefinition;
    readonly createEditToolDefinition: typeof createEditToolDefinition;
}
//# sourceMappingURL=tool-factories.d.ts.map