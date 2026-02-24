// Responsive Job Card - Day 12
function JobCard({ job }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3 sm:mb-4">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 flex-1">{job.title}</h3>
        <span className="px-3 py-1 bg-primary-100 text-primary-700 text-xs sm:text-sm font-semibold rounded-full w-fit">{job.type}</span>
      </div>
      <p className="text-primary-600 font-semibold mb-3 text-sm sm:text-base">🏢 {job.company}</p>
      <div className="space-y-2 mb-4 text-gray-600 text-sm sm:text-base flex-grow">
        <p>📍 {job.location}</p>
        <p>💰 {job.salary}</p>
        <p>💼 {job.experience}</p>
      </div>
      <button className="w-full px-4 py-2 sm:py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors text-sm sm:text-base mt-auto">
        Apply Now
      </button>
    </div>
  );
}

export default JobCard;
