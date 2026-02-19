# Enemies of the Cross — Step-by-Step Tutorial

Learn how to use the KJV & 흠정역 study app from start to finish.

---

## Tutorial 1: First-Time Setup (5 min)

### Step 1 — Open the project

```bash
cd kjv-rd-ronknight-enemies
```

### Step 2 — Install dependencies

```bash
npm install
```

Wait until all packages are installed.

### Step 3 — Start the app

```bash
npm run dev
```

You should see: `Local: http://localhost:3000`

### Step 4 — Open in browser

Go to [http://localhost:3000](http://localhost:3000). You should see the verse tables.

---

## Tutorial 2: Searching for Verses (3 min)

### Step 1 — Use the search bar

At the top of the page, find the search box.

### Step 2 — Search by reference

Type: `Philippians 3`

Only verses from Philippians 3 will appear.

### Step 3 — Search by KJV text

Type: `enemies`

Verses containing "enemies" in the KJV column will show.

### Step 4 — Search by Korean

Type: `십자가`

Verses with "십자가" in the Korean column will show.

### Step 5 — Clear search

Delete the search text to see all verses again.

---

## Tutorial 3: Browsing by Category (2 min)

### Step 1 — Find category pills

Below the search bar, you’ll see buttons: All, Philippians 3, Romans 16, etc.

### Step 2 — Click a category

Click **"Philippians 3"** — only that group of verses appears.

### Step 3 — Switch categories

Click **"Romans 16"** — verses about divisions and the doctrine appear.

### Step 4 — Show all

Click **"All"** to show every category again.

---

## Tutorial 4: Studying a Single Verse (3 min)

### Step 1 — Choose a category

Example: click **"Ephesians 2"**.

### Step 2 — Locate the verse

Example: Ephesians 2:8–10 (grace, salvation, good works).

### Step 3 — Read KJV and Korean

Read the KJV text in the middle column and 흠정역 in the right column.

### Step 4 — Compare and note

Use the parallel layout to study meaning and wording.

---

## Tutorial 5: Building for Production (5 min)

### Step 1 — Build

```bash
npm run build
```

### Step 2 — Start production server

```bash
npm start
```

### Step 3 — Open in browser

Visit [http://localhost:3000](http://localhost:3000) — same app, optimized for deployment.

---

## Quick Reference

| Action       | How                         |
| ------------ | --------------------------- |
| Search       | Type in search bar          |
| Filter by cat| Click category pill         |
| See all      | Click "All"                 |
| Dev mode     | `npm run dev`               |
| Production   | `npm run build` → `npm start`|

---

## Next Steps

- Use [QUICKSTART.md](./QUICKSTART.md) for a short reference
- Use [MANUAL.md](./MANUAL.md) for full details
- Use [README.md](./README.md) for project overview
