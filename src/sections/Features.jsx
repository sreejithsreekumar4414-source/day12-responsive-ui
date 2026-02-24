// Responsive Features - Day 12
function Features() {
  const features = [
    { icon: "🔍", title: "Smart Search", desc: "Find perfect jobs" },
    { icon: "⚡", title: "Quick Apply", desc: "Apply instantly" },
    { icon: "🎯", title: "AI Match", desc: "Best recommendations" },
    { icon: "💼", title: "Top Companies", desc: "Kerala's best" },
    { icon: "📱", title: "Mobile App", desc: "Search anywhere" },
    { icon: "🔔", title: "Job Alerts", desc: "Never miss out" }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-12 px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Why Choose Kerala Jobs?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need for your career
          </p>
        </div>

        {/* Responsive Grid: 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 px-4">
          {features.map((feature, index) => (
            <div key={index} className="p-4 sm:p-6 border border-gray-200 rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center sm:text-left">
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{feature.icon}</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm sm:text-base text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
