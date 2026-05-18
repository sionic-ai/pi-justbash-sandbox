import { detectImageMagic } from "../fs/detect-content-type.js";
import { toVirtualPath } from "../fs/sandbox-paths.js";
import { Redactor } from "../security/redactor.js";
import { assertSandboxFileExists, readSandboxFile, } from "./file-operations.js";
/**
 * pi-mono {@link ReadOperations} implementation that delegates to the
 * sandbox `ReadWriteFs`. Host-absolute paths from pi are translated to
 * virtual paths before hitting the fs gate so the sandbox's built-in
 * symlink + TOCTOU protection keeps working. Paths that escape the
 * sandbox reject with the underlying fs error.
 */
export class ReadAdapter {
    #file;
    constructor(options) {
        this.#file = {
            fs: options.fs,
            root: options.root,
            redactor: options.redactor ?? Redactor.noop(),
        };
    }
    async readFile(absolutePath) {
        return readSandboxFile(this.#file, absolutePath);
    }
    async access(absolutePath) {
        await assertSandboxFileExists(this.#file, absolutePath);
    }
    async detectImageMimeType(absolutePath) {
        const virtualPath = toVirtualPath(this.#file.root, absolutePath);
        const bytes = await this.#file.fs.readFileBuffer(virtualPath);
        return detectImageMagic(bytes);
    }
}
//# sourceMappingURL=read-adapter.js.map