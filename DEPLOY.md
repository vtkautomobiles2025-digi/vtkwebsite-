
## Security patch — 31 December 2026

Vercel blocks deploys of Next.js versions affected by CVE-2025-66478, a
CVSS 10.0 unauthenticated remote code execution flaw in the React Server
Components protocol. The build fails outright with "Vulnerable version of
Next.js detected".

This copy is patched:

| Package | Was | Now |
|---|---|---|
| next | 15.5.4 | 15.5.31 |
| postcss | 8.5.x (via next) | 8.5.35, pinned by `overrides` |
| sharp | 0.34.5 (via next) | 0.35.6, pinned by `overrides` |

`npm audit` reports zero vulnerabilities. Staying on the 15.5 line means no
breaking changes — Next 16 would have required config and lint migration.

The `overrides` block in package.json forces patched versions of two packages
that Next pulls in itself. Do not remove it; `npm install` will quietly fall
back to the vulnerable versions.

Commit `package.json` AND `package-lock.json` together — Vercel installs from
the lockfile, so a stale lockfile reinstates the old versions and the deploy
is blocked again.

