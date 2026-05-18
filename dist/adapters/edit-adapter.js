import { Redactor } from "../security/redactor.js";
import { assertSandboxFileExists, readSandboxFile, writeSandboxFile, } from "./file-operations.js";
/**
 * pi-mono {@link EditOperations} implementation. The edit tool drives a
 * read → mutate → write flow and expects all three operations to observe
 * the same fs. By delegating every step to the sandbox `ReadWriteFs`, the
 * diff pi computes is guaranteed to apply to the exact bytes that the
 * read returned.
 */
export class EditAdapter {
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
    async writeFile(absolutePath, content) {
        await writeSandboxFile(this.#file, absolutePath, content);
    }
    async access(absolutePath) {
        await assertSandboxFileExists(this.#file, absolutePath);
    }
}
//# sourceMappingURL=edit-adapter.js.map