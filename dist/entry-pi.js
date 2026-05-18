import { createBashToolDefinition, createEditToolDefinition, createReadToolDefinition, createWriteToolDefinition, } from "@earendil-works/pi-coding-agent";
import { createExtensionFactory } from "./extension-factory.js";
/**
 * pi-mono `ExtensionFactory` entry bound to the canonical
 * `@earendil-works/pi-coding-agent` host.
 *
 * Loaded by pi via `package.json#pi.extensions` when the host runtime
 * resolves `@earendil-works/pi-coding-agent` successfully. Other pi-compatible
 * hosts may need their own entry once pi-mono supports optional extension
 * entries without failing the whole load.
 */
export default createExtensionFactory({
    createBashToolDefinition,
    createReadToolDefinition,
    createWriteToolDefinition,
    createEditToolDefinition,
});
//# sourceMappingURL=entry-pi.js.map