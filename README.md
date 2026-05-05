# Brief Happens! v8.1 MVP — Smart Bo(t)bs Restored

This is the MVP consolidation build. It keeps the cleaner v8 black/yellow UI and restores the earlier deeper Bo(t)b logic from v7.1 and v6.2.

## What is restored

- Context-aware Bo(t)bs: suggestions use previous fields such as project name, core question, context, need and decision.
- Trained Bo(t)b knowledge packs: AdminBob, BuilderBob, EvidenceBob, ChallengeBob, InsightBob and ScoutBob have doctrine/analysis patterns, behavior models and clear roles.
- Permissions: Conservative, Balanced, Autonomous draft.
- Field-level coaching: empty or active fields receive Bo(t)b guidance based on context.
- Bo(t)b suggestion apply workflow: suggestions can create model objects, build collection plans, draft assessments and add connector drafts.
- Evidence-to-model linking: incoming information is automatically linked to model objects and collection plan items using title/keyword matching. Evidence links are stored.
- Stronger collection plan logic: collection requirements are built from SIR, NAI and Indicator objects and tracked against incoming evidence.
- Multi-project workspaces: a workspace can now contain multiple projects/cases.
- Configurable dashboard: dashboard cards can be hidden, resized and saved locally.
- Team management: add/remove human members and Bo(t)bs, max 4 slots total.

## Pages

- Dashboard: overview of projects, assessments, gaps, feed, team and Bo(t)b activity.
- Workspaces: the actual work cycle: scope, model, collection plan, incoming information, assessment/warning.
- Models: reusable structures built over time.
- Assessments: all project outcomes.
- Team: team/Bob logic, permissions, descriptions and avatars.
- My extras: LLM adapter, connectors/crawlers/API drafts and audit.
- Settings: user profile, language and local data.

## Run locally

```bash
npm install
npm run check
npm run serve
```

Open `http://localhost:3000`.

## Production note

The current MVP is local-first and stores state in browser localStorage. For production, move storage to Supabase/Postgres, add row-level security, use server-side LLM proxying, and persist dashboard/user/team/project state per authenticated user.
