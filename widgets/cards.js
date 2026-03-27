import { Card } from "../shared/ui";

export const Cards = ({ pokemons }) => {
  return (
    <div className="flex flex-wrap justify-center items-center gap-3">
      {pokemons.map((pokemon) => (
        <Card
          key={pokemon.id}
          name={pokemon.name}
          image={pokemon.image}
          description={pokemon.description}
        />
      ))}
    </div>
  );
};
