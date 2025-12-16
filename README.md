# Turborepo & pnpm Practice Repository

A hands-on learning repo for mastering pnpm workspaces and Turborepo.

## Getting Started

```bash
# Install pnpm if you haven't already
npm install -g pnpm

# Install dependencies
pnpm install

# Run a build to see Turborepo in action
pnpm turbo build
```

## Structure

```
├── apps/
│   ├── web/          # Example web application
│   └── api/          # Example API server
├── packages/
│   ├── ui/           # Shared React components
│   ├── utils/        # Shared utility functions
│   └── tsconfig/     # Shared TypeScript configs
├── exercises/        # Hands-on exercises by session
│   ├── 01-mental-model/
│   └── 02-daily-commands/
├── LESSON-PLAN.md    # Complete 12-session curriculum
├── turbo.json        # Turborepo configuration
└── pnpm-workspace.yaml
```

## Curriculum

See [LESSON-PLAN.md](./LESSON-PLAN.md) for the complete 12-session curriculum covering:

- **Phase 1 (Sessions 1-4):** pnpm fundamentals
- **Phase 2 (Sessions 5-8):** Turborepo core concepts  
- **Phase 3 (Sessions 9-12):** Production patterns

Each session is designed for ~15 minutes.

## Quick Commands

```bash
# Build everything
pnpm turbo build

# Build specific package
pnpm turbo build --filter=@practice/web

# Run dev mode
pnpm turbo dev

# See dependency graph
pnpm turbo build --graph

# Dry run (preview what would execute)
pnpm turbo build --dry-run
```

## Automated Daily Lessons

This repo includes a **PROMPT.md** file that you can use with ChatGPT's scheduled tasks feature to receive automated daily lessons.

**Setup:**
1. Push this repo to GitHub
2. Open `PROMPT.md` and insert your repository URL
3. Copy the entire prompt into ChatGPT
4. Set up a schedule (e.g., Monday-Thursday)
5. The AI will check your progress and deliver the next lesson each day

See `PROMPT.md` for full instructions.

## Links

- [pnpm Documentation](https://pnpm.io/)
- [Turborepo Documentation](https://turbo.build/repo/docs)
