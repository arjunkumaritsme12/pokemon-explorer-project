import { fetchPokemonDetail } from '../services/pokemonApi';
import type { PokemonDetail } from '../types/pokemon';

const cache = new Map<string, Promise<PokemonDetail>>();

export function getPokemonDetail(nameOrId: string | number): Promise<PokemonDetail> {
  const key = String(nameOrId).toLowerCase().trim();
  let inflight = cache.get(key);
  if (!inflight) {
    inflight = fetchPokemonDetail(key).catch((err) => {
      cache.delete(key); // don't cache failures — allow retry
      throw err;
    });
    cache.set(key, inflight);
  }
  return inflight;
}

export function officialArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}
