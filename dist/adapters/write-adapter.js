import { toVirtualPath } from "../fs/sandbox-paths.js";
import { Redactor } from "../security/redactor.js";
import { writeSandboxFile } from "./file-operations.js";
/**
 * pi-mono {@link WriteOperations} implementation that writes through the
 * sandbox `ReadWriteFs`. `writeFile()` auto-creates missing parent
 * directories so callers don't have to pair every write with an explicit
 * mkdir; `mkdir()` is exposed so pi tools that do an explicit mkdir still
 * route through the sandbox gate.
 */
export class WriteAdapter {
    #file;
    constructor(options) {
        this.#file = {
            fs: options.fs,
            root: options.root,
            redactor: options.redactor ?? Redactor.noop(),
        };
    }
    async writeFile(absolutePath, content) {
        await writeSandboxFile(this.#file, absolutePath, content);
    }
    async mkdir(dir) {
        const virtualPath = toVirtualPath(this.#file.root, dir);
        await this.#file.fs.mkdir(virtualPath, { recursive: true });
    }
}
//# sourceMappingURL=write-adapter.js.map