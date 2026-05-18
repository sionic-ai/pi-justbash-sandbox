import type { ReadOperations } from "@earendil-works/pi-coding-agent";
import type { IFileSystem } from "just-bash";
import { detectImageMagic } from "../fs/detect-content-type.js";
import { toVirtualPath } from "../fs/sandbox-paths.js";
import { Redactor } from "../security/redactor.js";
import {
  assertSandboxFileExists,
  readSandboxFile,
  type SandboxFileContext,
} from "./file-operations.js";

/**
 * Construction parameters for {@link ReadAdapter}.
 */
export interface ReadAdapterOptions {
  /** The sandbox filesystem (`ReadWriteFs({ root, allowSymlinks: false })`). */
  readonly fs: IFileSystem;
  /** Host-absolute sandbox root. */
  readonly root: string;
  /**
   * Redactor applied to text file content before it is returned to pi.
   * Skipped for files whose magic bytes identify them as binary (image
   * formats) so raw bytes are preserved for MIME detection and image
   * attachments. Defaults to {@link Redactor.noop}.
   */
  readonly redactor?: Redactor;
}

/**
 * pi-mono {@link ReadOperations} implementation that delegates to the
 * sandbox `ReadWriteFs`. Host-absolute paths from pi are translated to
 * virtual paths before hitting the fs gate so the sandbox's built-in
 * symlink + TOCTOU protection keeps working. Paths that escape the
 * sandbox reject with the underlying fs error.
 */
export class ReadAdapter implements ReadOperations {
  readonly #file: SandboxFileContext;

  constructor(options: ReadAdapterOptions) {
    this.#file = {
      fs: options.fs,
      root: options.root,
      redactor: options.redactor ?? Redactor.noop(),
    };
  }

  async readFile(absolutePath: string): Promise<Buffer> {
    return readSandboxFile(this.#file, absolutePath);
  }

  async access(absolutePath: string): Promise<void> {
    await assertSandboxFileExists(this.#file, absolutePath);
  }

  async detectImageMimeType(absolutePath: string): Promise<string | null> {
    const virtualPath = toVirtualPath(this.#file.root, absolutePath);
    const bytes = await this.#file.fs.readFileBuffer(virtualPath);
    return detectImageMagic(bytes);
  }
}
