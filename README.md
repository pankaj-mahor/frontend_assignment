# Dataset Listing – Frontend Assignment

A responsive dataset listing page built with React, integrating the DataKeep search API with filters, pagination, and grid/list view toggle.

## Tech stack and tools

- **React 19** + **Vite 8** – UI and build
- **React Router 7** – routing
- **Axios** – HTTP client and API instance
- **TanStack React Query** – data fetching, caching, and server state
- **Tailwind CSS 4** – styling and responsive layout
- **ESLint** – linting

## Features

- **Search and filters**: keyword search, Geography, sectors, tags, formats, sort (recent/alphabetical), order (asc/desc)
- **Pagination**: page-based with First / Previous / Next / Last
- **Grid and list view**: toggle between card grid and list layout
- **Responsive**: mobile-first layout; filters stack on small screens
- **Reusable components**: `DatasetCard`, `DatasetGridView`, `DatasetListView`, `Filters`, `Pagination`, `ViewToggle`
- **Data in hooks**: `useDatasets(filters)` fetches and caches data; components receive data via props from the page that uses the hook

## API

- **Base URI**: `https://api.datakeep.civicdays.in/api/search/dataset/`
- **Query parameters**: `query`, `Geography`, `sectors`, `tags`, `formats`, `page`, `size`, `sort`, `order`

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run development server**

   ```bash
   npm run dev
   ```

   Open the URL shown in the terminal (e.g. `http://localhost:5173`).

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview production build**

   ```bash
   npm run preview
   ```

## Project structure

```
src/
├── api/
│   ├── instance.js      # Axios instance
│   └── datasets.js      # Dataset search API
├── hooks/
│   └── useDatasets.js   # React Query hook for datasets + aggregations
├── components/
│   ├── DatasetCard.jsx
│   ├── DatasetGridView.jsx
│   ├── DatasetListView.jsx
│   ├── FilterSelect.jsx
│   ├── Filters.jsx
│   ├── Pagination.jsx
│   └── ViewToggle.jsx
├── pages/
│   └── DatasetListingPage.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Deployed app

[Add your deployment link here after deploying to Vercel, Netlify, or Render.]
