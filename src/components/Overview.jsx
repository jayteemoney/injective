const Overview = () => {
  const features = [
    {
      title: "What is Injective?",
      description: "Injective is a high-performance blockchain specifically built for decentralized finance (DeFi). Think of it as a super-fast highway designed exclusively for financial applications.",
      icon: "💡",
      gradient: "from-cyan-50 to-teal-100"
    },
    {
      title: "Why Speed Matters",
      description: "In finance, milliseconds count. Injective processes transactions in under a second with near-zero fees, making it ideal for trading, lending, and other financial operations where timing is critical.",
      icon: "⚡",
      gradient: "from-amber-50 to-orange-100"
    },
    {
      title: "Built Different",
      description: "Unlike general-purpose blockchains, Injective is purpose-built for finance. It uses a Cosmos-based architecture with a unique consensus mechanism that prioritizes speed and security.",
      icon: "🏗️",
      gradient: "from-violet-50 to-purple-100"
    },
    {
      title: "For Builders & Users",
      description: "Whether you're building the next DeFi app or just using decentralized exchanges, Injective provides a smooth, fast experience without the high gas fees you'd find on other chains.",
      icon: "🚀",
      gradient: "from-rose-50 to-pink-100"
    }
  ];

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 bg-linear-to-br from-gray-50 to-slate-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-800">
          Understanding Injective Ecosystem
        </h2>
        <p className="text-center text-gray-600 mb-8 sm:mb-12 text-base sm:text-lg max-w-3xl mx-auto px-4">
          A beginner-friendly introduction to what makes Injective special
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-linear-to-br ${feature.gradient} p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2`}
            >
              <div className="text-3xl sm:text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-gray-800">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;
