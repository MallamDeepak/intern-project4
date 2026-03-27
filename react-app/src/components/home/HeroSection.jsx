import { Link } from 'react-router-dom';

const HeroSection = ({ onOpenIelts, onOpenElig }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50/50 py-16 md:py-24">
      {/* Decorative Blob */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-200/40 blur-[100px]" />
        <div className="absolute top-[60%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-200/40 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left pt-10">
            <button 
              onClick={onOpenIelts}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 shadow-sm text-sm font-semibold text-blue-700 hover:shadow-md transition-shadow mb-8 cursor-pointer group"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
              Get Your ₹18,000 IELTS Benefit 
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </button>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] mb-6 font-serif tracking-tight">
              Design Your Global <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Success Story
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Premium overseas education consultancy focusing on bespoke student pathways, scholarship strategies, and end-to-end concierge services.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button 
                onClick={onOpenElig}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-[0_8px_30px_rgb(37,99,235,0.2)] hover:shadow-[0_8px_30px_rgb(37,99,235,0.4)] transition-all hover:-translate-y-1 text-lg active:scale-95"
              >
                Are You Eligible?
              </button>
              
              <Link 
                to="/study-abroad"
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 hover:text-blue-600 font-bold border-2 border-slate-200 hover:border-blue-200 rounded-xl transition-all shadow-sm hover:shadow-md text-lg text-center"
              >
                Explore Colleges
              </Link>
            </div>
            
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-8 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xl font-bold">1k+</div>
                <span>Students<br/>Guided</span>
              </div>
              <div className="w-px h-10 bg-slate-300" />
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xl font-bold">98%</div>
                <span>Visa<br/>Success</span>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative animate-float">
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-indigo-200 rounded-3xl transform rotate-3 scale-105 blur-lg opacity-50" />
             <div className="relative rounded-3xl overflow-hidden border border-white/40 shadow-2xl bg-white p-2">
                <img 
                  src="/assets/banner1.png" 
                  alt="Students studying abroad" 
                  className="w-full h-auto object-cover rounded-2xl"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800";
                  }}
                />
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 border border-slate-100">
                  <span className="text-3xl">✈️</span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">25+ Countries</h4>
                    <p className="text-xs text-slate-500">Top Universities</p>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
