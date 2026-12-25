# five-to-tech

five-to-tech is a static learning site for technical topics, with the same idea
explained at different reading depths: **Age 5** (`age-5`), **General**, and
**Technical**. Choose a level from the site-wide picker; the theme changes
without a reload and the choice is remembered on the same browser.
Topics can include small, optional browser-side activities to help readers
explore an idea. Starter articles are outlines, not researched claims.

Age 5 has three palette options—sea, landscape, and sky—chosen per article in
MDX. General uses a light interface with a frosted header and segmented level
picker. Technical uses a dark blueprint treatment with grid and hatch lines,
stencil-style titles, and monospace details. On wide screens, page navigation
appears at the left. Article text is wider than the initial scaffold while
remaining capped for comfortable line length.

## Quickstart in Codespaces

1. Open this repository in GitHub Codespaces.
2. Run `npm ci`.
3. Run `npm run dev` and open the forwarded local port.

Use `npm run check` to typecheck and validate Astro content, and `npm run build`
to generate the static site in `dist/`.

## Project structure

```text
src/
  content/
    topics/       MDX topic articles
  layouts/        Shared site layout
  pages/          Topic index and generated topic routes
  scripts/        Browser-side reading level and theme preferences
  styles/         Tailwind and global styles
  widgets/        Optional interactive activity components and registry
.github/
  workflows/      GitHub Pages deployment workflow
```

## Add a topic or reading level

1. Create `src/content/topics/<topic-slug>.mdx`.
2. Add frontmatter with a non-empty `title`, `summary`, and all three required
   `levels` keys: `age-5`, `general`, and `technical`. Set a level to `true` when
   it is available and `false` when it is not ready. Set `age5Theme` to `sea`,
   `landscape`, or `sky` to choose that article's Age 5 palette.
3. Add a `<section data-depth="age-5">`, `<section data-depth="general">`, and/or
   `<section data-depth="technical">` for available levels. Write normal MDX
   inside each section. The site-wide picker displays the matching section
   without a reload. If a level is unavailable, the article uses the closest
   available lower level and tells the reader when it has fallen back. If no
   lower level exists, it uses the next available higher level instead.
4. Put `TODO` markers where claims still need research. Add citations for
   factual claims and verify them before publishing.

The three level keys are the initial content contract. If a new depth is added,
update the collection schema, the depth labels and fallback order in
`src/scripts/site-preferences.ts`, and this documentation together. New Age 5
palettes must be added to the collection schema and the theme styles.

## Widgets

Widgets are optional: pages without a `widgets` entry load no widget component.
To add one, create an Astro component in `src/widgets/`, register its stable ID
and component in `src/widgets/registry.ts`, then list that ID in a topic's
`widgets` frontmatter array. Unknown IDs fail the build instead of silently
disappearing.

Keep widget browser code local to the component and lightweight. The `example`
widget demonstrates a small client-side interaction without adding a UI
framework. The `chess-move-check` widget checks rook, bishop, and knight move
shapes on an empty board; it is not a full chess legality checker. A future
SHA-256 nonce activity can follow this pattern and run entirely in the browser.

## Research and AI-assisted contributions

Contributors may use free-tier AI tools or coding agents to help draft,
research, and implement articles. Free tiers can have usage limits, changing
availability, and may produce inaccurate or unsupported statements. AI output
is a draft, not a source: a human contributor must fact-check every claim,
confirm citations against the original sources, and approve the article before
publication. Do not invent benchmarks, test results, or citations.

## Deployment

The GitHub Actions workflow typechecks and builds on pushes to `main` and can
also be run manually. It sets `SITE_BASE=/five-to-tech` for this repository's
GitHub Pages project site. For a local root deployment, the default base is `/`;
set `SITE_BASE` to override it for another deployment.

Before the first deployment, enable Pages in the repository's **Settings →
Pages** and set the publishing source to **GitHub Actions**. If
`actions/deploy-pages` fails with `Failed to create deployment (status: 404)`,
Pages has not been enabled for the repository yet. The workflow cannot
initialize this setting using its default `GITHUB_TOKEN`.

## Licensing

- Code is licensed under the MIT License in [LICENSE](./LICENSE).
- Articles, topic outlines, and other learning content are intended to use CC
  BY 4.0, as noted in [LICENSE-CONTENT](./LICENSE-CONTENT). That file is
  currently a placeholder: paste the complete CC BY 4.0 license text there
  before publication.
