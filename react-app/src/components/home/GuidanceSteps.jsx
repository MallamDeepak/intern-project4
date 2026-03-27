import { useState } from 'react';

const GuidanceSteps = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { title: "1. Right Research", icon: "🔍", text: "Finding the perfect university requires understanding your long-term goals. We analyze 500+ global programs to shortlist the 'right fit' based on academics, budget, and post-study opportunities." },
    { title: "2. Free Consultation", icon: "💬", text: "Have a one-on-one session with our senior advisors. We map out a bespoke roadmap detailing everything from timeline planning to financial requirements." },
    { title: "3. Application", icon: "📝", text: "Crafting a compelling narrative is key. Our experts help write SOPs, structure resumes, and handle the A-Z of the rigorous application documentation." },
    { title: "4. Financial Support", icon: "🏦", text: "We assist in securing transparent education loans with preferential rates through our partner banking network, alongside applying for institutional scholarships." },
    { title: "5. English Proficiency", icon: "🗣", text: "Get access to specialized coaching and exclusive mock tests for IELTS, PTE, and TOEFL to ensure you meet the strict language criteria of elite institutions." },
    { title: "6. Getting Accepted", icon: "🎉", text: "Once the offer letters arrive, we guide you through evaluating your options, understanding the conditions, and accepting the best possible offer." },
    { title: "7. Student Visa", icon: "🛂", text: "Our immigration experts ensure flawless visa documentation, conduct intensive mock interviews, and maintain a 98% success rate for swift approvals." },
    { title: "8. Live Your Dream", icon: "✈️", text: "Pre-departure briefings, flight bookings, accommodation setup, and connecting you with alumni networks to ensure a smooth transition abroad." }
  ];

  return (
    <section className="py-20 bg-slate-50 overflow-hidden relative">
      <div className="container mx-auto px-6 max-w-7xl">
         <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
             
             {/* Left - Tabs */}
             <div className="w-full lg:w-5/12">
                <span className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-3 block">Methodology</span>
                <h2 className="text-3xl md:text-5xl font-bold font-serif text-slate-800 mb-8">8 Steps to Success</h2>
                
                <div className="space-y-2 relative border-l-2 border-slate-200 ml-4">
                   {tabs.map((tab, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setActiveTab(idx)}
                        className={`w-full text-left pl-6 py-4 relative transition-all group ${activeTab === idx ? 'text-blue-600 font-semibold' : 'text-slate-500 hover:text-slate-800'}`}
                      >
                         <div className={`absolute top-1/2 -translate-y-1/2 -left-[9px] w-4 h-4 rounded-full border-4 border-white transition-colors ${activeTab === idx ? 'bg-blue-600' : 'bg-slate-300 group-hover:bg-slate-400'}`} />
                         {tab.title}
                      </button>
                   ))}
                </div>
             </div>

             {/* Right - Content */}
             <div className="w-full lg:w-7/12 sticky top-32">
                 <div className="bg-white rounded-3xl p-10 shadow-2xl border border-slate-100 min-h-[400px] flex flex-col justify-center animate-fade-in-up transition-all" key={activeTab}>
                    <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-4xl mb-8">
                       {tabs[activeTab].icon}
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-6">{tabs[activeTab].title}</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                       {tabs[activeTab].text}
                    </p>
                 </div>
             </div>

         </div>
      </div>
    </section>
  );
};

export default GuidanceSteps;
