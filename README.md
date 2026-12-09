# Shubham Bhahada — Portfolio

React portfolio source lives in `app/`. GitHub Pages serves the built site from the repository root, so the production files at the root are generated from `app/` and committed with each release.

## Local development

```sh
cd app
npm ci
npm run dev
```

## Build and publish

```sh
cd app
npm ci
npm run build
cp -R dist/. ..
```

Pushing the updated root build to `main` publishes it at <https://devbhahadaji.github.io/>. The GitHub Actions workflow also builds `app/` and uploads `app/dist` for GitHub Pages deployments.
