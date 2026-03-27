const StatsSection = () => {
    return (
      <section className="bg-slate-900 py-24 text-white relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full -translate-y-1/2" />
           <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-indigo-600/20 blur-[100px] rounded-full -translate-y-1/2" />
        </div>
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10 flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-800 border border-slate-800 rounded-3xl bg-slate-900/50 backdrop-blur-xl">
          
          <div className="p-12 md:p-16 flex-1 text-center group">
            <h3 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-br from-blue-400 to-indigo-400 bg-clip-text text-transparent transform group-hover:scale-110 transition-transform">1000+</h3>
            <p className="text-xl font-medium text-slate-300">Students Guided</p>
            <p className="text-sm text-slate-500 mt-2 font-light">Across 25+ global destinations</p>
          </div>
          
          <div className="p-12 md:p-16 flex-1 text-center group">
            <h3 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-br from-blue-400 to-indigo-400 bg-clip-text text-transparent transform group-hover:scale-110 transition-transform">25+</h3>
            <p className="text-xl font-medium text-slate-300">Countries Offered</p>
            <p className="text-sm text-slate-500 mt-2 font-light">USA, UK, Canada, Australia...</p>
          </div>
  
          <div className="p-12 md:p-16 flex-1 text-center group">
            <h3 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-br from-blue-400 to-indigo-400 bg-clip-text text-transparent transform group-hover:scale-110 transition-transform">98%</h3>
            <p className="text-xl font-medium text-slate-300">Visa Success Rate</p>
            <p className="text-sm text-slate-500 mt-2 font-light">End-to-end documentation</p>
          </div>
  
        </div>
      </section>
    );
  };
  
  export default StatsSection;
