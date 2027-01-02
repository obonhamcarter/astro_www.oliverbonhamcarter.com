# Oliver Bonham-Carter's website

An Astro website for teaching, research, outreach, and creative computing. The site is built as static files; `/live/` is a browser-based JupyterLite workspace with Python, R, and JavaScript.

[![logo](public/images/regalia.png)

## What you need

- Node.js **22.23.4 or newer** and npm (Node 24 or newer is also suitable).
- Python 3.11–3.13 and its `venv` and `pip` modules.
- Git, if publishing to GitHub.
- Internet access for installation and the first launch of the notebook kernels. Some Python and R packages also download files when used.

Open a terminal in this project folder. On macOS or Linux:

```sh
npm ci
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
npm run build
npm run preview
```

Open the address printed by `preview`, normally <http://localhost:4321/>. Visit `/live/` to try the notebooks. The preview server supplies the cross-origin isolation headers required by R. Stop it with **Ctrl+C**; run `deactivate` when finished with the Python environment.

On Windows PowerShell, replace the virtual environment commands with:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

If PowerShell prevents activation, follow the Python documentation for enabling local script execution, or use the environment's Python directly and ensure its `Scripts` folder is on `PATH`.

For quick website-only editing, run `npm run dev`. It automatically refreshes changes, but does **not** build or serve JupyterLite. Use the complete build and preview above to test notebooks. Run `npm run check` for Astro diagnostics and `npm test` for course-link regression tests.

## Where things live

| Location | Purpose |
| --- | --- |
| `src/pages/index.astro` | Homepage text and layout |
| `src/pages/` | New Astro or Markdown pages |
| `src/layouts/` | Shared page layouts and navigation frame |
| `src/data/navigation.js` | Main menu links |
| `src/styles/global.css` | Colours, typography, and responsive styles |
| `src/pages/**/index.md` | Editable course, research, and resource pages, organized by URL |
| `public/` | Images, audio, PDFs, and other files copied unchanged to the website |
| `notebooks/` | Notebooks and data shown in JupyterLite |
| `netlify.toml` | Netlify build settings and headers |
| `dist/` | Generated output; do not edit or commit this folder |
| `review-archive/` | Local-only previous page snapshots and generated feeds, kept for review and not published or committed by default |

Teaching and research pages use Markdown and retain their existing URLs. Some describe older courses: check dates, links, media permissions, and relevance before using them. Former website-building tutorial URLs redirect to the new [website guide](./src/pages/website-guide.md). The review archive is not used by the build; do not restore its old generated files to `public/`.

The archive also contains unlinked old schedules, a test page, and unused styles and scripts for you to review. It is ignored by Git, so keep a separate backup if you want to preserve it. Other media remain in `public/`: absence of a link on the current site does not prove that a shared or bookmarked file is unused.

## Edit an existing page

1. Find the page under `src/pages/`. For example, `/classes/` is `src/pages/classes/index.md` and the Data Science course is `src/pages/classes/datascience/datascience/index.md`.
2. Edit the Markdown text and links. Change the `title` in the frontmatter at the top to update the browser-tab title.
3. Save, run the site locally, and follow the link to check it. Commit the changed files as described below.

## Add a new page or teaching material

1. Create a file such as `src/pages/reading-list.md`.
2. Add the following (keep the `---` lines):

   ```md
   ---
   layout: ../layouts/Article.astro
   title: Reading list
   description: Readings for students interested in computing.
   ---

   # Reading list

   Welcome! Here are a few useful starting points.

   - [Course notes](/files/course-notes.pdf)
   - [An external resource](https://example.com/)
   ```

3. Save it and visit `/reading-list/` locally. For a nested file, adjust the relative `layout` path (for example, `../../layouts/Article.astro`).
4. Add a link from an existing page or, for a top-level item, add an entry to `src/data/navigation.js`. The first six entries appear directly in the desktop menu; remaining entries are under **Explore**.

The Markdown syntax `# Heading`, `## Subheading`, `**bold**`, `- item`, and `[link text](URL)` is enough for many pages. Leave a blank line between paragraphs. Use clear link text and headings in order. Internal links stay in the same tab; external Markdown links and `/live/` links open in a new tab. For links written as raw HTML, add `target="_blank" rel="noopener noreferrer"` yourself when appropriate and indicate that the link opens a new tab.

### Add files and images

Put a PDF, dataset, or handout in a descriptive folder under `public/`, such as `public/files/course-notes.pdf`. Link to it using `/files/course-notes.pdf` (omit `public` from the URL). For an image at `public/images/class-photo.jpg`:

```md
![Students working together in a computing lab](/images/class-photo.jpg)
```

Write alt text that describes the image's purpose. Do not upload student work, photos, research data, or other material without appropriate permission. Never put secrets or private information in `public/`, `notebooks/`, or any tracked file: everything deployed is publicly downloadable.

Article images are automatically limited to 480 pixels wide and to the smaller of 480 pixels or 65% of the viewport height. Smaller images are not enlarged, and proportions are preserved. To change these limits site-wide, edit the `.prose img` rule in `src/styles/global.css`.

### Add video

For a video hosted elsewhere, the simplest accessible option is a descriptive Markdown link, for example `[Watch the lecture, with captions](https://example.com/video)`. Provide captions and a transcript. If you have permission to publish a small MP4 yourself, place it in `public/videos/` and use:

```html
<video controls preload="metadata" width="720">
  <source src="/videos/lecture.mp4" type="video/mp4">
  <track kind="captions" src="/videos/lecture-en.vtt" srclang="en" label="English">
  Your browser cannot play this video. <a href="/videos/lecture.mp4">Download it</a>.
</video>
<p><a href="/videos/lecture-transcript.txt">Read the transcript</a></p>
```

Create the `.vtt` caption and transcript files as well. Large media can make GitHub repositories and deploys slow; consider an approved video host instead.

### Add a sound clip

Place an MP3 in `public/sound/` and add:

```html
<audio controls preload="metadata">
  <source src="/sound/example.mp3" type="audio/mpeg">
  Your browser cannot play this audio. <a href="/sound/example.mp3">Download it</a>.
</audio>
<p><a href="/sound/example-transcript.txt">Read the transcript</a></p>
```

Add the transcript file and describe meaningful non-speech sounds too. Check permission and accessibility before publishing.

## Working with JupyterLite

1. Build the site and open `/live/`. Double-click `Start-Here-Python.ipynb`, `Start-Here-R.ipynb`, or `Start-Here-JavaScript.ipynb` in the file browser.
2. Select a code cell and press **Shift+Enter**. The first launch can take a while while a kernel downloads. Use the launcher or kernel selector to choose a language.
3. Edit a cell and run it again. To keep your changes, use **File → Save and Export Notebook As → Notebook** (or the file browser's Download command). Browser storage is local to that browser and can be cleared; it is not a shared or backed-up account.
4. To publish a new example for everyone, put its `.ipynb` file in `notebooks/`, build again, and commit the source notebook. Keep outputs small and remove private data and credentials. Existing visitors may need to refresh or remove their local copy to see a changed example.

This is JupyterLite, not a server-hosted Jupyter installation: code runs on the visitor's device and cannot freely access the server's filesystem or ordinary system packages. Some notebook packages need browser-compatible builds; native extensions, network requests without CORS permission, and large computations may not work. The original notebooks are included, but packages they import may need separate installation and are not guaranteed to work in Pyodide. Do not put sensitive data into a shared device or rely on browser storage for backups.

R's webR kernel requires `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`. Netlify sets both on `/live/*`; the local Astro preview sets them for all preview pages. Other hosts must set those headers too. Cross-origin isolation can block third-party notebook resources that do not grant CORS/CORP permission. The notebook requires a modern browser and an internet connection to load kernel resources.

## Prepare the GitHub repository

### What to commit

Commit the website source (`src/`, `public/`, `notebooks/`, and `tests/`), configuration files, dependency manifests and lockfile, `.gitignore`, and this README. Media in `public/` is part of the site and must be included even though it takes space. Review all files, notebooks, and their outputs for private information and permissions before publishing.

The `.gitignore` excludes installed dependencies (`node_modules/`, `.venv/`), generated output (`dist/`, `.astro/` and JupyterLite's build cache), local environment files, notebook checkpoints, logs, and the local `review-archive/`. The exception `.env.example` may be committed as a template, but must never contain secrets. Ignoring files does not erase them or protect secrets stored elsewhere. It also does not untrack files already committed: inspect your repository before publishing. To back up the archive in Git, first review it for private or unwanted content, then remove `review-archive/` from `.gitignore`.

The copied media is about 330 MB, so the first push and deploy may take time. GitHub rejects individual files over 100 MB. Avoid adding large videos or datasets without considering where to host them.

### Create a repository and push

1. On GitHub, create a **new empty repository** without a README, license, or `.gitignore`. Choose its visibility carefully: a public repository makes all committed content public. A private repository does not make the deployed website private.
2. In a terminal, change to **this Astro project folder**, not its parent folder containing `inspiration/`. If this folder is not already in a Git repository, run:

   ```sh
   git init -b main
   git status --short --untracked-files=all
   ```

3. Review the listed files for secrets, private data, and materials you cannot publish. Then stage and inspect them:

   ```sh
   git add .
   git diff --cached --stat
   git status
   ```

   If anything should not be published, unstage it with `git rm --cached -r -- path/to/file-or-folder` and remove it from the commit before continuing. This leaves the local files in place. If Git asks, configure your name and email with `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`.
4. Commit, then copy the repository's HTTPS URL from GitHub and replace the example below:

   ```sh
   git commit -m "Initial Astro website"
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   Authenticate when GitHub prompts you. For later changes, review `git status`, then use `git add .`, `git commit -m "Describe your changes"`, and `git push`.

## Publish on Netlify

Netlify deploys this site from the GitHub repository. The repository's `netlify.toml` configures the build command, output directory, Node and Python versions, and the cross-origin isolation headers required by the JupyterLite R kernel.

### Deploy and connect your domain

1. In Netlify, select **Add new project → Import a Git repository → GitHub**, authorize access to the repository, and select it. For a repository containing only this Astro project, leave the base directory blank.
2. Netlify reads `netlify.toml`: it installs Python requirements, runs `npm run build`, and publishes `dist`. Confirm the settings and deploy. Check the build log and test the temporary `netlify.app` address: homepage, mobile menu, course pages, media, and `/live/` in all three languages. Confirm `/live/` responses have the two isolation headers described above.
3. When ready, add the existing domain under **Domain management → Add domain → Add a domain you already own**. Follow the DNS instructions Netlify supplies for your domain and DNS provider; changing where a domain points does not require transferring its registration. Preserve unrelated records, especially email records, and do not delete the old site until the new one is verified. DNS and HTTPS certificate changes can take time.
4. Check both the root domain and `www`, HTTPS, important old links, media, and notebooks after the change. If the final canonical domain differs from `https://oliverbonhamcarter.com`, update `astro.config.mjs` and `public/robots.txt`, then commit and push those changes.

If the Hugo site is already on Netlify, you can instead keep its existing Netlify project and domain and use **Project configuration → Developer settings → Continuous deployment → Repository → Manage repository → Link to a different repository**. Test the Astro build in a separate Netlify project first; relinking or deploying to the existing production project can publish the replacement. If the domain is already attached to another Netlify project, Netlify may require it to be removed or transferred between projects before adding it to the new one; follow its prompts and keep the old deploy available for rollback.

See Netlify's [repository deployment](https://docs.netlify.com/start/quickstarts/deploy-from-repository/), [repository linking](https://docs.netlify.com/build/git-workflows/repo-permissions-linking/), and [domain setup](https://docs.netlify.com/manage/domains/get-started-with-domains/) guides for current interface details.

## Maintenance and troubleshooting

- Update course dates, office hours, links, and the title/description of the site regularly. The original pages can contain outdated information.
- Keep `package-lock.json` committed. Test dependency updates locally with `npm ci`, `npm run check`, and a full build and notebook run. Review `npm audit` and upstream advisories; the build tooling may have transitive advisories without a non-breaking fix. Do not apply breaking automatic updates without testing.
- If `jupyter` is not found, activate `.venv` before running the build. If the R kernel cannot start, confirm the two headers, use a modern browser, and inspect browser network errors. The first load requires network access.
- If a new or edited notebook does not appear, rebuild, refresh the browser, and check its local browser-stored copy. The build resets JupyterLite's task cache before generating the notebook site.
- `astro.config.mjs` sets the canonical site URL and compatibility redirects. Change the URL and the sitemap URL in `public/robots.txt` if the final domain differs. The project assumes it is deployed at the **root** of a domain, not in a subdirectory.


## Notes

Add the Google Analytics tag for G-XXXXXXX to the shared site head in `src/layouts/Base.astro`. Astro check passes with no errors or warnings.