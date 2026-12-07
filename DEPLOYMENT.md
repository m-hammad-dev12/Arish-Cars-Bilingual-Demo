# Deploying Arish Cars

This is a static React/Vite site. Use **Node.js 24**, install dependencies, and build:

```bash
npm ci
npm run build
```

Upload or publish the **contents of `dist/`**. Its `index.html`, assets, fonts and images must stay together. Do not deploy `src/` directly. No environment variables, backend or database are needed.

## Netlify

Import the repository into Netlify and use these settings:

| Setting | Value |
| --- | --- |
| Base directory | Project folder containing `package.json` |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node version | `24` |

For a manual deployment, build locally and upload the `dist` folder through Netlify's deployment interface. For repository deployments, commit the source and lockfile; subsequent selected-branch builds generate the published files.

See the official [Vite on Netlify guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/).

## Vercel

Import the repository, set its root to the project folder, and select the **Vite** framework preset. Check **Build Command: `npm run build`** and **Output Directory: `dist`**. Use Node 24 in the project settings, then deploy.

This project uses `HashRouter`, so its `#/cars/...` routes do not need a catch-all server rewrite. See [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite).

## GitHub Pages

1. Push the source and `package-lock.json` to your GitHub repository.
2. Keep the existing relative Vite base (`base: './'`) and relative public-asset paths, or set the base explicitly to `'/YOUR-REPOSITORY/'` for a project site. Use `'/'` for a user site or custom domain.
3. In the repository's **Settings → Pages**, choose **GitHub Actions** as the build source.
4. Add the workflow from the [official Vite GitHub Pages guide](https://vite.dev/guide/static-deploy#github-pages). Set Node to 24, installation to `npm ci`, build to `npm run build`, and the uploaded Pages artifact path to `./dist`.
5. Keep the workflow's `pages: write` and `id-token: write` permissions and `github-pages` environment. Set its push trigger to your actual default branch.
6. Commit the workflow, wait for it to finish, and open the URL reported by the deployment.

The homepage is at the repository's Pages URL; inventory is the same URL followed by `#/cars`. Hash routes are intentionally used to support static hosting. See also [GitHub's Pages workflow requirements](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Before sharing a deployment

Open the published homepage and a direct vehicle hash URL, refresh the page, then test English/Arabic switching, images, saved cars, mobile navigation and a prepared enquiry. Check the message recipient and contents in WhatsApp without sending a test enquiry to the business unnecessarily.

The sample listings, illustrative images and demo notices remain visible unless you deliberately replace and approve the content. Publishing the demo does not make those vehicles confirmed stock. Use the README's content-editing guidance before a live showroom launch.

## Common problems

| Symptom | Check |
| --- | --- |
| Build fails on the host | Use a compatible Node version and deploy from the folder containing `package.json`; keep the lockfile. |
| Blank page | Publish `dist`, not source; verify that the emitted JavaScript/CSS files are present. |
| Images fail under `/repository/` | Preserve the data file's base-aware asset paths and rebuild after changing `base`. |
| A deep link returns 404 | Use the app's `#/...` route URL rather than a server path such as `/cars`. |
| WhatsApp does not open | Use the visible prepared-message link; check browser pop-up settings and device WhatsApp support. |
