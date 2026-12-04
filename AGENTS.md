<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project rules

- Company facts, product/service lists and nav live only in `src/lib/site.ts`; pages read from it. Why: one place to correct details.
- Unknown specs, prices and availability use the `ON_REQUEST` placeholder, never invented values. Why: the owner forbids made-up facts.
- Enquiry validation and the WhatsApp message are pure functions in `src/lib/enquiry.ts` with tests beside them. Why: the hand-off is the only "backend".
- The site is frontend-only; forms hand off to WhatsApp via `wa.me`. Why: no server needed for version one.
- Shared page pieces live in `src/components/site/`; colours and motion come from tokens in `src/styles.css`. Why: visual consistency.
- Browser preferences use one shared provider and a source-copy translation dictionary; persist language and theme only after hydration. Why: every page stays consistent without SSR mismatches.
- Image paths and responsive variants live in one registry and render through `SiteImage`, with all files stored under `public/assets` and original/industrial-photo fallbacks. Why: local images work after cloning and can be replaced without changing page layouts.
- Decorative image parallax uses one frame-scheduled shared wrapper and stops on touch devices or reduced-motion settings. Why: scroll effects stay lightweight and accessible.
- Clip horizontal animation overflow at the homepage boundary, not on the document. Why: directional entrances must not widen mobile layouts or disrupt sticky navigation.
- Hero scenes use local responsive image sets, prioritize the owner's selected background first, and derive the manual crossfade count from the registry. Why: uploaded backgrounds load first without breaking existing scene controls.
- Shared page introductions and scroll reveals use CSS motion with reduced-motion overrides. Why: entrances remain consistent across pages without adding animation dependencies.
- Gallery records stay in the shared site data with an explicit illustrative flag and a shared lightbox. Why: machine illustrations must not imply verified project history.
- Navbar direction is computed by a tested pure function and applied through frame-scheduled scrolling. Why: the requested direction remains consistent without scroll jitter.
