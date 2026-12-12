import Image from "next/image";
import {
  extractPokemonId,
  getPokemonArtworkUrl,
  getPokemonList,
} from "@/lib/pokeapi";


export default async function HomePage() {
  const pokemons = await getPokemonList(24, 0);

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-3xl font-bold tracking-tight">
          Pokédex Next.js
        </h1>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {pokemons.map((pokemon) => {
            const id = extractPokemonId(pokemon.url);
            const artworkUrl = getPokemonArtworkUrl(id);

            return (
              <article
                key={pokemon.name}
                className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900 p-4 transition hover:border-slate-600"
              >
                <span className="self-start text-xs text-slate-400">
                  #{id.padStart(3, "0")}
                </span>
                <Image
                  src={artworkUrl}
                  alt={pokemon.name}
                  width={120}
                  height={120}
                  className="my-2 h-28 w-28 object-contain"
                />
                <h2 className="mt-1 font-semibold capitalize">
                  {pokemon.name}
                </h2>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
