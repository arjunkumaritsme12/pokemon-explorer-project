import { useQuery } from '@tanstack/react-query';
import { fetchTypeList } from '../services/pokemonApi';

export function usePokemonTypes() {
  const { data: types } = useQuery({
    queryKey: ['pokemon-types'],
    queryFn: fetchTypeList,
    staleTime: 1000 * 60 * 60 * 24, // Cache for 24h
  });

  return types ?? [];
}
