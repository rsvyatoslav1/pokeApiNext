import { Header } from "../../widgets/header";
import { Random } from "../../widgets/random";
import { Search } from "../../widgets/search";
import { Compare } from "../../widgets/compare";
import { Evolution } from "../../widgets/evolution";

async function getPokemons() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20", {
    cache: "no-store",
  });
  const data = await res.json();

  const detailedPokemons = await Promise.all(
    data.results.map(async (pokemon) => {
      const detailsRes = await fetch(pokemon.url, {
        cache: "no-store",
      });
      const details = await detailsRes.json();

      const speciesRes = await fetch(
        `https://pokeapi.co/api/v2/pokemon-species/${details.id}`,
        {
          cache: "no-store",
        },
      );
      const species = await speciesRes.json();

      const description = species.flavor_text_entries.find(
        (e) => e.language.name === "en",
      )?.flavor_text;

      return {
        id: details.id,
        name: details.name,
        image: details.sprites.front_default,
        description: description?.replace(/[\n\f]/g, " "),
      };
    }),
  );

  return detailedPokemons;
}

export default async function Home() {
  const pokemons = await getPokemons();

  return (
    <div>
      <header className="mb-10">
        <Header />
      </header>
      <main className="">
        <Search pokemons={pokemons} />
        <Random pokemons={pokemons || []} />
        <Compare />
        <Evolution pokemons={pokemons} />
      </main>
    </div>
  );
}
