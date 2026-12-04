# Prashanth R. — Portfolio

A responsive personal portfolio for Prashanth R., a Computer Science Engineering student specializing in AI and Machine Learning at REVA University. Built with React, Vite, JavaScript, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Personalize the project

- Add a real resume PDF at `public/resume.pdf`. The Resume button becomes available when the site detects a PDF at this path.
- Set each project's `githubUrl` and `demoUrl` fields in the `projects` list in `src/App.jsx` when those links are available.
- The contact form validates its fields and opens a prefilled email in the visitor's email application. It does not send or store messages; configure a backend or email provider if direct submission is needed.

## Deploy

This is a standard Vite application and can be imported into Vercel with the default settings:

- Build command: `npm run build`
- Output directory: `dist`

No API keys or environment variables are required for the current site.

## Publish to GitHub and Vercel

1. Create an empty GitHub repository named `prashanth-r-portfolio`.
2. From this project folder, run:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/prashanthr172007-sudo/prashanth-r-portfolio.git
   git push -u origin main
   ```

3. In Vercel, import that GitHub repository and deploy using the build settings above. Subsequent pushes to `main` will trigger deployments.
