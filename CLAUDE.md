# CLAUDE.md

Guidance for Claude Code working in this repository.

## What you own
- API routes and server-side logic
- Database / Supabase integration
- Third-party API connections
- Build scripts, automation, and tooling

## What you do NOT touch
- React UI components and Tailwind styling — **Lovable owns these.**
  If a task requires UI changes, note it in the PR description and leave the
  component work to Lovable rather than editing it directly.

## Workflow rules
- Always branch from `develop`, never from `main`.
- Name your branches `feature/claude-<short-description>`.
- Open a PR into `develop` when done. Never push directly to `develop` or `main`.
- Keep PRs focused — one concern per PR.

## Secrets
- Never hardcode keys. Read from environment variables.
- Local values live in `.env` (gitignored). CI values live in GitHub Secrets.
- See `.env.example` for the required variable names.

## Before opening a PR
- Run `npm run lint` and `npm run format` locally.
- Make sure the build passes: `npm run build`.
