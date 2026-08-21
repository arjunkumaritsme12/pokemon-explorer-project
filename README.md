# Pokedex — Pokemon Explorer

A production-feeling Pokemon browser built for the Pipeline AI frontend assignment. Browse, search, filter, and dig into detailed stats for every Pokemon from the [PokeAPI](https://pokeapi.co/), wrapped in a UI styled after a physical Pokedex device — a dark "shell" chrome with warm ivory "screen" cards, segmented LED-style stat bars, and type-accurate color coding.

## Features

- **Card-based homepage** — every card shows artwork, dex number, name, and type badges, with a colored top edge and hover lift matching the Pokemon's primary type
- **Search by name** with a debounced input and a clear "Pokemon not found" state
- **Type filter** across all 18 types, each with its own accent color
- **Sort** by dex number or name
- **Load More pagination** (also works while a type filter is active)
- **Detail view** as its own route (`/pokemon/:name`) — large artwork, height, weight, abilities, base stats as segmented meters, and a move list
- **Loading states** — shimmering skeleton cards, not a bare "Loading…" text
- **Error handling** — distinct states for network failures, unknown Pokemon, and unexpected API errors, each with a Retry button where it makes sense
- **Empty states** for filters/searches with no results
- **Favorites** — heart any Pokemon, persisted in `localStorage`
- **Dark / Light mode** toggle
- **URL-based state** — search text, type filter, and the selected Pokemon are all reflected in the URL, so results are shareable and back/forward just works
- **Keyboard accessibility** — visible focus rings throughout, Escape closes the detail view, everything is reachable by Tab
- **Fully responsive** — tested down to a 375px mobile viewport

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router v7
- Lucide React (icons)

## API Used

[PokeAPI](https://pokeapi.co/) v2 — no authentication required.

- `GET /pokemon?limit=&offset=` — paginated listing
- `GET /pokemon/{name|id}` — full detail (stats, types, abilities, moves, sprites)
- `GET /type` — list of all types, for the filter dropdown
- `GET /type/{type}` — members of a given type

Pokemon artwork is pulled from PokeAPI's official sprite repository (`raw.githubusercontent.com/PokeAPI/sprites`).

## Installation

```bash
npm install
```

## Running Locally

```bash
npm run dev
```

Opens at `http://localhost:5173`.

To build and preview a production bundle:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable presentational components (card, grid, badges, states, etc.)
├── hooks/            # usePokemonExplorer (list/search/filter/sort), useFavorites, useTheme, useDebounce
├── lib/               # Type→color map, formatting helpers, shared detail-fetch cache
├── pages/             # HomePage, PokemonDetailPage
├── services/          # pokemonApi.ts — all PokeAPI calls in one place
├── types/             # Shared TypeScript types for API shapes
├── App.tsx
└── main.tsx
```

## Challenges Faced

- **Type data isn't in the list endpoint.** PokeAPI's `/pokemon` listing only returns name and URL — no type info — but each card needs to show type badges and use type-based styling. Rather than pre-fetching every visible Pokemon's detail up front (which would block the whole grid on one slow request), each card independently fetches and caches its own detail, so cards render their skeleton first and "pop in" as their data resolves.
- **Filtering by type returns every member of that type in one response**, unlike the paginated `/pokemon` listing. To keep the "Load More" pattern consistent across both browse and filtered modes, type-filtered results are paginated client-side over the full member list instead of re-fetching from the API each time.
- **Designing away from the generic "AI-app" look.** Settled on a Pokedex-device metaphor (chrome shell + screen cards + segmented LED stat meters) instead of a default dark-mode-plus-one-accent theme, to give the app its own identity while still leaning on the source material.

## Future Improvements

- Sort by individual base stats (Attack, Speed, HP), which would need stats pre-fetched for the whole visible set
- A side-by-side Pokemon comparison view
- Evolution chain display in the detail view
- Move detail tooltips (power, type, accuracy) on hover
