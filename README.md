# John Feng — Portfolio

React, TypeScript, and Tailwind CSS portfolio built with Vite.

## Development

```sh
npm ci
npm run dev
```

## Build and preview

```sh
npm run typecheck
npm run build
npm run preview
```

The production site is written to `dist/`. The GitHub Pages workflow builds and deploys that directory on pushes to `main`. Configure the repository's Pages source as **GitHub Actions**. The build output can also be deployed to another static host.

The site uses [Font Awesome Free](https://fontawesome.com/) and [Devicon](https://devicon.dev/) icons. Devicon 2.17.0 styles and its WOFF font are served locally; its MIT license is in `public/assets/licenses/devicon-MIT.txt`.
