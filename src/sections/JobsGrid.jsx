// Responsive Jobs Grid - Day 12
import JobCard from '../components/JobCard';

function JobsGrid() {
  const jobs = [
    { title: "Frontend Developer", company: "Tech Solutions Kochi", location: "Kochi", salary: "₹45k-60k", experience: "2-3 years", type: "Full Time" },
    { title: "Backend Developer", company: "Code Labs Trivandrum", location: "Trivandrum", salary: "₹50k-70k", experience: "3-5 years", type: "Full Time" },
    { title: "UI/UX Designer", company: "Creative Studio Calicut", location: "Calicut", salary: "₹35k-50k", experience: "1-2 years", type: "Remote" },
    { title: "React Developer", company: "Web Masters Kochi", location: "Kochi", salary: "₹48k-65k", experience: "2-4 years", type: "Remote" },
    { title: "Python Developer", company: "Data Tech Trivandrum", location: "Trivandrum", salary: "₹42k-58k", experience: "2-3 years", type: "Full Time" },
    { title: "DevOps Engineer", company: "Cloud Systems Calicut", location: "Calicut", salary: "₹60k-80k", experience: "3-5 years", type: "Full Time" }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-12 px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Popular Jobs in Kerala
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Start your career with top companies
          </p>
        </div>

        {/* Responsive Grid: 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 px-4">
          {jobs.map((job, index) => (
            <JobCard key={index} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default JobsGrid;
