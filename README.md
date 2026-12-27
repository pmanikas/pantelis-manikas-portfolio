# Pantelis Manikas Portfolio

Welcome to my personal portfolio project, built with Angular. This app showcases my work and skills through portfolio pages, while also incorporating a comprehensive admin interface for managing content. The aim of this project is to provide a seamless, modern, and responsive experience for visitors, with the flexibility of full content management via the integrated admin tools.

## Table of Contents
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Light and dark mode](#light-and-dark-mode)
- [Prerendering and SEO](#prerendering-and-seo)
- [Analytics and consent](#analytics-and-consent)
- [Deployment](#deployment)
- [Development Workflow](#development-workflow)
- [Instructions](#instructions)
- [Status](#status)

## Features
- **Dynamic Portfolio Pages**: Highlight projects, articles, and other relevant showcases with a user-friendly interface.
- **Admin Dashboard**: Manage portfolio content easily without needing to modify code.
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile views.
- **Single Page Application (SPA)**: Fast navigation without full-page reloads, ensuring a smooth user experience.
- **Modular Code Structure**: Emphasizes maintainability, scalability, and clean code practices.

## Technologies Used
- **Framework**: Angular (latest version)
- **Styling**: SCSS with partial BEM methodology
- **Build Tool**: Angular CLI
- **Deployment**: GitHub Actions and GitHub Pages
- **Version Control**: Git
- **CI/CD**: Automated pipelines configured with GitHub Actions

## Light and dark mode

Pages follow the operating system, unless the visitor picks light or dark in the header. The colors of both modes are in `src/styles/base/_modes.scss`. In component styles, use the variables under "Elements" in `src/styles/abstracts/_colors.scss` (such as `$c-text` and `$c-background`) for anything that changes between them. The admin is always light.

## Prerendering and SEO
`npm run build` renders every public page to static HTML, so search engines and link previews get full content:

1. `scripts/generate-routes.mjs` loads the projects from the API and writes the list of pages and the sitemap.
2. `ng build` prerenders those pages.
3. `scripts/finalize-build.mjs` checks the result, and stops the build if a page has no content.

Changes made in the admin reach the static pages on the next build. That runs nightly, on every push to `main`, or when you press **Run workflow** on the deploy workflow in GitHub Actions.

Page titles and descriptions are in `src/app/shared/data/seo.ts` and `project-types.ts`. Project descriptions are edited in the admin.

Project addresses come from the project's title, so renaming a project in the admin changes its address. The old addresses, which ended in the project's id, redirect to the new ones.

Instructions and common questions for the free tools are in `project-guides.ts`, and the heading and intro of each category are in `project-types.ts`.

Blog articles belong to gamemedium.com, so they are not in the static pages. They load in the browser.

## Analytics and consent
Google Analytics needs the visitor's consent, so nothing is requested from Google Analytics until they press **Accept** in the banner. The choice is asked again after 6 months, and can be changed with **Cookie settings** in the footer.

- The measurement ID is `GA_MEASUREMENT_ID` in `src/environments/environment.prod.ts`. While it is empty, there is no tracking and no banner.
- Page views come from Google's enhanced measurement, so keep "Page changes based on browser history events" on in the data stream's settings.
- Add `appTrackClick="event_name"` to a link to count its clicks. `start_project_click`, `book_call_click` and `email_click` exist already, and `newsletter_signup` is sent after a successful sign-up. Google records clicks on links to other sites by itself, as `click`.
- When you add a service that receives visitor data, update the privacy policy in `src/app/portfolio/privacy/privacy.page.html`.

## Deployment
This project leverages GitHub Actions to automate the deployment process, ensuring that updates are seamlessly pushed to production.

### Deployment Workflow
1. **Continuous Integration**: Each commit to any branch triggers linting to ensure code quality.
2. **Continuous Deployment**: Merging into the `main` branch triggers an automatic build and deployment to GitHub Pages.

## Development Workflow
For contributors or collaborators, please follow these steps to contribute effectively:

### Instructions
1. **Create a new branch** from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. **Make your changes** and commit them with clear, concise commit messages.
3. **Push your branch** to the repository:
   ```bash
   git push origin feature/your-feature-name
   ```
4. **Create a Pull Request (PR)** to the `main` branch and ensure all checks pass.
5. Once approved, **merge the PR** to `main`.
6. GitHub Actions will take over from here, automatically deploying the latest version to GitHub Pages.

## Status
Keep track of the current build and deployment status:

[![Deploy App](https://github.com/pmanikas/ng-dev-porfolio/actions/workflows/release.yml/badge.svg)](https://github.com/pmanikas/ng-dev-porfolio/actions/workflows/release.yml)

---
Feel free to explore the code, suggest improvements, or even fork it and make it yours!
