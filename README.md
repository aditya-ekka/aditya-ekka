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

This repository deploys to:

`https://aditya-ekka.github.io/aditya-ekka/`

The workflow in `.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages whenever changes are pushed to `main`.

To enable it, open the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source, and save. Then push these files to `main`. The first workflow run will publish the site; later pushes redeploy automatically.

Routes use a hash (for example `/#/professional`), so direct links to sections work without a single-page-app fallback.
