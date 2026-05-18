# TypeScript slop refactor review plan

## Goal

Refactor the current TypeScript implementation without changing behavior, remove obvious slop, keep install/build/test/runtime output warning-free, and preserve git-install consumers by rebuilding `dist/`.

## Acceptance criteria

- `pnpm install --frozen-lockfile` exits 0 with no warnings.
- `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`, and `pnpm exec biome check . --diagnostic-level=info` exit 0.
- LSP diagnostics are clean for `src`, `test`, and `examples`.
- `bun run examples/smoke.ts` prints only passing `OK` rows.
- Redactor no-secret hot-path benchmark does not regress against `main`.
  - Runnable command: `bun run examples/benchmark-redactor.ts`.
  - Baseline evidence captured before the fast path: `54.003ms` for 200,000 iterations.
  - Current evidence from the in-repo benchmark: `20.691ms` for 200,000 iterations.
- Changed behavior remains pinned by focused tests before refactor edits.
- Fresh Oracle and Momus review sessions find no blocking issues.

## Implementation scope

- Add explicit pnpm `allowBuilds: false` policy to remove install warnings.
- Add typed sandbox error classes while preserving `code` values.
- Share duplicate read/write/access adapter operations through a focused helper.
- Remove `any[]` factory signatures and register-tool casts via exact host factory types.
- Keep redaction semantics while adding safe fast paths.
- Remove stale generated `dist/tools/disable-grep.*` artifacts and align current-state docs with the existing sandboxed-`bash grep` policy.

## QA evidence required

- Baseline gates before refactor.
- Full gates after refactor.
- Manual smoke execution through the example surface.
- Runtime benchmark execution through `examples/benchmark-redactor.ts`.
- Fresh review approvals before commit.
