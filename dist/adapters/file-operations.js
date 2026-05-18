import path from "node:path";
import { looksText } from "../fs/detect-content-type.js";
import { SandboxFileNotFoundError } from "../fs/errors.js";
import { toVirtualPath } from "../fs/sandbox-paths.js";
export async function readSandboxFile(context, absolutePath) {
    const virtualPath = toVirtualPath(context.root, absolutePath);
    const bytes = await context.fs.readFileBuffer(virtualPath);
    const raw = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (context.redactor.isNoop() || !looksText(bytes)) {
        return raw;
    }
    return context.redactor.redactBuffer(raw);
}
export async function writeSandboxFile(context, absolutePath, content) {
    const virtualPath = toVirtualPath(context.root, absolutePath);
    const parent = path.posix.dirname(virtualPath);
    if (parent !== "" && parent !== "/" && parent !== ".") {
        await context.fs.mkdir(parent, { recursive: true });
    }
    const redacted = context.redactor.isNoop() ? content : context.redactor.redact(content);
    await context.fs.writeFile(virtualPath, redacted);
}
export async function assertSandboxFileExists(context, absolutePath) {
    const virtualPath = toVirtualPath(context.root, absolutePath);
    const exists = await context.fs.exists(virtualPath);
    if (!exists) {
        throw new SandboxFileNotFoundError(absolutePath);
    }
}
//# sourceMappingURL=file-operations.js.map