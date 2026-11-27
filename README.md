# Jubayer Mumin — Academic Portfolio v4

A single-document static website: all five main views and their subsections are embedded in `index.html`. JavaScript switches the five main views while all subsections within Research and Experience remain visible in normal document order. Sticky subsection bars jump to anchors and highlight the current section during scrolling. Navigation updates the URL hash without fetching HTML or reloading the document. Without JavaScript, the sections remain readable as a long document. No framework, database or build process is needed.

## Preview in VS Code

1. Extract the ZIP into a new folder. Copy your existing `jubayermumin.png` and `cv.pdf` next to `index.html`. These two files are not included.
2. In VS Code choose File > Open Folder and select the extracted folder containing `index.html` and `assets/`.
3. Right-click `index.html` > Open with Live Server. Open the address shown by Live Server. You can also open the root HTML file directly in a browser for a basic offline preview; Live Server is preferred for a realistic deployment test.
4. Check the five main tabs, continuous research and experience subsections, sticky shortcut bars and automatic subsection highlighting, publication filters, dark mode and Back/Forward. The CV link works after adding the PDF. Optional citation badges require internet access.

## Deploy to GitHub Pages

- Back up your existing repository or create a backup branch. Keep your domain, DNS, Pages settings, existing verification files, workflows, portrait and CV.
- Check Settings > Pages to confirm the publishing branch and directory. Copy the extracted contents to the publishing root (or `docs/` if that is your configured source). Do not upload the ZIP itself.
- Keep the existing `CNAME` if it differs from the included file. Keep `.nojekyll` and the old page folders: their new `index.html` files are redirects to the appropriate section of the single document. Do not copy old version's page HTML over those redirect files.
- Commit, check the Pages deployment, then test on your public domain. No repository changes have been performed by this package.

## Content editing guide

All website content now lives in the root `index.html`. In VS Code press Ctrl+F and search for the corresponding ID or class:

| Content | Find in index.html |
|---|---|
| Homepage biography | `id="home"`, `hero-copy` |
| Research interests | `id="overview"` |
| Current psychosis research | `id="early-life-psychosis"` |
| Previous ADHD research | `id="adhd"` |
| All 12 published articles | `id="publication-list"` |
| Submitted manuscripts | `id="manuscripts"` |
| Conferences / reports | `id="conferences"`, `id="reports"` |
| Methods and code | `id="methods"` |
| Employment timeline | `id="employment"`, `employment-timeline` |
| Education / teaching | `id="education"`, `id="teaching"` |
| Leadership / training / awards / media | `id="leadership"`, `id="training"`, `id="awards"`, `id="media"` |
| Contact, CV and profile links | `id="contact"` |

Style: `assets/css/academic.css`. Navigation, dark theme and filtering: `assets/js/academic.js`. Public research images: `assets/images/`. Approved reproducible code: `assets/code/`. Replace `cv.pdf` and `jubayermumin.png` at the root when needed.

For new publications, copy an article in `#publication-list`, update its unique ID, `data-year`, `data-topic`, title, journal, authors and DOI attributes/links. Year and topic options are generated automatically. Update the homepage count/featured citations as needed; featured article IDs must be different from the full-list IDs. For new employment, insert an `.employment-entry` inside `.employment-timeline` (newest first). Cards alternate automatically on wide displays.

## Direct section links

`/#home`, `/#research`, `/#overview`, `/#projects`, `/#early-life-psychosis`, `/#adhd`, `/#publications`, `/#manuscripts`, `/#methods`, `/#experience`, `/#employment`, `/#education`, `/#teaching`, `/#leadership`, `/#training`, `/#awards`, `/#media`, `/#contact`, `/#download-cv`. Old paths such as `/research/#publications` redirect to `/#publications` when opened directly. Internal tab navigation does not request these redirect documents.

## Notes before publication

- Current research description is based on the provided birth years, follow-up, register source, exposures and outcomes. No unpublished effect estimates, confidential data or manuscript review links are included.
- The three asterisks on the submitted food insecurity manuscript are reproduced as provided; their meaning has not been inferred. Confirm author notation before publication.
- Published article details and employment history are carried forward from version 2, not independently reverified. Optional external metrics depend on their providers. No CV PDF or portrait is bundled.
- The single-document architecture trades separate search-indexable pages for seamless navigation. Section hashes remain shareable; the sitemap lists the canonical root only.

## Version 4 notes

- Homepage and doctoral interests broadened to population health and large-scale real-world data. Detailed psychosis research remains in the research section. Former WHO and Action Against Hunger affiliations appear on the homepage.
- Research Assistant employment end is shown as scheduled for January 2027. Confirm actual end date and ongoing research affiliation before publishing or when employment ends.
- Platform Doctors Foundation affiliation is shown from 2015 to present, retaining the previously listed board membership start in 2022 and earlier roles. REO entry removed.
- Main navigation remains single-document; Research and Experience panels are no longer hidden from each other. Subsection navigation uses anchors and a scrollspy. Leadership precedes professional development in both the bar and page content.

## Version 4.1 — Institutional logos

- Includes all ten supplied institution logos, stored unchanged in `assets/images/logos/`, and the supplied `favicon.ico` at the site root. Logos accompany the relevant existing affiliations, employment, education and leadership entries; the homepage shows only KI, WHO and Action Against Hunger. Text names remain visible. White logo surfaces preserve contrast in dark mode. No new affiliations were added.
- To update an existing Version 4 installation, replace `index.html`, `assets/css/academic.css` and `favicon.ico`, and copy the new `assets/images/logos/` folder. Keep your portrait, CV and existing JavaScript. Review the organizations’ logo usage requirements before publishing.
