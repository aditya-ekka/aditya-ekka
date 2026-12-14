# Profile

Read-only profile site for Aditya Ekka. Visitors can look through the record. They cannot edit it.

## What you change

All personal details live in [`src/content/profile.ts`](src/content/profile.ts). That file is the only place content is stored. Change it, rebuild, and redeploy. There is no password, no admin screen, and no editor in the browser.

A portrait is optional. Save it as `public/profile.jpg` (the path named in that file). Until the file is there, the header shows an initials monogram. GPA and SGPA are blank on purpose; an empty value shows as “To be added”. Hobbies start empty and show “Details will be added” until you add entries in the same file. A coding profile with no `href` shows “Not linked yet” — do not type a guessed URL.

## Scripts

```bash
npm install
npm run dev        # http://localhost:5173/Portfolio/
npm run typecheck
npm run build      # writes dist/
```

Routes use a hash (`/#/professional`) so a static host can open a section directly.

## GitHub Pages

The Vite `base` is `/Portfolio/`, for a project site at:

`https://<username>.github.io/Portfolio/`

Publish the `dist/` folder after `npm run build` (GitHub Actions or the Pages “static files” flow). Do not turn on a SPA fallback unless you also change the router; hash URLs do not need one.

If the site will live at the domain root (`https://<username>.github.io/`) instead, set `base` in `vite.config.ts` to `"/"`.
