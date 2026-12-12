import { cacheLife } from "next/cache";

export interface PokemonListItem {
  name: string;
  url: string;
}

interface PokeApiListResponse {
  results: PokemonListItem[];
}

export function extractPokemonId(url: string): string {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? "1";
}

export function getPokemonArtworkUrl(id: string): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export async function getPokemonList(
  limit = 24,
  offset = 0
): Promise<PokemonListItem[]> {
  "use cache";
  cacheLife("days");

  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
  );

  if (!response.ok) {
    throw new Error(`Erreur PokéAPI : ${response.status}`);
  }

  const data: PokeApiListResponse = await response.json();
  return data.results;
}
