import { Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { ThemeToggle } from './components/ThemeToggle';
import { useFavorites } from './hooks/useFavorites';
import { useTheme } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';
import { PokemonDetailPage } from './pages/PokemonDetailPage';

function App() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[color:var(--color-shell)]">
      <div className="relative">
        <Header favoriteCount={favorites.size} />
        <div className="absolute right-4 top-4 sm:right-6">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </div>
      <main>
        <Routes>
          <Route path="/" element={<HomePage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />} />
          <Route
            path="/pokemon/:name"
            element={<PokemonDetailPage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
          />
        </Routes>
      </main>
      <footer className="mx-auto max-w-6xl px-4 py-8 text-center text-xs text-[color:var(--color-muted)] sm:px-6">
        Built with the <span className="font-semibold">PokeAPI</span>. Not affiliated with Nintendo, Game Freak, or The Pokemon Company.
      </footer>
    </div>
  );
}

export default App;
