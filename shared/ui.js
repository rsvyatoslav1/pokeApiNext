export const Card = ({ name, image, description }) => {
  return (
    <div className="w-90 h-70 bg-[#263238] shadow-md text-white p-5 rounded-xl transition-transform duration-300 ease-out hover:scale-105">
      <h2 className="text-[20px] font-bold cursor-default">{name}</h2>
      <img src={image} alt={name} className="w-35 h-35" />
      <p className="text-[15px] text-[#e6e6e6] cursor-default">{description}</p>
    </div>
  );
};
export const CardRandom = ({ name, image, description }) => {
  return (
    <div className="w-90 h-70 bg-[#263238] shadow-md text-white p-5 rounded-xl transition-transform duration-300 ease-out hover:scale-105">
      <div className="text-center">
        <img src={image} alt={name} className="w-35 h-35 mx-auto" />
        <h2 className="mt-3 text-2xl font-bold capitalize">{name}</h2>
      </div>
      <p className="text-[15px] text-[#e6e6e6] cursor-default">{description}</p>
    </div>
  );
};

export const Button = ({ onClick, children, disabled = false }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="py-3 px-6 bg-[#feca1b] transition-bg duration-300 ease-out text-[#263238] hover:bg-[#263238] hover:text-[#feca1b] font-bold rounded-full"
    >
      {children}
    </button>
  );
};
