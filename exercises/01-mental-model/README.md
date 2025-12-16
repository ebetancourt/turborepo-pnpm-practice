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

- [ ] Top-level `node_modules` contains symlinks, not actual files
- [ ] All real packages live in `node_modules/.pnpm`
- [ ] Packages are linked from a global store (content-addressable)
- [ ] Same package version = same store entry (disk space savings!)

## Questions to Answer

1. Why does pnpm use less disk space?
2. What happens if two projects use the same lodash version?
3. What is a "phantom dependency" and why does pnpm prevent them?
