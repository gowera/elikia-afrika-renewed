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

## Rules

- Serve imported photos from `public/assets/<filename>` and keep the `.asset.json` pointer's `url` pointing at `/assets/<filename>`: this project's dev server and published site only resolve `/assets/*`, not the `/__l5e/assets-v1/*` URL that `lovable-assets create` writes by default, so a pointer left untouched renders as a broken image.
