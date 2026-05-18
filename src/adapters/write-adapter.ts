import type { WriteOperations } from "@earendil-works/pi-coding-agent";
import type { IFileSystem } from "just-bash";
import { toVirtualPath } from "../fs/sandbox-paths.js";
import { Redactor } from "../security/redactor.js";
import { type SandboxFileContext, writeSandboxFile } from "./file-operations.js";

/**
 * Construction parameters for {@link WriteAdapter}.
 */
export interface WriteAdapterOptions {
  /** The sandbox filesystem (`ReadWriteFs({ root, allowSymlinks: false })`). */
  readonly fs: IFileSystem;
  /** Host-absolute sandbox root. */
  readonly root: string;
  /**
   * Redactor applied to `writeFile` content before it hits disk.
   * Prevents the agent from exfiltrating host env values by writing
   * them to a file that later gets synced / uploaded. Defaults to
   * {@link Redactor.noop}.
   */
  readonly redactor?: Redactor;
}

/**
 * pi-mono {@link WriteOperations} implementation that writes through the
 * sandbox `ReadWriteFs`. `writeFile()` auto-creates missing parent
 * directories so callers don't have to pair every write with an explicit
 * mkdir; `mkdir()` is exposed so pi tools that do an explicit mkdir still
 * route through the sandbox gate.
 */
export class WriteAdapter implements WriteOperations {
  readonly #file: SandboxFileContext;

  constructor(options: WriteAdapterOptions) {
    this.#file = {
      fs: options.fs,
      root: options.root,
      redactor: options.redactor ?? Redactor.noop(),
    };
  }

  async writeFile(absolutePath: string, content: string): Promise<void> {
    await writeSandboxFile(this.#file, absolutePath, content);
  }

  async mkdir(dir: string): Promise<void> {
    const virtualPath = toVirtualPath(this.#file.root, dir);
    await this.#file.fs.mkdir(virtualPath, { recursive: true });
  }
}
