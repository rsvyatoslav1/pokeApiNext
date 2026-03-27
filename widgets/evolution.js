"use client";
import { useState } from "react";
import { CardRandom } from "../shared/ui";

export const Evolution = ({ pokemons }) => {
  const [pokemon, setPokemon] = useState(null);
  const [evolutionChain, setEvolutionChain] = useState([]);
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const searchPokemon = async (searchTerm) => {
    if (searchTerm.length < 2) return;
    const filtered = pokemons.filter((p) =>
      p.name.includes(searchTerm.toLowerCase()),
    );
    setSuggestions(filtered.slice(0, 5));
  };

  const getEvolutionChain = async (pokemonName) => {
    try {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
      );
      const data = await res.json();

      const speciesRes = await fetch(
        `https://pokeapi.co/api/v2/pokemon-species/${data.id}`,
      );
      const species = await speciesRes.json();

      const evolutionRes = await fetch(species.evolution_chain.url);
      const evolutionData = await evolutionRes.json();

      const chain = [];
      let current = evolutionData.chain;

      while (current) {
        const pokemonDetails = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${current.species.name}`,
        );
        const details = await pokemonDetails.json();

        chain.push({
          name: current.species.name,
          image: details.sprites.front_default,
          id: details.id,
        });

        current = current.evolves_to[0];
      }

      setEvolutionChain(chain);
      setPokemon({
        name: data.name,
        image: data.sprites.front_default,
      });
    } catch (error) {
      console.error("Error fetching evolution chain:", error);
    }
  };

  return (
    <div className="bg-[#ef5350] p-[20px] m-[30px] rounded-lg">
      <h2 className="text-[30px] font-bold cursor-default text-[#feca1b] mb-6 text-center">
        Эволюция покемонов
      </h2>

      <div className="max-w-md mx-auto relative">
        <input
          type="text"
          placeholder="Введите имя покемона..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            searchPokemon(e.target.value);
          }}
          className="w-full px-4 py-2 border border-[#feca1b] rounded-full focus:outline-none bg-[#feca1b]"
        />
        {suggestions.length > 0 && (
          <div className="absolute z-10 w-full bg-[#ffffff] border rounded-lg mt-1 shadow-lg">
            {suggestions.map((s) => (
              <div
                key={s.id}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => {
                  setSearch(s.name);
                  getEvolutionChain(s.name);
                  setSuggestions([]);
                }}
              >
                {s.name.toUpperCase()}
              </div>
            ))}
          </div>
        )}
      </div>

      {evolutionChain.length > 0 && (
        <div className="mt-8">
          <div className="flex justify-center items-center gap-4 flex-wrap">
            {evolutionChain.map((evo, index) => (
              <div key={evo.id} className="text-center">
                <div className="bg-[#263238] p-4 rounded-lg shadow">
                  <img
                    src={evo.image}
                    alt={evo.name}
                    className="w-24 h-24 mx-auto"
                  />
                  <p className="font-bold mt-2 text-white">
                    {evo.name.toUpperCase()}
                  </p>
                </div>
                {index < evolutionChain.length - 1 && (
                  <div className="text-2xl text-white mt-8">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
