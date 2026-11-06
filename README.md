# solutioncat-web

Website for Solution Cat Ltd. Built with Astro + Tailwind + GSAP. Static output.

```bash
npm install
cp .env.example .env   # fill in keys
npm run dev            # http://localhost:4321
npm run build          # outputs dist/
npm run preview
```

Docs for contributors (and Claude Code sessions) live in `CLAUDE.md` and `docs/`.

Editing content without touching components:
- Contact info, socials, stats, nav → `src/data/site.ts`
- Apps → `src/content/products/*.md`
- Jobs → `src/content/jobs/*.md`
- Blog → `src/content/blog/*.md`
- Team → `src/content/team/*.md`

Push to `main` → Vercel rebuilds automatically.
