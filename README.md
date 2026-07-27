# Nikki Gyawali — Portfolio

A personal portfolio site built with React, Vite, and Tailwind CSS.

## Tech stack

- React 19
- Vite
- Tailwind CSS v4

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Deploy to Vercel via Git

1. Push this project to a GitHub (or GitLab/Bitbucket) repository:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) and sign in (you can sign in with your GitHub account).
3. Click **Add New → Project**.
4. Select the repository you just pushed.
5. Vercel auto-detects Vite — the defaults are already correct:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **Deploy**. Your site will be live at `your-project.vercel.app` within a minute.

Every future `git push` to `main` will automatically redeploy the site.

## Editing content

All the text on the site (summary, experience, projects, skills, education) lives in one place:

```
src/data.js
```

Update that file and the whole site updates — no need to touch the components.

To swap the photo, replace `public/headshot.jpg` with a new image of the same name (or update the `src` in `src/components/Hero.jsx` if you rename it).

## Project structure

```
src/
  components/    # Nav, Hero, Experience, Projects, Skills, Contact, SectionHeading
  data.js        # all site content (edit this to update copy)
  App.jsx        # page composition
  index.css      # Tailwind import + design tokens (colors, fonts)
public/
  headshot.jpg   # profile photo
```
