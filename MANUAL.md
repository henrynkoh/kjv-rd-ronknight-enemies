# Enemies of the Cross — User Manual

Complete guide to using the KJV & 흠정역 Bible verse study app.

---

## Table of Contents

1. [Overview](#overview)
2. [Getting Started](#getting-started)
3. [Interface Guide](#interface-guide)
4. [Search & Filter](#search--filter)
5. [Verse Categories](#verse-categories)
6. [Keyboard & Accessibility](#keyboard--accessibility)
7. [Troubleshooting](#troubleshooting)

---

## Overview

This web app displays Bible verses from the **Philippians 3 study — Enemies of the Cross of Christ**. All verses are from the **King James Version (KJV)** with parallel **흠정역 한글성경전서** (Korean Revised Version) translations. Verses are organized by doctrinal theme and displayed in searchable tables.

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

```bash
cd kjv-rd-ronknight-enemies
npm install
```

### Run in Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Interface Guide

### Header

- **Title** — "Enemies of the Cross — Philippians 3 Study"
- **Search bar** — Type to filter verses by reference, KJV text, or Korean
- **Source note** — KJV only, 흠정역 Korean

### Category Pills

Click category names to show only that group of verses:

- **All** — Show every category
- **Philippians 3** — Main passage on enemies of the cross
- **Romans 16** — Mark divisions, avoid error
- **1 Corinthians 3** — Foundation, temple, judgment
- **2 Timothy 2** — Faithfulness, vessels
- **Ephesians 2** — Grace, good works
- **Paul's Life & Gospel** — Galatians, revelation
- **Romans** — Doctrine, Spirit, Israel
- **Colossians & Titus** — Teaching, works

### Verse Tables

Each category has a table with three columns:

| Column      | Contents                              |
| ----------- | ------------------------------------- |
| **Reference** | Book, chapter, verse (e.g., Philippians 3:17) |
| **KJV**     | King James Version text               |
| **흠정역**   | Korean (흠정역 한글성경전서)            |

---

## Search & Filter

1. **Search by reference** — e.g., `Philippians`, `3:17`, `Romans 16`
2. **Search by KJV text** — e.g., `enemies`, `grace`, `temple`
3. **Search by Korean** — e.g., `십자가`, `은혜`, `멸망`

Search is **case-insensitive** and matches partial text. Combine with category pills to narrow results further.

---

## Verse Categories

### 1. Philippians 3 — Enemies of the Cross

Main passage: pressing toward the mark, following Paul, marking those who walk correctly, and identifying enemies of the cross of Christ (vv. 14, 17–21).

### 2. Romans 16 — Mark Them, Avoid Divisions

Identifying those who cause divisions and offences contrary to the doctrine; avoiding them; the mystery (vv. 17–18, 25). Plus 2 Thessalonians 3:14–15 on admonishing brothers.

### 3. 1 Corinthians 3 — Foundation, Temple, Judgment

Paul as master builder, the mystery as foundation, building materials, fire trial, temple of God, destruction for defilers (vv. 5, 9–17). Individual body as temple (6:19).

### 4. 2 Timothy 2 — Faithfulness, Foundation, Vessels

God's faithfulness, the sure foundation, vessels of honor and dishonor, purging for good works (vv. 13, 19–21).

### 5. Ephesians 2 — Grace, Salvation, Good Works

Saved by grace through faith, not of works, created unto good works (vv. 8–10).

### 6. Paul's Life & Gospel — Galatians, Acts

Crucified with Christ, gospel by revelation, Arabia (Galatians 1:11–12, 17; 2:20).

### 7. Romans — Form of Doctrine, Spirit, Israel

Form of doctrine, Spirit of Christ, provoking Israel (6:17; 8:9; 11:11–12).

### 8. Colossians & Titus — Teaching, Good Works

Warning every man, maintaining good works (Colossians 1:28; Titus 3:8).

---

## Keyboard & Accessibility

- **Tab** — Move between search bar and category pills
- **Enter** — Submit search (when in search field)
- Tables are responsive; horizontal scroll on small screens
- Semantic HTML and readable contrast for accessibility

---

## Troubleshooting

| Issue | Solution |
| ----- | -------- |
| `npm install` fails | Ensure Node.js 18+ and npm are installed |
| Blank page | Check console; ensure `npm run dev` is running |
| Search returns nothing | Clear search or remove filters |
| Tables cut off | Scroll horizontally on mobile |
| Build errors | Run `npm run build` and check Node/npm versions |

---

## Version

Manual for **kjv-rd-ronknight-enemies** v0.1.0
