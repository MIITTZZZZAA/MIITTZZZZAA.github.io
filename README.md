# Vlad-Mihai Nicolae — Portfolio

One-page React + TypeScript site built with Vite. Fonts and illustrations are local.

## Run locally

Use Node.js 24. Run `npm ci`, then `npm run dev`. For a production check run `npm run build` and `npm run preview`.

## Add a project

Add an object to the projects array in `src/projects.ts`. Put the projects you want visitors to see first at the top. Each URL must be unique. For example,

    {
      name: 'New project',
      description: 'What it does and why I built it.',
      tags: ['React', 'TypeScript'],
      url: 'https://example.com/',
      live: true
    },

Use live: true for Live projects. Omit live for GitHub projects. Both sections paginate independently. A default illustration is generated when art is omitted. Add new artwork in src/Artwork.tsx. The grid adapts between one and three columns. Pagination is automatic every six entries. The list is curated locally and does not query GitHub.

## GitHub Pages

Create a repository with main as its default branch. For the root profile site use MIITTZZZZAA.github.io. For a project site any repository name works. Select Settings → Pages → Build and deployment → Source → GitHub Actions. Push this folder including .github/workflows/pages.yml to main. You can also start Deploy portfolio manually under Actions. Only dist is deployed.

The contact email in src/main.tsx is public when deployed. Keep CVs and personal files out of the repo. The dist folder contains a ready-to-serve build and can be regenerated.
