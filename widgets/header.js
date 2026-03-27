import Link from "next/link";

export const Header = () => {
  return (
    <div className="w-full p-[40px] h-17.5 bg-[#ef5350] flex justify-between items-center shadow-md">
      <h1 className="text-[#feca1b] text-[30px] font-bold uppercase cursor-default">
        Pokemons
      </h1>
      <div className="flex gap-[30px]">
        <Link
          href="/"
          className="text-[#feca1b] font-bold text-[20px] transition-text duration-300 ease-out hover:text-[#ffffff]"
        >
          Pokemons
        </Link>
        <Link
          href="/berries"
          className="text-[#feca1b] font-bold text-[20px] transition-text duration-300 ease-out hover:text-[#ffffff]"
        >
          Berries
        </Link>
      </div>
    </div>
  );
};
