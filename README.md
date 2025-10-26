# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/b8c708d2-fd3d-405b-922f-7798e36b914f

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/b8c708d2-fd3d-405b-922f-7798e36b914f) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/b8c708d2-fd3d-405b-922f-7798e36b914f) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

## SEMrush Keyword Research API (RapidAPI)

This project now exposes server-side proxy endpoints for SEMrush Magic Tool via RapidAPI to keep your RapidAPI key secure.

Base path:
- /api/semrush

Environment variables (.env):
- RAPIDAPI_KEY=your_rapidapi_key
- RAPIDAPI_SEMRUSH_HOST=semrush-magic-tool.p.rapidapi.com (default)

Endpoints:
- GET /api/semrush/keyword-research
  - Query params:
    - keyword (required) e.g. ai tools
    - country (optional, default: us)
    - language (optional, default: en)
  - Example:
    curl -s "http://localhost:8787/api/semrush/keyword-research?keyword=ai%20tools&country=us&language=en"

- GET /api/semrush/global-volume
  - Query params:
    - keyword (required) e.g. email marketing
    - country (optional, default: us)
  - Example:
    curl -s "http://localhost:8787/api/semrush/global-volume?keyword=email%20marketing&country=us"

Notes:
- Do NOT expose RAPIDAPI_KEY to the client. These routes proxy server-to-server.
- Host used: semrush-magic-tool.p.rapidapi.com (override with RAPIDAPI_SEMRUSH_HOST if needed).
- Server listens on PORT (default 8787). Ensure your backend is running before calling the endpoints.
