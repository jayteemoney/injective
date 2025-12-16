const SpeedCard = () => {
  const metrics = [
    {
      value: "<1s",
      label: "Block Finality",
      description: "Transactions confirm in under a second",
      gradient: "from-green-400 to-emerald-600"
    },
    {
      value: "$0.01",
      label: "Transaction Fees",
      description: "Ultra-low costs for all operations",
      gradient: "from-blue-400 to-blue-600"
    },
    {
      value: "10,000+",
      label: "TPS",
      description: "High throughput for peak demand",
      gradient: "from-purple-400 to-purple-600"
    }
  ];

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="bg-linear-to-br from-indigo-900 via-blue-800 to-blue-900 rounded-2xl p-6 sm:p-10 text-white shadow-2xl hover:shadow-3xl transition-all duration-500">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Network Performance
            </h2>
            <p className="text-lg sm:text-xl text-blue-200">
              Why speed is Injective's superpower
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8 mb-8 sm:mb-10">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/20 hover:bg-white/20 hover:scale-105 hover:-translate-y-1 transition-all duration-500"
              >
                <div className={`text-4xl sm:text-5xl font-bold mb-2 bg-linear-to-r ${metric.gradient} bg-clip-text text-transparent`}>
                  {metric.value}
                </div>
                <div className="text-lg sm:text-xl font-semibold mb-2">
                  {metric.label}
                </div>
                <div className="text-xs sm:text-sm text-blue-200">
                  {metric.description}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <h3 className="text-xl sm:text-2xl font-semibold mb-4 flex items-center gap-2">
              <span>📈</span> Why This Matters
            </h3>
            <div className="space-y-3 text-blue-100">
              <p className="flex items-start gap-2 text-sm sm:text-base">
                <span className="text-green-400 font-bold mt-1">→</span>
                <span><strong>Real-time trading:</strong> Execute trades at lightning speed without missing opportunities</span>
              </p>
              <p className="flex items-start gap-2 text-sm sm:text-base">
                <span className="text-blue-400 font-bold mt-1">→</span>
                <span><strong>Affordable for everyone:</strong> Low fees mean you can experiment and learn without breaking the bank</span>
              </p>
              <p className="flex items-start gap-2 text-sm sm:text-base">
                <span className="text-purple-400 font-bold mt-1">→</span>
                <span><strong>Scalable infrastructure:</strong> The network handles high traffic smoothly, even during market volatility</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpeedCard;
