# Pokedex — Pokemon Explorer v2

A production-feeling Pokemon browser built for the Pipeline AI frontend assignment. Browse, search, filter, and dig into detailed stats for every Pokemon from the [PokeAPI](https://pokeapi.co/). 

In the v2 upgrade, we've completely overhauled the generic UI to deliver a handcrafted, premium physical Pokedex experience. This includes interactive 3D physics, a responsive 3D mesh artwork viewer, holographic card foils, and a robust data layer powered by TanStack Query.

## Features

- **Asymmetric Card-based homepage** — every card shows artwork, dex number, name, and type badges. Legendary and rare Pokémon break the uniform grid with an asymmetric featured layout.
- **Real 3D & Motion** — Hover over any Pokemon card to experience a mouse-tracking 3D parallax tilt effect (`framer-motion`). Page transitions and grid entrances are fully animated.
- **3D Pokemon Viewer** — The detail view (`/pokemon/:name`) replaces standard images with a fully 3D `<Canvas>` environment (`@react-three/fiber`) that features ambient lighting, particles, and a spinning Pokemon artwork mesh.
- **Pokemon Cries & Shiny Toggle** — Play the original game cry for each Pokémon, and seamlessly toggle between standard and shiny artwork variants.
- **Search by name** with a debounced input and clear, custom line-art empty states.
- **Type filter** across all 18 types, each with its own accent color.
- **Load More pagination** (also works while a type filter is active).
- **Detail view** — large artwork, height, weight, abilities, base stats as segmented meters, and a move list.
- **Robust Caching** — **TanStack Query** (React Query) handles infinite scrolling, request deduplication, and instantaneous caching across the app.
- **Error handling** — distinct states for network failures, unknown Pokemon, and unexpected API errors, featuring custom SVG illustrations.
- **Favorites** — heart any Pokemon with interactive spring physics, persisted in `localStorage`.
- **Dark / Light mode** toggle.
- **URL-based state** — search text, type filter, and the selected Pokemon are all reflected in the URL, making results shareable.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router v7
- TanStack Query (React Query)
- Framer Motion (animations & physics)
- React Three Fiber & Drei (3D viewer)

## API Used

[PokeAPI](https://pokeapi.co/) v2 — no authentication required.

- `GET /pokemon?limit=&offset=` — paginated listing
- `GET /pokemon/{name|id}` — full detail (stats, types, abilities, moves, sprites)
- `GET /type` — list of all types, for the filter dropdown
- `GET /type/{type}` — members of a given type
- Cries are fetched directly from the PokeAPI cries github repository.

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
├── components/       # Reusable presentational components (3D viewer, card, grid, badges, states, etc.)
├── hooks/            # usePokemonExplorer (infinite query), usePokemonCardData (query), useFavorites, useTheme
├── lib/              # Type→color map, formatting helpers
├── pages/            # HomePage, PokemonDetailPage
├── services/         # pokemonApi.ts — all PokeAPI calls in one place
├── types/            # Shared TypeScript types for API shapes
├── App.tsx           # AnimatePresence and Routes wrapper
└── main.tsx          # QueryClientProvider setup
```

## Future Improvements

- Sort by individual base stats (Attack, Speed, HP), which would need stats pre-fetched for the whole visible set
- A side-by-side Pokemon comparison view
- Evolution chain display in the detail view
- Move detail tooltips (power, type, accuracy) on hover
