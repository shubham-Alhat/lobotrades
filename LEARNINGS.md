# Understaning turbo repo and its cmd

## How the ordering works

Installing turbo alone does nothing. Ordering happens when you run tasks through turbo, and it uses two things.
First, the dependency declared in `apps/web/package.json`, which tells turbo that web needs ui:

```json
"@repo/ui": "workspace:*"
```

Second, the rule in `turbo.json`:

```json
"build": { "dependsOn": ["^build"] }
```

The `^` means "run build in the packages I depend on first". Packages that don't depend on each other run in parallel.

**In production**

Turbo works only at build time. It doesn't start your services in order or keep them running.

On a server or in CI, the flow is:

```bash
pnpm install --frozen-lockfile
pnpm turbo run build --filter=web   # web's dependencies first, then web
pnpm --filter web start             # run the built app
```

On Vercel, you set the root directory to `apps/web`. It detects Turborepo and handles the build, and it can reuse cached results so unchanged work isn't rebuilt.
---

we have a nextjs app in /apps folder and we have to start its dev server. so what should we run??

```bash
pnpm turbo run dev --filter=web
```
