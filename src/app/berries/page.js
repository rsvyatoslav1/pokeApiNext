import { Header } from "../../../widgets/header";

async function getBerries() {
  const res = await fetch("https://pokeapi.co/api/v2/berry?limit=50", {
    cache: "no-store",
  });
  const data = await res.json();

  const detailedBerries = await Promise.all(
    data.results.map(async (berry) => {
      const detailsRes = await fetch(berry.url, {
        cache: "no-store",
      });
      const details = await detailsRes.json();

      const itemRes = await fetch(details.item.url, {
        cache: "no-store",
      });
      const item = await itemRes.json();

      return {
        id: details.id,
        name: details.name,
        image: item.sprites.default,
        firmness: details.firmness.name,
        size: details.size,
        growth_time: details.growth_time,
      };
    }),
  );

  return detailedBerries;
}

export default async function BerriesPage() {
  const berries = await getBerries();

  return (
    <div>
      <Header />
      <div className="container mx-auto px-4 mt-[45px] mb-[50px]">
        <h1 className="text-[30px] font-bold mb-4 text-center text-[#263238]">
          Berries
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {berries.map((berry) => (
            <div
              key={berry.id}
              className="bg-[#263238] shadow-md text-white border rounded-xl p-4 hover:shadow-lg transition duration-300 ease-out hover:scale-105"
            >
              <img
                src={berry.image}
                alt={berry.name}
                className="mx-auto w-[50px] mb-2"
              />
              <h2 className="text-lg font-semibold capitalize text-center">
                {berry.name}
              </h2>
              <p className="text-sm text-[#e6e6e6] text-center">
                firmness: {berry.firmness}
              </p>
              <p className="text-sm text-[#e6e6e6] text-center">
                size: {berry.size}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
