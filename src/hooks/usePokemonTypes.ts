import { useEffect, useState } from 'react';
import { fetchTypeList } from '../services/pokemonApi';

export function usePokemonTypes() {
  const [types, setTypes] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetchTypeList()
      .then((list) => {
        if (!cancelled) setTypes(list);
      })
      .catch(() => {
        // Filter degrades to "All types" only — not critical to the page.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return types;
}
