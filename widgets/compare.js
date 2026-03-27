"use client";
import { useState } from "react";

export const Compare = () => {
  const [pokemon1, setPokemon1] = useState(null);
  const [pokemon2, setPokemon2] = useState(null);
  const [search1, setSearch1] = useState("");
  const [search2, setSearch2] = useState("");
  const [suggestions1, setSuggestions1] = useState([]);
  const [suggestions2, setSuggestions2] = useState([]);

  const searchPokemon = async (search, setSuggestions) => {
    if (search.length < 2) return;

    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=100`);
    const data = await res.json();
    const filtered = data.results.filter((p) =>
      p.name.includes(search.toLowerCase()),
    );
    setSuggestions(filtered.slice(0, 5));
  };

  const loadPokemon = async (name, setPokemon) => {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await res.json();

      const speciesRes = await fetch(
        `https://pokeapi.co/api/v2/pokemon-species/${data.id}`,
      );
      const species = await speciesRes.json();

      setPokemon({
        name: data.name,
        image: data.sprites.front_default,
        height: data.height / 10,
        weight: data.weight / 10,
        types: data.types.map((t) => t.type.name),
        stats: {
          hp: data.stats[0].base_stat,
          attack: data.stats[1].base_stat,
          defense: data.stats[2].base_stat,
          speed: data.stats[5].base_stat,
        },
      });
    } catch (error) {
      console.error("Pokemon not found");
    }
  };

  return (
    <div className="mb-14 p-6">
      <h2 className="text-[30px] font-bold text-[#263238] mb-6 text-center">
        Сравнение покемонов
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Первый покемон */}
        <div className=" p-4 rounded-lg shadow">
          <h3 className="text-lg font-bold mb-3 text-[#263238]">Покемон 1</h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Введите имя покемона..."
              value={search1}
              onChange={(e) => {
                setSearch1(e.target.value);
                searchPokemon(e.target.value, setSuggestions1);
              }}
              className="w-full px-4 py-2 border border-[text-[#263238] rounded-lg focus:outline-none"
            />
            {suggestions1.length > 0 && (
              <div className="absolute z-10 w-full bg-white border rounded-lg mt-1 shadow-lg">
                {suggestions1.map((s) => (
                  <div
                    key={s.name}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setSearch1(s.name);
                      loadPokemon(s.name, setPokemon1);
                      setSuggestions1([]);
                    }}
                  >
                    {s.name.toUpperCase()}
                  </div>
                ))}
              </div>
            )}
          </div>

          {pokemon1 && (
            <div className="mt-4 text-center">
              <img
                src={pokemon1.image}
                alt={pokemon1.name}
                className="mx-auto w-32 h-32"
              />
              <h3 className="text-xl font-bold mt-2">
                {pokemon1.name.toUpperCase()}
              </h3>
              <div className="mt-2">
                <p>Рост: {pokemon1.height} м</p>
                <p>Вес: {pokemon1.weight} кг</p>
                <p>Типы: {pokemon1.types.join(", ")}</p>
              </div>
            </div>
          )}
        </div>

        {/* Второй покемон */}
        <div className="p-4 rounded-lg shadow">
          <h3 className="text-lg font-bold mb-3 text-[#263238]">Покемон 2</h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Введите имя покемона..."
              value={search2}
              onChange={(e) => {
                setSearch2(e.target.value);
                searchPokemon(e.target.value, setSuggestions2);
              }}
              className="w-full px-4 py-2 border border-[text-[#263238] rounded-lg focus:outline-none"
            />
            {suggestions2.length > 0 && (
              <div className="absolute z-10 w-full bg-white border rounded-lg mt-1 shadow-lg">
                {suggestions2.map((s) => (
                  <div
                    key={s.name}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setSearch2(s.name);
                      loadPokemon(s.name, setPokemon2);
                      setSuggestions2([]);
                    }}
                  >
                    {s.name.toUpperCase()}
                  </div>
                ))}
              </div>
            )}
          </div>

          {pokemon2 && (
            <div className="mt-4 text-center">
              <img
                src={pokemon2.image}
                alt={pokemon2.name}
                className="mx-auto w-32 h-32"
              />
              <h3 className="text-xl font-bold mt-2">
                {pokemon2.name.toUpperCase()}
              </h3>
              <div className="mt-2">
                <p>Рост: {pokemon2.height} м</p>
                <p>Вес: {pokemon2.weight} кг</p>
                <p>Типы: {pokemon2.types.join(", ")}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {pokemon1 && pokemon2 && (
        <div className="mt-8">
          <h3 className="text-xl font-bold text-center mb-4">
            Сравнение характеристик
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {Object.keys(pokemon1.stats).map((stat) => (
              <div key={stat} className="bg-white p-3 rounded-lg">
                <p className="font-bold">{stat.toUpperCase()}</p>
                <div className="flex justify-between items-center mt-2">
                  <span>{pokemon1.stats[stat]}</span>
                  <div className="flex-1 mx-4 h-2 bg-gray-200 rounded">
                    <div
                      className="h-full bg-[#ef5350] rounded"
                      style={{
                        width: `${(pokemon1.stats[stat] / 255) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <span>{pokemon2.stats[stat]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
