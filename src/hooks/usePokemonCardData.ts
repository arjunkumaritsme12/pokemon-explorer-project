import { useQuery } from '@tanstack/react-query';
import { fetchPokemonDetail } from '../services/pokemonApi';

export function usePokemonCardData(name: string) {
  const { data: detail, isError: failed } = useQuery({
    queryKey: ['pokemon-detail', name],
    queryFn: () => fetchPokemonDetail(name),
    staleTime: 1000 * 60 * 60, // Cache heavily
  });

  return { detail, failed };
}
