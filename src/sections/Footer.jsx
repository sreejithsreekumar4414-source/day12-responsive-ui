// Responsive Footer - Day 12
function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 sm:py-12">
      <div className="container-custom">
        {/* Grid: 1 col mobile, 2 col small tablet, 4 col desktop */}
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8 px-4">
          <div className="xs:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">💼</span>
              <span className="text-lg sm:text-xl font-bold">Kerala Jobs</span>
            </div>
            <p className="text-sm sm:text-base text-gray-400">Dream job in Kerala</p>
          </div>
          <div>
            <h4 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Job Seekers</h4>
            <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
              <li><a href="#" className="hover:text-white transition-colors">Browse Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Career Tips</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Employers</h4>
            <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
              <li><a href="#" className="hover:text-white transition-colors">Post Job</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Contact</h4>
            <p className="text-gray-400 text-sm sm:text-base mb-2">📧 hello@keralajobs.com</p>
            <p className="text-gray-400 text-sm sm:text-base">📱 +91 98765 43210</p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center text-gray-400 px-4">
          <p className="text-sm sm:text-base">&copy; 2026 Kerala Jobs - Day 12 by Sreejith</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
