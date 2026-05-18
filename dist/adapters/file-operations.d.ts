import type { IFileSystem } from "just-bash";
import type { Redactor } from "../security/redactor.js";
export type SandboxFileContext = {
    readonly fs: IFileSystem;
    readonly root: string;
    readonly redactor: Redactor;
};
export declare function readSandboxFile(context: SandboxFileContext, absolutePath: string): Promise<Buffer>;
export declare function writeSandboxFile(context: SandboxFileContext, absolutePath: string, content: string): Promise<void>;
export declare function assertSandboxFileExists(context: SandboxFileContext, absolutePath: string): Promise<void>;
//# sourceMappingURL=file-operations.d.ts.map