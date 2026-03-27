"use client";
import { useState } from "react";
import { Card } from "../shared/ui";

export const Search = ({ pokemons }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [filteredPokemons, setFilteredPokemons] = useState(pokemons);
  const [types, setTypes] = useState([]);

  useState(() => {
    const fetchTypes = async () => {
      const res = await fetch("https://pokeapi.co/api/v2/type");
      const data = await res.json();
      setTypes(data.results);
    };
    fetchTypes();
  }, []);

  const handleSearch = async () => {
    let filtered = pokemons;

    if (searchTerm) {
      filtered = filtered.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (selectedType) {
      const res = await fetch(`https://pokeapi.co/api/v2/type/${selectedType}`);
      const data = await res.json();
      const typePokemonNames = data.pokemon.map((p) => p.pokemon.name);
      filtered = filtered.filter((pokemon) =>
        typePokemonNames.includes(pokemon.name),
      );
    }

    setFilteredPokemons(filtered);
  };

  return (
    <div>
      <h2 className="text-[30px] font-bold mb-4 text-center text-[#263238]">
        Поиск покемонов
      </h2>
      <div className="flex gap-4 justify-center flex-wrap">
        <input
          type="text"
          placeholder="Введите имя покемона..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 border border-[#ef5350] rounded-full focus:outline-none"
        />

        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="px-4 py-2 border border-[#ef5350] rounded-full focus:outline-none"
        >
          <option value="">Все типы</option>
          {types.map((type) => (
            <option key={type.name} value={type.name}>
              {type.name.toUpperCase()}
            </option>
          ))}
        </select>

        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-[#ef5350] text-white rounded-full transition-bg duration-300 ease-out hover:bg-[#263238] cursor-pointer"
        >
          Найти
        </button>
      </div>

      <div className="mt-6">
        <p className="text-center text-gray-600 mb-4">
          Найдено покемонов: {filteredPokemons.length}
        </p>
        <div className="flex flex-wrap justify-center items-center gap-3">
          {filteredPokemons.slice(0, 20).map((pokemon) => (
            <Card
              key={pokemon.id}
              name={pokemon.name}
              image={pokemon.image}
              description={pokemon.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
