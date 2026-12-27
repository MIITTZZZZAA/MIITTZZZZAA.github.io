# Vlad-Mihai Nicolae — Portfolio

One-page React + TypeScript site built with Vite. Fonts and illustrations are local.

## Run locally

Use Node.js 24. Run `npm ci`, then `npm run dev`. For a production check run `npm run build` and `npm run preview`.

## Add a project

Edit `src/projects.ts`. Use `hosted` for live sites or `projects` for repositories. The URL must be unique. Place screenshots in `public/projects/` and list each filename with its alternative text. The first image also appears in the project selector.

    {
      name: "Project name",
      description: "What it does.",
      tags: ["React"],
      url: "https://example.com/",
      category: "Live",
      images: [["project.png", "Description of the screen"]],
    },

Repository categories are Web, Games and Systems. The list is local and does not call GitHub at runtime. The two live previews were captured from the sites. Travel Planner was captured from a local run. Other images come from the linked repositories and their READMEs.

## GitHub Pages

Create a repository with main as its default branch. For the root profile site use MIITTZZZZAA.github.io. For a project site any repository name works. Select Settings → Pages → Build and deployment → Source → GitHub Actions. Push this folder including .github/workflows/pages.yml to main. You can also start Deploy portfolio manually under Actions. Only dist is deployed.

The contact email in src/main.tsx is public when deployed. Keep CVs and personal files out of the repo. The dist folder contains a ready-to-serve build and can be regenerated.
