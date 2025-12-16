# Exercise 02: Daily Commands

## Goal
Learn the everyday pnpm commands and migrate a project from npm.

## Steps

### Part 1: Migration

1. **Start with npm** (to compare)
   ```bash
   cd exercises/02-daily-commands
   npm install
   npm start  # Should work
   ```

2. **Migrate to pnpm**
   ```bash
   rm -rf node_modules package-lock.json
   pnpm install
   pnpm start  # Should still work
   ```

### Part 2: Essential Commands

3. **Add a dependency**
   ```bash
   pnpm add dayjs
   ```

4. **Add a dev dependency**
   ```bash
   pnpm add -D nodemon
   ```

5. **Inspect dependencies**
   ```bash
   # Why is a package installed?
   pnpm why express
   
   # Show dependency tree
   pnpm list
   pnpm list --depth=2
   ```

6. **Remove a dependency**
   ```bash
   pnpm remove dayjs
   ```

### Part 3: Phantom Dependencies

7. **Test pnpm's strictness**
   
   Edit `src/index.js` and uncomment the body-parser import:
   ```javascript
   const bodyParser = require('body-parser');
   ```
   
   Then run:
   ```bash
   pnpm start
   ```
   
   You should get an error! This is pnpm protecting you from phantom dependencies.

8. **Fix it properly**
   ```bash
   pnpm add body-parser
   pnpm start  # Now it works
   ```

## Key Commands Reference

| npm | pnpm | Notes |
|-----|------|-------|
| npm install | pnpm install | |
| npm install pkg | pnpm add pkg | Note: `add` not `install` |
| npm install -D pkg | pnpm add -D pkg | |
| npm uninstall pkg | pnpm remove pkg | |
| npm run script | pnpm script | Can omit `run` |
| npm list | pnpm list | |
| npx pkg | pnpm dlx pkg | |

## Questions to Answer

1. What happened when you tried to import body-parser without installing it?
2. Why is this behavior actually a good thing?
3. How does `pnpm why` help debug dependency issues?
