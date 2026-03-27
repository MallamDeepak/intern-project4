import { Link } from 'react-router-dom';

const ServicesGrid = ({ onOpenElig }) => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4 block">Our core solutions</span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-slate-800 mb-6">Comprehensive Support for Your Global Ambitions</h2>
          <p className="text-slate-600">From initial counseling to landing your first job post-graduation, our ecosystem of services ensures you're never alone on this journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1: Study Abroad */}
          <div className="group bg-slate-50 border border-slate-200 hover:border-blue-500 hover:shadow-2xl rounded-2xl p-8 transition-all duration-300">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
              🌍
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Study Abroad</h3>
            <p className="text-slate-600 mb-6 line-clamp-3">Navigate international university admissions with personalized counseling tailored to your unique profile & goals.</p>
            <Link to="/study-abroad" className="inline-flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
              Explore Countries <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>

          {/* Card 2: Scholarship */}
          <div className="group bg-blue-600 text-white hover:shadow-2xl rounded-2xl p-8 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2" />
            <div className="w-14 h-14 bg-white/20 text-white rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
              💰
            </div>
            <h3 className="text-xl font-bold mb-3">Scholarships Hub</h3>
            <p className="text-blue-100 mb-6 line-clamp-3">Discover and apply for exclusive financial aid packages worth up to ₹1,00,000 for top-tier universities globally.</p>
            <button onClick={onOpenElig} className="inline-flex items-center text-white font-semibold group-hover:text-blue-100">
              Check Eligibility <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </button>
          </div>

          {/* Card 3: Exams */}
          <div className="group bg-slate-50 flex flex-col border border-slate-200 hover:border-indigo-500 hover:shadow-2xl rounded-2xl p-8 transition-all duration-300">
            <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
              📝
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Exam Preparation</h3>
            <p className="text-slate-600 mb-6 line-clamp-3">Access free study material and premium intensive mock sessions for IELTS, TOEFL, GRE, PTE, and Duolingo.</p>
            <Link to="/exams" className="mt-auto inline-flex items-center text-indigo-600 font-semibold group-hover:text-indigo-700">
              Start Preparation <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
