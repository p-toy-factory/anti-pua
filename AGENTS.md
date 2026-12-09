# Anti-PUA Skill

Educational documentation site + AI agent skill definitions that replace PUA (Pick-Up Artist-style manipulation) communication patterns with healthy alternatives based on NVC (Nonviolent Communication) and Self-Determination Theory.

- **Live site**: https://anti-pua.vercel.app/
- **Status**: Alpha (most content is AI-generated; community contributions welcome)
- **Content language**: Chinese (中文)
- **License**: MIT

## Setup

```sh
pnpm install        # Install dependencies
pnpm run dev        # Start Astro dev server at http://localhost:4321/
pnpm run build      # Production build (output: dist/)
pnpm run preview    # Preview production build locally
pnpm run typecheck  # Run Astro & TypeScript checks
```

## Tech Stack

| Layer              | Technology                                                                 |
| ------------------ | -------------------------------------------------------------------------- |
| Framework          | Astro v7 + Starlight (`@astrojs/starlight`, `docsLoader`, `<ClientRouter />`) |
| Theme              | `starlight-theme-md3` (Cobalt seed `#1d4ed8` + custom Cobalt/Ink tokens)    |
| Language           | TypeScript + Astro                                                         |
| UI & Icons         | `@ui-sdk/web`, `@ui-sdk/core`, `@lucide/astro`, Starlight Pagefind         |
| Styling            | Tailwind CSS v4 (`@tailwindcss/vite` + `@astrojs/starlight-tailwind`)      |
| Linter / Formatter | Biome (`@biomejs/biome` with `.astro` HTML parser)                         |
| Package manager    | pnpm                                                                       |
| Deployment         | Vercel (automatic from `main` branch)                                      |

## Directory Structure

```
anti-pua/
├── public/                  # Static assets served at site root (favicon.svg, apple-touch-icon.png, robots.txt)
├── skills/                  # Skill definition files (vercel-labs/skills format)
│   ├── anti-pua/            # Core skill: PUA detection + immediate 1-line opener + references/
│   ├── self-correct/        # Failure-loop detection + 5-step / 7-item debugging verification
│   ├── rethink/             # Collaborative reflection (/rethink command, user-invoked) + references/
│   └── nvc/                 # NVC translation & methodology extraction (/nvc, user-invoked) + references/
├── src/                     # Astro + Starlight application source
│   ├── content/docs/        # Markdown doc sources (Chinese content, Starlight docsLoader)
│   │   ├── guide/           # User-facing guides
│   │   ├── skills/          # Skill introduction pages (4 skills)
│   │   └── theory/          # Theory, evidence, patterns, and NVC docs
│   ├── components/          # Astro UI SDK Web Component islands (`@ui-sdk/web`: SignalWorkbench, SkillsShowcase, PatternExplorer, FaqAccordion, CopyCommandButton, SiteToaster) & Starlight overrides (`starlight/Head.astro`, `Search.astro`, `PageTitle.astro`, `Footer.astro`)
│   ├── config/              # Site metadata & copy links (`site.ts`)
│   ├── data/                # Landing page SSoT structured copy & scenarios (`home.ts`)
│   ├── lib/                 # `@ui-sdk/web` clipboard toast helper (`clipboard.ts`), View Transition tabs binder (`tabs-vt.ts`), & Satori/Resvg build-time OG generator (`og-image.ts`)
│   ├── pages/               # Landing page (`index.astro`) & build-time OG PNG endpoints (`og-image.png.ts`, `og/[...slug].png.ts`)
│   ├── styles/              # Tailwind CSS v4 + `@astrojs/starlight-tailwind` + MD3 Cobalt tokens & View Transitions (`global.css`)
│   └── content.config.ts    # Starlight Content Collection config (`docsLoader` + `docsSchema`)
├── astro.config.mjs         # Astro + Starlight + starlight-theme-md3 + Tailwind Vite + prefetch
├── biome.json               # Biome linter/formatter configuration
├── tsconfig.json            # TypeScript configuration extending astro/tsconfigs/strict
└── vercel.json              # Vercel Astro framework, buildCommand, and outputDirectory config
```

## Code Style

- **Quotes**: Single quotes (enforced by Biome)
- **Indentation**: Spaces (enforced by Biome)
- **Imports**: Auto-organized by Biome
- **Bindings**: Prefer `const` over `let`; no `var`
- **Components**: `.astro` components + `@ui-sdk/web` custom elements; Tailwind utility classes
- **File naming**: kebab-case for docs/config/lib, PascalCase for `.astro` components
- **Markdown**: Site content in Chinese; SKILL.md files follow the [vercel-labs/skills](https://github.com/vercel-labs/skills) format

## Git

- Use [Conventional Commits](https://www.conventionalcommits.org/) for all commit messages (e.g., `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, `ci:`)

## Tools

### Biome & Astro Check

- Run `pnpm run check` to verify lint and formatting without modifying files
- Run `pnpm run fix` to lint and auto-fix your code
- Run `pnpm run format` to format your code
- Run `pnpm run typecheck` to run `astro check`

### Chrome DevTools MCP

- If Chrome DevTools MCP is available in the current environment, use it to open http://localhost:4321/ to self-verify newly developed content
- If the opened page has no content, ask the user whether the dev server is running before proceeding

## Content Sync Rules

- Every time `skills/` or `src/content/docs/theory/` content is updated, check whether `src/data/home.ts`, `src/config/site.ts`, and `src/pages/index.astro` need corresponding updates
- The landing page is the user's first impression -- key changes in skills and theory docs must be reflected there

## Team

> This section uses Claude Code-specific features (Agent tool, team spawning). Other AI coding agents can ignore it.

Team name: `anti-pua`

| Agent file                             | Role                      |
| -------------------------------------- | ------------------------- |
| `.claude/agents/pm-orchestrator.md`    | PM / Project Orchestrator |
| `.claude/agents/psychology-advisor.md` | Psychology Advisor        |
| `.claude/agents/core-engineer.md`      | Core Engineer             |
| `.claude/agents/content-designer.md`   | Content Designer          |
| `.claude/agents/qa-tester.md`          | QA Tester                 |
| `.claude/agents/research-analyst.md`   | Research Analyst          |
| `.claude/agents/frontend-engineer.md`  | Frontend Engineer         |
| `.claude/agents/community-lead.md`     | Community Lead            |

- Spawn teammates on demand via `Agent` tool with `team_name: "anti-pua"`

## Maintenance

When code changes cause descriptions in this file (commands, directory structure,
conventions, etc.) to become inaccurate, update AGENTS.md to stay consistent.
