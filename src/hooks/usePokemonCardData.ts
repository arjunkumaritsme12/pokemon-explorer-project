import { useEffect, useState } from 'react';
import { getPokemonDetail } from '../lib/detailCache';
import type { PokemonDetail } from '../types/pokemon';

export function usePokemonCardData(name: string) {
  const [detail, setDetail] = useState<PokemonDetail | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setDetail(null);
    setFailed(false);
    getPokemonDetail(name)
      .then((d) => {
        if (!cancelled) setDetail(d);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [name]);

  return { detail, failed };
}
