import { useState } from 'react';
import { handleWhatsAppRedirect } from '../utils/whatsapp';
import { APP_DATA } from '../data/appData';

const ServicesPage = () => {
  const { accommodation } = APP_DATA;
  const [flightData, setFlightData] = useState({ from: '', to: '', date: '' });
  const [loanData, setLoanData] = useState({ amount: '', purpose: 'Tuition Fee', phone: '' });

  const handleFlightSubmit = (e) => {
      e.preventDefault();
      handleWhatsAppRedirect(`Flight Booking Request:
From: ${flightData.from}
To: ${flightData.to}
Date: ${flightData.date}`);
  };

  const handleLoanSubmit = (e) => {
      e.preventDefault();
      handleWhatsAppRedirect(`Education Loan Inquiry:
Amount: ${loanData.amount}
Purpose: ${loanData.purpose}
Contact: ${loanData.phone}`);
  };

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen">
      
      {/* Header */}
      <section className="bg-slate-900 border-t-8 border-teal-500 pt-20 pb-24 text-center px-6 clip-path-polygon">
        <span className="text-teal-400 font-bold uppercase tracking-widest text-sm mb-4 block">Student Essentials</span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 font-serif">
          Your Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300">Concierge</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Beyond admissions. We handle the logistics of your academic journey. From securing premium housing to managing complex loan structures.
        </p>
      </section>

      {/* Travel & Finance Focus section */}
      <section className="py-20 -mt-16 relative z-10 px-6 container mx-auto max-w-6xl">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Education Loans */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border-t-4 border-amber-500 group relative animated-gradient-border">
               <div className="absolute top-8 right-8 text-5xl opacity-10 grayscale group-hover:grayscale-0 group-hover:opacity-20 transition-all duration-500">
                  🏦
               </div>
               <h2 className="text-2xl font-bold font-serif text-slate-800 mb-2">Education Loans</h2>
               <p className="text-slate-500 text-sm mb-8 font-medium">Transparent financing with preferential rates from global partner banks.</p>
               
               <form onSubmit={handleLoanSubmit} className="space-y-5 relative z-10">
                  <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wider">Loan Amount (₹)</label>
                      <input required type="text" value={loanData.amount} onChange={e => setLoanData({...loanData, amount: e.target.value})} placeholder="e.g 50,000,00" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl text-sm outline-none focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-semibold" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                      <div>
                         <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wider">Purpose</label>
                         <select value={loanData.purpose} onChange={e => setLoanData({...loanData, purpose: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl text-sm outline-none focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium">
                            <option value="Tuition Fee">Tuition</option>
                            <option value="Living Expenses">Living Cost</option>
                            <option value="Proof of Funds">Funds Proof</option>
                         </select>
                      </div>
                      <div>
                         <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wider">Mobile No.</label>
                         <input required type="tel" value={loanData.phone} onChange={e => setLoanData({...loanData, phone: e.target.value})} placeholder="10 Digits" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl text-sm outline-none focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium" />
                      </div>
                  </div>
                  <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 rounded-xl shadow-lg transition-colors animate-pulse-glow mt-4 text-sm tracking-wide uppercase">
                     Request Callback &rarr;
                  </button>
               </form>
            </div>

            {/* Flight Booking */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border-t-4 border-blue-500 group relative animated-gradient-border">
               <div className="absolute top-8 right-8 text-5xl opacity-10 grayscale group-hover:grayscale-0 group-hover:opacity-20 transition-all duration-500">
                  ✈️
               </div>
               <h2 className="text-2xl font-bold font-serif text-slate-800 mb-2">Flight Booking</h2>
               <p className="text-slate-500 text-sm mb-8 font-medium">Exclusive student baggage allowances and flexible date change booking.</p>
               
               <form onSubmit={handleFlightSubmit} className="space-y-5 relative z-10">
                  <div className="grid grid-cols-2 gap-4">
                      <div>
                         <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wider">From</label>
                         <input required type="text" value={flightData.from} onChange={e => setFlightData({...flightData, from: e.target.value})} placeholder="City of Departure" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl text-sm outline-none focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium" />
                      </div>
                      <div>
                         <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wider">To</label>
                         <input required type="text" value={flightData.to} onChange={e => setFlightData({...flightData, to: e.target.value})} placeholder="Destination Airport" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl text-sm outline-none focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium" />
                      </div>
                  </div>
                  <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wider">Travel Date</label>
                      <input required type="date" value={flightData.date} onChange={e => setFlightData({...flightData, date: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl text-sm outline-none focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium uppercase" />
                  </div>
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-colors animate-pulse-glow mt-4 text-sm tracking-wide uppercase">
                     Request Custom Quote &rarr;
                  </button>
               </form>
            </div>

         </div>
      </section>

      {/* Accommodations */}
      <section className="py-20 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
              <div className="mb-12">
                  <span className="text-teal-600 font-bold uppercase tracking-widest text-sm mb-2 block">Curated Living</span>
                  <h2 className="text-3xl md:text-4xl font-bold font-serif text-slate-800 flex justify-between items-end">
                      Student Housing
                      <button onClick={() => handleWhatsAppRedirect('View All Destinations')} className="text-sm font-bold text-blue-600 hidden sm:block uppercase tracking-wider hover:text-blue-800 transition-colors">View All &rarr;</button>
                  </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {accommodation.map(acc => (
                      <div key={acc.id} className="bg-slate-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 transition-all group">
                          <div className="h-56 relative overflow-hidden bg-slate-200">
                             <img src={acc.image} alt={acc.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop"; }} />
                             <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm uppercase tracking-wider">
                                {acc.location.split(' ').slice(-1)[0]}
                             </div>
                          </div>
                          <div className="p-6">
                             <h3 className="text-xl font-bold text-slate-800 mb-1">{acc.title}</h3>
                             <p className="text-sm text-slate-500 mb-4 font-medium"><i className="fa-solid fa-location-dot mr-1" /> {acc.location}</p>
                             
                             <div className="flex items-center justify-between border-t border-slate-200 pt-4 mt-6">
                                 <div className="font-bold text-slate-800">{acc.price}</div>
                                 <button onClick={() => handleWhatsAppRedirect(`I want to inquire about accommodation: ${acc.title} at ${acc.location}`)} className="text-sm font-bold bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-colors uppercase tracking-wider">
                                     Inquire
                                 </button>
                             </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

    </div>
  );
};

export default ServicesPage;
