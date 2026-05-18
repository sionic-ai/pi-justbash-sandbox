export declare class SandboxEscapeError extends Error {
    readonly code = "SANDBOX_ESCAPE";
    constructor(root: string, target: string);
}
export declare class SandboxFileNotFoundError extends Error {
    readonly code = "ENOENT";
    constructor(path: string);
}
//# sourceMappingURL=errors.d.ts.map