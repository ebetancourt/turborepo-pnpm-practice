# Turborepo & pnpm Learning Plan

**Duration:** 10-12 sessions × 15 minutes each  
**Prerequisites:** Familiarity with npm or yarn basics  
**Goal:** Fluency in pnpm and Turborepo for real-world monorepo projects

---

## Phase 1: pnpm Foundations (Sessions 1-4)

### Session 1 — Mental Model Shift

**Concepts:**
- How pnpm's content-addressable store differs from npm/yarn's node_modules
- The symlink structure and why it matters for disk space and speed
- The global store (`~/.pnpm-store`) and how packages are linked

**Reading (5 min):**
- Review the structure of `node_modules/.pnpm` after installation
- Compare to a traditional npm `node_modules` flat structure

**Exercise (10 min):**
1. Install pnpm globally: `npm install -g pnpm`
2. Navigate to `exercises/01-mental-model/`
3. Run `pnpm install`
4. Explore the `node_modules` structure:
   ```bash
   ls -la node_modules
   ls -la node_modules/.pnpm
   ```
5. Note how packages are symlinked rather than duplicated

**Checkpoint:** Can you explain why pnpm uses less disk space than npm?

---

### Session 2 — Daily Commands

**Concepts:**
- `pnpm add`, `pnpm install`, `pnpm remove` 
- `pnpm why <package>` — trace why a dependency exists
- `pnpm list` — inspect dependency tree
- Key differences from npm (stricter by default, no phantom dependencies)

**Exercise (10 min):**
1. Navigate to `exercises/02-daily-commands/`
2. This is a small Express project currently using npm
3. Migrate it to pnpm:
   ```bash
   rm -rf node_modules package-lock.json
   pnpm install
   ```
4. Add a new dependency: `pnpm add dayjs`
5. Check why express is installed: `pnpm why express`
6. Try importing a package you didn't install (phantom dependency test)

**Checkpoint:** What happens when you try to import a sub-dependency directly?

---

### Session 3 — Workspaces Setup

**Concepts:**
- `pnpm-workspace.yaml` configuration
- Workspace protocol: `"dependency": "workspace:*"`
- Running commands across workspaces with `--filter`

**Exercise (10 min):**
1. Return to the root of this repo
2. Examine `pnpm-workspace.yaml`
3. Look at how `apps/web` depends on `packages/utils`:
   ```json
   "@practice/utils": "workspace:*"
   ```
4. Run `pnpm install` from root
5. Make a change in `packages/utils/src/index.ts`
6. Verify `apps/web` sees the change immediately (symlink magic)

**Checkpoint:** Can you add a new shared package and wire it up?

---

### Session 4 — Advanced pnpm

**Concepts:**
- `.npmrc` settings: `hoist-pattern`, `strict-peer-dependencies`, `shamefully-hoist`
- `pnpm patch <package>` for quick fixes to dependencies
- Filtering: `pnpm --filter <package> <command>`

**Exercise (10 min):**
1. Review the `.npmrc` file in this repo
2. Try running a command in just one workspace:
   ```bash
   pnpm --filter @practice/web dev
   pnpm --filter "@practice/*" build
   ```
3. Experiment with `pnpm patch`:
   ```bash
   pnpm patch dayjs
   # Make a small change, then:
   pnpm patch-commit <path-to-patch-folder>
   ```

**Checkpoint:** When would you use `shamefully-hoist=true`?

---

## Phase 2: Turborepo Core (Sessions 5-8)

### Session 5 — Turbo Basics

**Concepts:**
- Turborepo is a task runner, not a package manager
- `turbo.json` defines your task pipeline
- Tasks run in parallel by default, respecting dependencies

**Exercise (10 min):**
1. Examine `turbo.json` in the repo root
2. Run your first turbo command:
   ```bash
   pnpm turbo build
   ```
3. Watch the output — note parallel execution
4. Run it again — note the cache hit
5. Modify a file in `packages/utils`, run again — note partial rebuild

**Checkpoint:** What's the difference between Turborepo and pnpm workspaces?

---

### Session 6 — The Dependency Graph

**Concepts:**
- `dependsOn` defines task relationships
- `^build` means "run build in dependencies first"
- Topological ordering ensures correct build order

**Exercise (10 min):**
1. Examine the `turbo.json` pipeline configuration
2. Visualize the task graph:
   ```bash
   pnpm turbo build --graph
   ```
3. Add a `lint` task to `turbo.json`:
   ```json
   "lint": {
     "dependsOn": ["^lint"]
   }
   ```
4. Create lint scripts in each package.json
5. Run `pnpm turbo lint` and observe the order

**Checkpoint:** Why does `build` depend on `^build` but `dev` doesn't?

---

### Session 7 — Caching

**Concepts:**
- Content hashing: Turbo hashes inputs to determine cache validity
- `inputs`: What files affect the task (defaults to all files)
- `outputs`: What files/folders the task produces
- Local cache lives in `.turbo` and `node_modules/.cache/turbo`

**Exercise (10 min):**
1. Run `pnpm turbo build` twice, note "FULL TURBO" on second run
2. Inspect `.turbo` folder in each package
3. Modify `turbo.json` to add explicit inputs/outputs:
   ```json
   "build": {
     "dependsOn": ["^build"],
     "inputs": ["src/**", "package.json", "tsconfig.json"],
     "outputs": ["dist/**"]
   }
   ```
4. Change a test file — does it bust the build cache?
5. Change a src file — does it bust the cache now?

**Checkpoint:** How would you cache test results?

---

### Session 8 — Filtering and Scoping

**Concepts:**
- `--filter=<package>` runs tasks for specific packages
- `--filter=...<package>` includes dependencies
- `--filter=<package>...` includes dependents
- `--filter='[origin/main]'` for changed packages

**Exercise (10 min):**
1. Practice filter commands:
   ```bash
   pnpm turbo build --filter=@practice/web
   pnpm turbo build --filter=@practice/utils...
   pnpm turbo build --filter=...@practice/web
   ```
2. Try glob patterns:
   ```bash
   pnpm turbo build --filter='./apps/*'
   pnpm turbo build --filter='./packages/*'
   ```
3. Combine filters:
   ```bash
   pnpm turbo build --filter=@practice/web --filter=@practice/api
   ```

**Checkpoint:** How would you build only packages that changed since main?

---

## Phase 3: Production Patterns (Sessions 9-12)

### Session 9 — Remote Caching

**Concepts:**
- Local cache is per-machine; remote cache is shared
- Vercel provides free remote caching for Turborepo
- Self-hosted alternatives exist (ducktape, turborepo-remote-cache)

**Exercise (10 min):**
1. Link to Vercel (optional, or use local simulation):
   ```bash
   pnpm turbo login
   pnpm turbo link
   ```
2. Run a build, then clear local cache:
   ```bash
   pnpm turbo build
   rm -rf node_modules/.cache/turbo
   pnpm turbo build  # Should fetch from remote
   ```
3. Review `.turbo/config.json` for team settings

**Checkpoint:** What are the security implications of remote caching?

---

### Session 10 — Real-World Monorepo Structure

**Concepts:**
- `apps/` for deployable applications
- `packages/` for shared libraries
- Internal packages: `@org/package-name` naming convention
- Shared configs as packages (tsconfig, eslint-config)

**Exercise (10 min):**
1. Review the structure of this practice repo
2. Add a new shared package:
   ```bash
   mkdir -p packages/eslint-config
   cd packages/eslint-config
   pnpm init
   ```
3. Configure it as `@practice/eslint-config`
4. Have other packages extend it
5. Ensure `turbo.json` handles the new package correctly

**Checkpoint:** How do you decide what belongs in `apps/` vs `packages/`?

---

### Session 11 — CI/CD Integration

**Concepts:**
- `turbo prune --scope=<package>` creates minimal deployable bundle
- CI caching: Cache `node_modules/.cache/turbo` between runs
- Only rebuild what changed

**Exercise (10 min):**
1. Review `.github/workflows/ci.yml` in this repo
2. Try pruning for deployment:
   ```bash
   pnpm turbo prune --scope=@practice/web
   ls out/  # Minimal monorepo with only needed packages
   ```
3. Modify the CI workflow to:
   - Cache turbo output
   - Use `--filter='[HEAD^1]'` for changed packages
   - Run pruned deploy

**Checkpoint:** Why prune instead of deploying the whole monorepo?

---

### Session 12 — Troubleshooting and Optimization

**Concepts:**
- `--dry-run` shows what would run without running
- `--graph` visualizes dependencies
- Common issues: cache poisoning, missing outputs, circular deps
- `turbo.json` `extends` for package-specific config

**Exercise (10 min):**
1. Debug a build:
   ```bash
   pnpm turbo build --dry-run
   pnpm turbo build --graph
   ```
2. Intentionally break caching (wrong outputs config) and fix it
3. Add package-specific turbo config in `apps/web/turbo.json`:
   ```json
   {
     "extends": ["//"],
     "pipeline": {
       "build": {
         "outputs": [".next/**", "!.next/cache/**"]
       }
     }
   }
   ```
4. Verify with `--dry-run` that config is applied

**Checkpoint:** How do you debug "cache should have hit but didn't"?

---

## Quick Reference

### pnpm Commands
```bash
pnpm install                    # Install all dependencies
pnpm add <pkg>                  # Add dependency
pnpm add -D <pkg>               # Add dev dependency
pnpm add -w <pkg>               # Add to root workspace
pnpm --filter <pkg> <cmd>       # Run command in specific package
pnpm why <pkg>                  # Why is this installed?
pnpm list                       # Show dependency tree
pnpm patch <pkg>                # Create patch for package
```

### Turborepo Commands
```bash
pnpm turbo <task>               # Run task across all packages
pnpm turbo <task> --filter=X    # Run for specific package(s)
pnpm turbo <task> --dry-run     # Preview what would run
pnpm turbo <task> --graph       # Visualize as graph
pnpm turbo prune --scope=X      # Create minimal monorepo
pnpm turbo login                # Auth with Vercel
pnpm turbo link                 # Link to remote cache
```

### Filter Patterns
```bash
--filter=@scope/name            # Exact package
--filter='./apps/*'             # Glob pattern
--filter=...@scope/name         # Package + its dependencies
--filter=@scope/name...         # Package + its dependents
--filter='[origin/main]'        # Changed since main
```

---

## Resources

- [pnpm Documentation](https://pnpm.io/)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Turborepo Examples](https://github.com/vercel/turbo/tree/main/examples)
- [pnpm vs npm vs yarn](https://pnpm.io/benchmarks)
