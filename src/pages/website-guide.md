---
layout: ../layouts/Article.astro
title: Maintaining this website
description: How to edit and publish the Astro website.
---

# Maintaining this website

This site is built with Astro. Most teaching and research pages are Markdown files in `src/pages/`, while images and other downloads live in `public/`.

## Make a change

1. Open the project in an editor and find the page you want to update in `src/pages/`.
2. Edit the text and links in its `index.md` file. A link looks like `[Data Science](/classes/datascience/datascience/)`.
3. Run `npm run dev` in the project directory and open the local address it prints.
4. Review the change, then commit and push it to GitHub. Netlify builds the connected branch.

For installation, full JupyterLite builds, adding media, and publishing instructions, see the project's README in the repository. To try the notebooks, visit the [notebook guide](/notebooks/).
