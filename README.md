# [PROJECT NAME]

> One-line description of what this project is and who it's for.

---

## Project Summary

<!-- Hand-written. Describe the product, its purpose, and current status. -->

[Fill in: what the app does, the problem it solves, where it's deployed.]

---

## Tool Responsibilities

This project is built with multiple AI tools. To avoid conflicts, each owns a
clear part of the codebase and works on its own branch.

### 🎨 Lovable — owns the frontend
- React UI components
- Tailwind styling and layout
- Client-side interactions and state
- **Branch:** `feature/lovable-*` → PR into `develop`

### 🤖 Claude Code — owns the backend & integrations
- API routes and server logic
- Supabase / database integration
- Third-party API connections
- Build scripts and automation
- **Branch:** `feature/claude-*` → PR into `develop`

### ⚙️ GitHub Actions — owns automation
- Linting and formatting on every PR
- Auto-updating this README on merge to `develop`
- Deploying to production on merge to `main`

### 👤 You — own the gates
- Reviewing and merging PRs
- Setting secret values
- DNS / hosting configuration

---

## Tech Stack

<!-- AUTO:STACK:START -->
_Run the project once to populate this section._
<!-- AUTO:STACK:END -->

---

## Project Structure

<!-- AUTO:STRUCTURE:START -->
_src/ is empty._
<!-- AUTO:STRUCTURE:END -->

---

## Environment Setup

1. Copy `.env.example` to `.env` and fill in values:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Run locally:
   ```bash
   npm run dev
   ```

Secrets for CI/CD live in **GitHub → Settings → Secrets → Actions**, never in
the repo. Required: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, plus
any project-specific keys (e.g. `SUPABASE_URL`, `SUPABASE_ANON_KEY`).

---

## Deploy

Deployment is automatic. Merge to `main` → GitHub Actions builds and deploys to
Vercel. No manual deploy steps.

---

## Branch Model

| Branch | Purpose |
| --- | --- |
| `main` | Production. Protected. Merges via PR only. |
| `develop` | Integration. Feature branches merge here first. |
| `feature/lovable-*` | Lovable's UI work. |
| `feature/claude-*` | Claude Code's backend work. |
| `hotfix/*` | Emergency fixes from `main`. |

---

<!-- AUTO:UPDATED:START -->
_Last auto-updated: pending first run._
<!-- AUTO:UPDATED:END -->
