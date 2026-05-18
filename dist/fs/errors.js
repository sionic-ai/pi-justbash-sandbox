export class SandboxEscapeError extends Error {
    code = "SANDBOX_ESCAPE";
    constructor(root, target) {
        super(`path ${JSON.stringify(target)} escapes sandbox root ${JSON.stringify(root)}`);
        this.name = "SandboxEscapeError";
    }
}
export class SandboxFileNotFoundError extends Error {
    code = "ENOENT";
    constructor(path) {
        super(`ENOENT: no such file or directory, ${path}`);
        this.name = "SandboxFileNotFoundError";
    }
}
//# sourceMappingURL=errors.js.map