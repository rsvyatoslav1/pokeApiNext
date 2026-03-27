"use client";

import { useState } from "react";
import { Button, CardRandom } from "../shared/ui";

export const Random = ({ pokemons = [] }) => {
  const [selected, setSelected] = useState(null);
  const pickRandom = () => {
    if (pokemons.length > 0) {
      const random = pokemons[Math.floor(Math.random() * pokemons.length)];
      setSelected(random);
    }
  };

  return (
    <div className="bg-[#ef5350] p-[20px] m-[30px] rounded-lg">
      <div className="flex justify-center items-center mt-10 mb-10 text-2xl">
        <h2 className="text-[30px] font-bold cursor-default text-[#feca1b]">
          Случайный покемон
        </h2>
      </div>
      <div className="flex justify-center items-center gap-30 mt-10 mb-10">
        <Button onClick={pickRandom} disabled={pokemons.length === 0}>
          Нажми на меня
        </Button>

        {selected && (
          <CardRandom
            key={selected.id}
            name={selected.name}
            image={selected.image}
            description={selected.description}
          />
        )}
      </div>
    </div>
  );
};
