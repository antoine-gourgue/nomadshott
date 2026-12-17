# nomadshott

Portfolio of nomadshott (photography, video, graphic design): a scroll-driven 3D film of the gear, then the work.

## Stack

- Next.js (App Router), TypeScript strict
- ESLint with `no-explicit-any`

## Scripts

```bash
npm run dev        # local dev server
npm run lint       # ESLint
npm run typecheck  # route types + tsc --noEmit
npm run build      # production build
```

## Workflow

One branch and one pull request per change, merged into `main` once CI is green. Branches are deleted on merge.
