export class SandboxEscapeError extends Error {
  readonly code = "SANDBOX_ESCAPE";

  constructor(root: string, target: string) {
    super(`path ${JSON.stringify(target)} escapes sandbox root ${JSON.stringify(root)}`);
    this.name = "SandboxEscapeError";
  }
}

export class SandboxFileNotFoundError extends Error {
  readonly code = "ENOENT";

  constructor(path: string) {
    super(`ENOENT: no such file or directory, ${path}`);
    this.name = "SandboxFileNotFoundError";
  }
}
