// Responsive Hero - Day 12
function Hero() {
  return (
    <section className="pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 lg:pb-20 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="container-custom">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 px-4">
            Find Your Dream Job in <span className="text-primary-600">Kerala</span> 🌴
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
            Connect with top companies across Kochi, Trivandrum, Calicut & Thrissur
          </p>
          
          {/* CTA Buttons - Responsive */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 mb-8 sm:mb-12">
            <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-all text-base sm:text-lg shadow-lg">
              Browse Jobs
            </button>
            <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-all text-base sm:text-lg">
              Post a Job
            </button>
          </div>

          {/* Stats - Responsive Grid */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-2xl mx-auto px-4">
            <div className="bg-white rounded-lg p-3 sm:p-4 lg:p-6 shadow-md">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-600">500+</p>
              <p className="text-xs sm:text-sm lg:text-base text-gray-600 mt-1">Jobs</p>
            </div>
            <div className="bg-white rounded-lg p-3 sm:p-4 lg:p-6 shadow-md">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-600">100+</p>
              <p className="text-xs sm:text-sm lg:text-base text-gray-600 mt-1">Companies</p>
            </div>
            <div className="bg-white rounded-lg p-3 sm:p-4 lg:p-6 shadow-md">
              <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-600">10K+</p>
              <p className="text-xs sm:text-sm lg:text-base text-gray-600 mt-1">Seekers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
