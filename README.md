# Slotify

Slotify is a responsive weekly timetable builder. Add and edit classes, customize day periods, and download a one-page PDF. Timetable data is saved in the current browser with local storage; it is not synced between devices.

## Run locally

Requirements: Node.js 20 or newer.

```powershell
npm install
npm install --prefix client
npm run dev
```

Open the Vite address, normally `http://localhost:5173`.

Create and preview a production build:

```powershell
npm run build
npm --prefix client run preview
```

## Deploy to GitHub Pages

The workflow at `.github/workflows/deploy-pages.yml` builds the client and publishes `client/dist` whenever changes are pushed to `main`. It also supports manual runs from the Actions tab. Vite automatically uses the repository name as the Pages base path, so this works for project Pages repositories.

1. Push the project to the GitHub repository's `main` branch.
2. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Open **Actions** and wait for **Deploy Slotify to GitHub Pages** to finish.
4. Open the Pages URL shown in the deployment summary. For this repository it should be `https://a-thiyagarajan.github.io/Slotify/`.

No API keys, backend service, or GitHub secrets are needed for this static app.
