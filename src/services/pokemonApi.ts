import type {
  PokemonDetail,
  PokemonListEntry,
  PokemonListResponse,
  TypeListResponse,
} from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function idFromUrl(url: string): number {
  const match = url.match(/\/(\d+)\/?$/);
  return match ? Number(match[1]) : 0;
}

async function request<T>(url: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    throw new ApiError('network');
  }
  if (!response.ok) {
    throw new ApiError(response.status === 404 ? 'not-found' : 'request-failed', response.status);
  }
  try {
    return (await response.json()) as T;
  } catch {
    throw new ApiError('bad-response');
  }
}

export async function fetchPokemonPage(
  limit: number,
  offset: number,
): Promise<{ entries: PokemonListEntry[]; hasMore: boolean; total: number }> {
  const data = await request<PokemonListResponse>(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`,
  );
  return {
    entries: data.results.map((r) => ({ name: r.name, url: r.url, id: idFromUrl(r.url) })),
    hasMore: Boolean(data.next),
    total: data.count,
  };
}

export async function fetchPokemonDetail(nameOrId: string | number): Promise<PokemonDetail> {
  return request<PokemonDetail>(`${BASE_URL}/pokemon/${String(nameOrId).toLowerCase().trim()}`);
}

export async function fetchTypeList(): Promise<string[]> {
  const data = await request<TypeListResponse>(`${BASE_URL}/type`);
  const exclude = new Set(['unknown', 'shadow']);
  return data.results.map((r) => r.name).filter((n) => !exclude.has(n));
}

export async function fetchPokemonByType(type: string): Promise<PokemonListEntry[]> {
  const data = await request<{ pokemon: { pokemon: { name: string; url: string } }[] }>(
    `${BASE_URL}/type/${type}`,
  );
  return data.pokemon.map(({ pokemon }) => ({
    name: pokemon.name,
    url: pokemon.url,
    id: idFromUrl(pokemon.url),
  }));
}
