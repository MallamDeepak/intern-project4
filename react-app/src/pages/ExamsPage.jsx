import { handleWhatsAppRedirect } from '../utils/whatsapp';
import { APP_DATA } from '../data/appData';

const ExamsPage = () => {
  const { free, paid } = APP_DATA.exams;

  return (
    <div className="flex flex-col animate-fade-in-up bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-slate-900 border-t-4 border-indigo-600 pt-20 pb-24 text-center px-6">
        <span className="text-indigo-400 font-bold uppercase tracking-widest text-sm mb-4 block">Test & Conquer</span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 font-serif">
          Expert-Led <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Preparation</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Unlock premium quality tests, study materials, and 1-on-1 mentorship to ace your international language and standardized exams.
        </p>
      </section>

      {/* Free Resources */}
      <section className="py-20 -mt-8 relative z-10 px-6 container mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold font-serif text-slate-800 mb-12 text-center">🎯 Free Resources Hub</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {free.filter(item => !item.isFeatured).map(exam => (
                <a 
                   key={exam.name}
                   href={exam.link}
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-400 transition-all duration-300 flex items-center justify-between"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            {exam.icon}
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900">{exam.name}</h3>
                            <p className="text-xs text-slate-500 font-medium">{exam.desc}</p>
                        </div>
                    </div>
                </a>
            ))}
        </div>

        {/* Featured Card */}
        {free.find(item => item.isFeatured) && (() => {
            const feat = free.find(item => item.isFeatured);
            return (
              <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 lg:p-12 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl" />
                 
                 <div className="max-w-xl relative z-10 mb-8 md:mb-0">
                    <span className="bg-purple-800/50 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-purple-200 border border-purple-500/30 inline-block mb-4">
                        Recommended
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold mb-3">{feat.name}</h3>
                    <p className="text-indigo-100 text-lg mb-6">{feat.desc}</p>
                    <ul className="space-y-3 mb-8">
                       {feat.points.map(pt => (
                           <li key={pt} className="flex items-center gap-3 text-sm text-indigo-50 font-medium">
                               <span className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center text-xs">✓</span> {pt}
                           </li>
                       ))}
                    </ul>
                    <div className="flex flex-col sm:flex-row gap-4">
                        {feat.buttons.map(btn => (
                           <button 
                             key={btn.text}
                             onClick={() => handleWhatsAppRedirect(btn.text)}
                             className="bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-slate-50 hover:shadow-lg transition-all"
                           >
                              {btn.text}
                           </button>
                        ))}
                    </div>
                 </div>
                 
                 <div className="relative z-10 w-48 h-48 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex flex-col items-center justify-center shadow-inner hidden md:flex animate-float">
                    <span className="text-6xl mb-2">{feat.icon}</span>
                    <span className="text-sm font-bold text-indigo-100 uppercase tracking-widest leading-none">Apply Now</span>
                 </div>
              </div>
            );
        })()}
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
           <div className="text-center mb-16 max-w-3xl mx-auto">
             <h2 className="text-3xl md:text-5xl font-bold font-serif text-slate-800 mb-6">Premium Live Classes</h2>
             <p className="text-slate-600 text-lg">Intensive mentoring and strategies for absolute mastery.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {paid.map((plan, i) => (
                  <div key={i} className={`relative bg-white rounded-3xl border-2 transition-all duration-300 hover:-translate-y-2 flex flex-col flex-1 p-8 shadow-sm hover:shadow-2xl ${plan.isPopular ? 'border-amber-400 shadow-amber-100' : 'border-slate-100 mb-6 mt-6 hover:border-slate-300'}`}>
                      {plan.isPopular && (
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-400 text-amber-900 font-bold text-xs uppercase tracking-wider py-1.5 px-4 rounded-full shadow-md z-10 whitespace-nowrap">
                              Most Popular
                          </div>
                      )}
                      
                      <div className="mb-8">
                         <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 inline-block" style={{ color: plan.color, backgroundColor: `${plan.color}15` }}>
                            {plan.urgentBadge}
                         </span>
                         <h3 className="text-2xl font-black text-slate-800 mb-1">{plan.name}</h3>
                         <p className="text-sm text-slate-500 font-medium mb-6">{plan.tag}</p>
                         
                         <div className="flex items-end gap-2 mb-2">
                             <span className="text-4xl font-black text-slate-900 leading-none">{plan.price}</span>
                             <span className="text-sm text-slate-400 line-through leading-relaxed">{plan.originalPrice}</span>
                         </div>
                         <p className="text-xs font-bold" style={{ color: plan.color }}>{plan.saveLabel}</p>
                      </div>

                      <div className="flex-grow space-y-4 mb-8">
                         {plan.features.map(f => (
                             <div key={f.text} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                                 <svg className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: plan.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                 </svg>
                                 <span>{f.text} {f.highlight && <span className="ml-1 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800 uppercase tracking-widest">{f.highlight}</span>}</span>
                             </div>
                         ))}
                      </div>

                      <div className="border-t border-slate-100 pt-6 mb-8 mt-auto">
                         <h4 className="text-sm font-bold text-slate-800 mb-3 uppercase tracking-wider">Free Bonuses</h4>
                         <ul className="space-y-2">
                            {plan.bonuses.map(b => (
                                <li key={b} className="text-xs font-medium text-slate-500">{b}</li>
                            ))}
                         </ul>
                      </div>

                      <button 
                        onClick={() => handleWhatsAppRedirect(`I want to buy the ${plan.name} for ${plan.price}`)}
                        className={`w-full py-4 rounded-xl font-bold transition-all text-white hover:opacity-90 active:scale-95 shadow-lg`}
                        style={{ backgroundColor: plan.color, boxShadow: `0 10px 25px -5px ${plan.color}40` }}
                      >
                         {plan.btnText} &rarr;
                      </button>
                      <p className="text-center text-[11px] font-semibold text-slate-400 mt-4 uppercase tracking-widest">{plan.duration}</p>
                  </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default ExamsPage;
