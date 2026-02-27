# 🚀 Time and Cools Care — Complete Deployment Guide

## 📋 Table of Contents
1. [GitHub Repository Setup](#github-setup)
2. [Deploy on Netlify (Free)](#netlify)
3. [Deploy on Vercel (Free)](#vercel)
4. [Deploy on GitHub Pages (Free)](#github-pages)
5. [Run Locally](#run-locally)

---

## 1️⃣ GitHub Repository Setup {#github-setup}

### Step 1 — Create GitHub Account
Go to https://github.com and create a free account.

### Step 2 — Create New Repository
1. Click the **"+"** button → **New repository**
2. Repository name: `time-and-cools-care`
3. Set to **Public** (required for free hosting)
4. Click **Create repository**

### Step 3 — Install Git (if not installed)
Download from: https://git-scm.com/downloads

### Step 4 — Push Code to GitHub
Open terminal in your project folder and run:

```bash
git init
git add .
git commit -m "Initial commit - Time and Cools Care App"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/time-and-cools-care.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## 2️⃣ Deploy on Netlify (RECOMMENDED - Free) {#netlify}

### Method A — Drag & Drop (Easiest!)
1. Run `npm run build` in your project folder
2. Go to https://netlify.com → Sign up free
3. Drag the **`dist`** folder to the Netlify dashboard
4. ✅ Your site is LIVE instantly!

### Method B — Connect GitHub (Auto-deploy)
1. Go to https://netlify.com → Sign up with GitHub
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** → Select `time-and-cools-care` repo
4. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **"Deploy site"**
6. ✅ Auto-deploys on every `git push`!

---

## 3️⃣ Deploy on Vercel (Free) {#vercel}

### Method A — Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Method B — GitHub Integration
1. Go to https://vercel.com → Sign up with GitHub
2. Click **"New Project"** → Import `time-and-cools-care`
3. Framework: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy**
7. ✅ Live in 30 seconds!

---

## 4️⃣ Deploy on GitHub Pages (Free) {#github-pages}

### Step 1 — Update vite.config.ts
Add `base: '/time-and-cools-care/'` to vite config.

### Step 2 — Install gh-pages
```bash
npm install --save-dev gh-pages
```

### Step 3 — Add deploy script to package.json
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

### Step 4 — Deploy
```bash
npm run deploy
```

### Step 5 — Enable GitHub Pages
1. Go to your repo → **Settings** → **Pages**
2. Source: **gh-pages branch**
3. ✅ Site live at: `https://YOUR_USERNAME.github.io/time-and-cools-care/`

---

## 5️⃣ Run Locally {#run-locally}

```bash
# Install Node.js from https://nodejs.org (v18 or higher)

# Install dependencies
npm install

# Start development server
npm run dev
# Open: http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview
# Open: http://localhost:4173
```

---

## 🔐 Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@timeandcools.com | admin123 |
| **User** | raj@example.com | user123 |
| **User** | priya@example.com | user123 |

---

## 📁 Project Structure

```
time-and-cools-care/
├── public/
├── src/
│   ├── components/shared/    # Navbar, Footer
│   ├── pages/
│   │   ├── admin/           # Admin module pages
│   │   └── user/            # User module pages
│   ├── store/
│   │   ├── database.ts      # LocalStorage database
│   │   └── authStore.ts     # Authentication
│   ├── App.tsx              # Main app + routing
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## 💡 Tips

- **Data persists** in browser localStorage (no backend needed)
- **Fully offline** capable after first load
- **Mobile responsive** — works on all devices
- To reset demo data: Login as Admin → Database → Reset Data
