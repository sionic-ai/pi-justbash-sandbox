import path from "node:path";
import type { IFileSystem } from "just-bash";
import { looksText } from "../fs/detect-content-type.js";
import { SandboxFileNotFoundError } from "../fs/errors.js";
import { toVirtualPath } from "../fs/sandbox-paths.js";
import type { Redactor } from "../security/redactor.js";

export type SandboxFileContext = {
  readonly fs: IFileSystem;
  readonly root: string;
  readonly redactor: Redactor;
};

export async function readSandboxFile(
  context: SandboxFileContext,
  absolutePath: string,
): Promise<Buffer> {
  const virtualPath = toVirtualPath(context.root, absolutePath);
  const bytes = await context.fs.readFileBuffer(virtualPath);
  const raw = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (context.redactor.isNoop() || !looksText(bytes)) {
    return raw;
  }
  return context.redactor.redactBuffer(raw);
}

export async function writeSandboxFile(
  context: SandboxFileContext,
  absolutePath: string,
  content: string,
): Promise<void> {
  const virtualPath = toVirtualPath(context.root, absolutePath);
  const parent = path.posix.dirname(virtualPath);
  if (parent !== "" && parent !== "/" && parent !== ".") {
    await context.fs.mkdir(parent, { recursive: true });
  }
  const redacted = context.redactor.isNoop() ? content : context.redactor.redact(content);
  await context.fs.writeFile(virtualPath, redacted);
}

export async function assertSandboxFileExists(
  context: SandboxFileContext,
  absolutePath: string,
): Promise<void> {
  const virtualPath = toVirtualPath(context.root, absolutePath);
  const exists = await context.fs.exists(virtualPath);
  if (!exists) {
    throw new SandboxFileNotFoundError(absolutePath);
  }
}
