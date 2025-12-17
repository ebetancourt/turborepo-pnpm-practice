# Exercise 01: Mental Model Shift

## Goal
Understand how pnpm's storage differs from npm/yarn.

## Steps

1. **Install dependencies**
   ```bash
   cd exercises/01-mental-model
   pnpm install
   ```

2. **Explore the node_modules structure**
   ```bash
   # See the top-level symlinks
   ls -la node_modules

   # See the actual packages in .pnpm
   ls -la node_modules/.pnpm

   # Notice the structure: package@version/node_modules/package
   ls -la node_modules/.pnpm/lodash@4.17.21/node_modules
   ```

3. **Check the global store**
   ```bash
   # See where pnpm stores packages globally
   pnpm store path

   # See what's in the store
   ls "$(pnpm store path)"
   ```

4. **Compare with npm (optional)**
   ```bash
   # Create a temp folder and install with npm
   mkdir /tmp/npm-test && cd /tmp/npm-test
   npm init -y
   npm install lodash dayjs

   # Notice: packages are copied, not symlinked
   ls -la node_modules
   ```

## Key Observations

- [x] Top-level `node_modules` contains symlinks, not actual files
- [x] All real packages live in `node_modules/.pnpm`
- [x] Packages are linked from a global store (content-addressable)
- [x] Same package version = same store entry (disk space savings!)

## Questions to Answer

1. Why does pnpm use less disk space? - It only installs a given dependency once, it is then symlinked to that one location. Additionally, by using content-addressable storage, files are stored as the hash of the file contents, so if a dependency updates and only one file has changed, all of the files remain the same and are symlinked, and only the different file is downloaded.
2. What happens if two projects use the same lodash version? - they will be symlinked from the global content store
3. What is a "phantom dependency" and why does pnpm prevent them? - a phantom dependency is a package used in a project that is not specifically declared in the package.json - usually a dependency of a dependency. Because node and yarn "hoist" all dependencies to the top level, another package or the main project can make use of this dependency without specifically declaring it, causing unpredictable behavior (since by not declaring the dependency, you can't control the version number, or even, technically, its presence) PNPM prevents this by only including the project's direct dependencies in the node_modules as a symlink. Each package can then only access packages specifically declared in its package.json.
