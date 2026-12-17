<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep MangaDex fetches in the shared bounded-request helper, with an AllOrigins request and a server-side fallback, so a stalled proxy cannot block reader navigation indefinitely.
- Validate at-home page data before returning image URLs; optional chapter metadata must not prevent readable pages from opening.
- Use MangaDex manga IDs for catalog links and detail pages so selecting a title opens its matching chapter list without a secondary title lookup.
