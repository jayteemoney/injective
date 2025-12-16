const Hero = () => {
  return (
    <div className="bg-linear-to-br from-blue-900 via-indigo-900 to-gray-900 text-white py-16 sm:py-20 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 animate-fade-in-down">
          Welcome to Injective
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-4 text-blue-200 animate-fade-in">
          A Lightning-Fast Blockchain for Decentralized Finance
        </p>
        <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto px-4 animate-fade-in-up">
          Built for speed, designed for the future of finance
        </p>
      </div>
    </div>
  );
};

export default Hero;
