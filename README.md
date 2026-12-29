# Influenzilla

A responsive marketing agency website concept originally developed as a frontend development assessment and subsequently refined as a portfolio project.

## Live Demo

https://irfanjesia.github.io/influenzilla/

## Features

- Responsive desktop, tablet, and mobile layouts
- Interactive mobile navigation
- Expertise tabs with keyboard navigation
- Project carousel with navigation controls
- Responsive typography and decorative heading accents
- Smooth transitions and reduced-motion support
- Accessibility and semantic HTML improvements
- Google Analytics 4 integration through Google Tag Manager
- Automated code validation and deployment

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Bootstrap 5
- Google Fonts (Inter and Unbounded)
- Google Analytics 4
- Google Tag Manager

## Development Tools

- Node.js 24
- pnpm 10
- Prettier
- Oxlint
- HTML-Validate
- HTTP Server
- GitHub Actions

## Getting Started

### Prerequisites

- Node.js 24.x
- pnpm 10.x

### Installation

```bash
git clone https://github.com/irfanjesia/influenzilla.git
cd influenzilla
pnpm install --frozen-lockfile
```

### Local Development

```bash
pnpm dev
```

Open http://localhost:4200/ in your browser.

## Available Scripts

| Command              | Description                        |
| -------------------- | ---------------------------------- |
| `pnpm dev`           | Start the local development server |
| `pnpm format`        | Format project files               |
| `pnpm format:check`  | Check code formatting              |
| `pnpm lint`          | Run JavaScript linting             |
| `pnpm validate:html` | Validate HTML markup               |
| `pnpm validate`      | Run all validation checks          |

## Analytics

Google Analytics 4 is managed through Google Tag Manager.

The following custom events track user interactions:

| Event                  | Description                    |
| ---------------------- | ------------------------------ |
| `navigation_click`     | Navigation link selection      |
| `expertise_tab_select` | Expertise tab selection        |
| `project_slide_change` | Project carousel slide changes |
| `mobile_menu_open`     | Mobile navigation opening      |
| `mobile_menu_close`    | Mobile navigation closing      |

## Deployment

The website is hosted on GitHub Pages.

GitHub Actions automatically validates changes to the main and release branches and deploys validated changes from the main branch.

The website does not require a production build step.

## Project Scope

Influenzilla is a frontend portfolio project rather than an operational marketing agency website. Navigation items outside the implemented page sections are retained as visual design elements.

## Author

Irfan Jesia Abyakta

[GitHub](https://github.com/irfanjesia)
