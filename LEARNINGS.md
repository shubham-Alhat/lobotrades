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

---

# Creating packages in turbo repo

```bash
cd .\packages\      # go to packages
mkdir utils         # create a package folder you want
cd .\utils\         # go to your package path
pnpm init -y        # this creates a package.json
```

Now, in package.json, `exports` object is very important.

```json
{
  "name": "@repo/nameofpackage",
  "version": "0.0.1",
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "exports": {
    ".": {
      "import": "./src/index.ts",
      "require": "./src/index.ts",
      "default": "./src/index.ts"
    }
  }
}
```

`exports` says which file to open when someone imports your package.
Meaning of each key:

`"."` is the package root, @myapp/utils.
`"import"` is used for import ... from.
`"require"` is used for require(...).
`"default"` is the fallback.

`"main": "./src/index.ts"` is the old way to set the package's entry file. If exports exists, modern Node.js and bundlers ignore main.
`"types": "./src/index.ts"` is where TypeScript finds types for autocomplete and error checking. It's never used at runtime.

we add this package name to apps or services where we want to use.

```json
{
    .
    .
    .
    "dependencies":{
        "@repo/nameofpackage":"workspace*"
    }
}
```

this tell turbo and pnpm to install this package before running this app/service.
then we install

```bash
pnpm install   # run this in root dir of turbo repo
```

this installs pacakege in app/service node_module and now it can work
