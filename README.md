# Parham Moshashaei — personal website

A simple academic portfolio with a photo and contact sidebar, a homepage showing four research projects, a separate course-project listing, individual pages for ten projects, and a favorite-coursework page linking to six empty coursework pages. The original photo and latest supplied CV, `CV_Parham_Moshashaei(20261010-184230).pdf`, are stored alongside the HTML files and linked from every page. There are no dependencies, third-party scripts, or build commands. A small local `site.js` controls the responsive navigation and highlights the current homepage section.

## Open the complete website

Download the repository as a ZIP, extract it, and open `index.html` in a browser. Research project titles on the homepage open their own pages. The sidebar links to `course-projects.html` immediately after My Favorite Coursework; its six entries open the individual course-project pages. The navy sidebar uses white text, sits on the left on desktop, and appears above the content on smaller screens. Email links are labeled Personal email and Academic email.

The homepage also links to Course Projects at the end of Research Projects. Every page loads the shared `styles.css` stylesheet and `site.js`. Main titles, section headings, and links use the same navy color as the sidebar; sidebar text stays white. Course-project entries consistently show a title, course and instructor, and a description; their detail pages use the same header and section styles.

## Publish on GitHub Pages

1. Use this GitHub repository, `ParMosha.github.io`.
2. Keep all HTML files, `styles.css`, `site.js`, `page-waves.svg`, `rail-waves.svg`, `portrait.jpg`, `ris-gain-uncertainty.png`, `Parham-Moshashaei-CV.pdf`, and `.nojekyll` in the repository root.
3. In **Settings → Pages**, select **Deploy from a branch**, then `main` and `/ (root)`.
4. GitHub will publish the website at `https://parmosha.github.io/`.

## Edit a project

The project pages are ordinary HTML files:

| Project | File |
| --- | --- |
| RIS localization | `project-ris-localization.html` |
| Random binning under generalized divergence criteria | `project-random-binning.html` |
| Federated learning with expectile risk | `project-decentralized-minimax.html` |
| Multi-agent bandits | `project-multi-agent-bandits.html` |
| Channel-aware coding | `project-channel-aware-coding.html` |
| DEX order routing | `project-dex-order-routing.html` |
| Adaptive object tracking | `project-adaptive-object-tracking.html` |
| Single-cycle MIPS processor | `project-mips-single-cycle.html` |
| Multicycle MIPS processor | `project-mips-multicycle.html` |
| Floating-point adder | `project-floating-point-adder.html` |

Project descriptions use the supplied CV and project material. The federated-learning entry is titled *Federated Learning with Expectile Risk under Unknown Client Availability* on both the homepage and its detail page. Its page covers the participation-induced risk objective, cached model/threshold corrections, and preliminary surrogate stationarity analysis. The existing `project-decentralized-minimax.html` URL is kept so earlier links still work.

The RIS page contains the localization model, method, simulation results, and assumptions. The random-binning page uses the October 10 CV title and covers the research question, functional-growth rate bounds, nonlinear averaging, and the proved scope. Its source manuscript and audit files are not published. The channel-coding page focuses on the completed theoretical study. The DEX page distinguishes constrained and penalized CVaR formulations and gives model-based results. The tracking page describes Parham's contribution in `Algorithmparham.py` and `FinalAlgorithm.py`, with implementation details and performance limits. It links to the existing GitHub report. Supplied research manuscript PDFs are not uploaded.

Project pages open with a concise summary before the method and results. Longer pages have an on-page contents menu; simulation details can be expanded on the RIS page. The RIS gain-uncertainty plot is extracted from the supplied manuscript as a standalone image, without publishing its PDF. References and source-code links are retained.

The shared design uses navy headings, serif titles, a fixed spacing scale, quiet dividers, and a full-height navy profile rail. The reading area uses a soft paper background and faint vector wave patterns. The rail fills the left edge on desktop and becomes a full-width header below 881 px. Decorative patterns are static and do not intercept input; print styles omit them. On smaller screens, a native Navigation disclosure keeps the profile short; JavaScript opens it on desktop and closes it by default below 881 px. Navigation remains available without JavaScript. The homepage highlights the visible section; TA responsibilities and dates have aligned rows. All pages have a back-to-top link. Visible text excludes roadmaps, editorial commentary and placeholder copy.

The three Verilog pages summarize the source files in the corresponding GitHub repositories and link to them. Each belongs to Computer and Microprocessors Architecture, taught by Dr. Movahedin. Add sections, figures, or reflections directly to the project pages as they develop.

To add project resources, place confirmed links in a `<nav class="resource-links" aria-label="Project resources">` inside the project header. Keep only the resources that exist. Add a section by following the existing `project-detail` markup and give its heading a unique ID; longer pages link to those IDs from `page-contents`.

To point a homepage entry directly to GitHub or another website instead, replace that project's heading-link `href` in `index.html` (research) or `course-projects.html` (course projects) with the desired URL.


## Favorite coursework

`favorite-coursework.html` lists four courses, one reading group, and one independent-study topic. Every entry opens its own `course-*.html` page. Federated Learning and Reinforcement Learning have been removed from the coursework list.

The six coursework pages contain only a course title, its type, and navigation. Add your writing below the header at the `Add your coursework reflections here` comment. The Theory of Deep Learning page also links to the [reading group website](https://hanjidani.github.io/todl-course/) from the CV. Add or remove list entries as your selection changes.

## Teaching and affiliation

Background appears before Teaching on the homepage and in the sidebar navigation. Teaching is a dedicated homepage section, accessible through the sidebar. Each TA course lists its responsibilities and the years or semesters recorded in the CV. Electronics I and II retain the shared 2025 date because the CV does not assign their individual semesters. Participation in the Theory of Deep Learning Reading Group appears at the end of the Research Projects section and links to its website from the CV.

## Update the profile

The sidebar contains Personal email and Academic email links, the GitHub profile link, and the CV download. Both email labels use native `mailto:` links to their corresponding addresses. The initial project statuses and results come from the supplied CV. Individual repositories have not been assigned to projects without confirmed matching links.

To update the downloadable CV, replace `Parham-Moshashaei-CV.pdf` and update the version query on its links to avoid stale cached downloads. Every page links to the latest supplied PDF without altering its contents.

The photo is the original uploaded JPEG, displayed as a circle through CSS. It has not been retouched.
