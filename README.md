# Parham Moshashaei — personal website

A simple academic portfolio with a photo and contact sidebar, a homepage showing three research projects, a separate course-project listing, individual pages for nine projects, and a favorite-coursework page linking to six empty coursework pages. The original photo and latest supplied CV, `CV_Parham_Moshashaei(8).pdf`, are stored alongside the HTML files and linked from every page. There are no dependencies, third-party scripts, or build commands.

## Open the complete website

Download the repository as a ZIP, extract it, and open `index.html` in a browser. Research project titles on the homepage open their own pages. The sidebar links to `course-projects.html` immediately after My Favorite Coursework; its six entries open the individual course-project pages. The navy sidebar uses white text, sits on the left on desktop, and appears above the content on smaller screens. Email addresses stay on one line; the university address uses a shorter `[at]` format.

The homepage also links to Course Projects at the end of Research Projects. Every page loads the shared `styles.css` stylesheet. Main titles, section headings, and links use the same navy color as the sidebar; sidebar text stays white. Course-project entries consistently show a title, course and instructor, and a description; their detail pages use the same header and section styles.

## Publish on GitHub Pages

1. Use this GitHub repository, `ParMosha.github.io`.
2. Keep all HTML files, `styles.css`, `portrait.jpg`, `Parham-Moshashaei-CV.pdf`, and `.nojekyll` in the repository root.
3. In **Settings → Pages**, select **Deploy from a branch**, then `main` and `/ (root)`.
4. GitHub will publish the website at `https://parmosha.github.io/`.

## Edit a project

The project pages are ordinary HTML files:

| Project | File |
| --- | --- |
| RIS localization | `project-ris-localization.html` |
| Decentralized minimax optimization | `project-decentralized-minimax.html` |
| Multi-agent bandits | `project-multi-agent-bandits.html` |
| Channel-aware coding | `project-channel-aware-coding.html` |
| DEX order routing | `project-dex-order-routing.html` |
| Adaptive object tracking | `project-adaptive-object-tracking.html` |
| Single-cycle MIPS processor | `project-mips-single-cycle.html` |
| Multicycle MIPS processor | `project-mips-multicycle.html` |
| Floating-point adder | `project-floating-point-adder.html` |

The homepage and the six CV-covered project overviews follow the descriptions in the latest CV. The Verilog projects are not listed in that CV and retain their source-based descriptions. Existing project URLs are preserved.

The RIS localization page summarizes the supplied manuscript drafts, including the model, estimation method, simulation results, and assumptions. The channel-coding and DEX-routing pages retain their detailed course-report material. The DEX overview uses the new CV's liquidity/MEV and CVaR-constraint description; the evaluated weighted-CVaR variant and model-based results are identified separately. These manuscript and report PDFs are not part of the website.

The federated-learning page describes the October 6, 2026 working draft, *Federated Learning with Expectile Risk under Unknown Client Availability*: the pooled risk objective, scalar saddle formulation, joint model/threshold cached controls, surrogate theory, and planned experiments. The draft's initial method is synchronous and server-based; peer-to-peer gradient tracking remains a separate broader research direction. The page does not claim demonstrated optimizer improvements or completed learning experiments. The draft PDF is not uploaded.

The tracking page summarizes section 5.3 of the public group report and Parham's implementation in `Algorithmparham.py` and `FinalAlgorithm.py`. It identifies Signals and Systems and Prof. Mojahedian, distinguishes the personal contribution from the group project, and links to the existing GitHub report without uploading a PDF copy. The latest CV reports 15–25 FPS; the group report's illustrated runs separately give approximately 15 FPS for single-object tracking and 5 FPS for multi-object tracking. The page attributes these figures to their respective sources rather than treating them as one benchmark.

The three Verilog pages summarize the source files in the corresponding GitHub repositories and link to them. Each belongs to Computer and Microprocessors Architecture, taught by Dr. Movahedin. Add sections, figures, or reflections directly to the project pages as they develop.

To add resource links, find the `Project resources` comment in the relevant page, remove the surrounding HTML comment markers, replace the example URLs with real URLs, and keep only the links that exist. No resource buttons are displayed until real links are supplied.

To point a homepage entry directly to GitHub or another website instead, replace that project's heading-link `href` in `index.html` (research) or `course-projects.html` (course projects) with the desired URL.


## Favorite coursework

`favorite-coursework.html` lists four formal courses, one reading group, and one independent-study topic. Every entry opens its own `course-*.html` page. Federated Learning and Reinforcement Learning have been removed from the coursework list.

The six coursework pages contain only a course title, its type, and navigation. Add your writing below the header at the `Add your coursework reflections here` comment. The Theory of Deep Learning page also links to the [reading group website](https://hanjidani.github.io/todl-course/) from the CV. Add or remove list entries as your selection changes.

## Teaching and affiliation

Background appears before Teaching on the homepage and in the sidebar navigation. Teaching is a dedicated homepage section, accessible through the sidebar. Each TA course lists its responsibilities and the years or semesters recorded in the CV. Electronics I and II retain the shared 2025 date because the CV does not assign their individual semesters. Participation in the Theory of Deep Learning Reading Group appears at the end of the Research Projects section and links to its website from the CV.

## Update the profile

The sidebar contains both email addresses, the GitHub profile link, and the CV download. The Gmail address uses `[dot]` and `[at]` in the visible text; the university address uses ordinary dots and `[at]` to fit neatly on one line. A small inline click handler reconstructs each `mailto:` link when clicked, keeping the link usable without putting the full address in its initial HTML attribute. The initial project statuses and results come from the supplied CV. Individual repositories have not been assigned to projects without confirmed matching links.

To update the downloadable CV, replace `Parham-Moshashaei-CV.pdf` and update the version query on its links to avoid stale cached downloads. Every page links to the latest supplied PDF without altering its contents.

The photo is the original uploaded JPEG, displayed as a circle through CSS. It has not been retouched.
