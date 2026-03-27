const CountryCards = ({ onSelectCountry }) => {
    const countries = [
      { name: "USA", image: "/images/usa_statue.jpg", univs: "1000+", salary: "$60k+", parts: "20 hrs/week" },
      { name: "UK", image: "/images/uk_tower.jpg", univs: "150+", salary: "£35k+", parts: "20 hrs/week" },
      { name: "Canada", image: "/images/canada_city.jpg", univs: "100+", salary: "C$55k+", parts: "20 hrs/week" },
      { name: "Australia", image: "/images/australia_opera.jpg", univs: "40+", salary: "A$65k+", parts: "48 hrs/fortnight" },
      { name: "Germany", image: "/images/germany_gate.jpg", univs: "380+", salary: "€45k+", parts: "20 hrs/week" }
    ];
  
    return (
      <section className="py-12 bg-white pb-24">
        <div className="container mx-auto px-6 max-w-7xl">
           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              
              {countries.map((c) => (
                  <div 
                      key={c.name} 
                      onClick={() => onSelectCountry(c.name)}
                      className="group relative h-[450px] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                  >
                      {/* Using fallback if image doesn't exist to prevent broken UI */}
                      <img 
                          src={c.image} 
                          alt={c.name} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1596484552835-ebda138aa558?q=80&w=800&auto=format&fit=crop"; }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent transition-opacity" />
                      
                      <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform text-white">
                          <h3 className="text-3xl font-bold font-serif mb-4 flex items-center justify-between">
                             {c.name}
                             <span className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-sm backdrop-blur group-hover:bg-blue-600 transition-colors">&rarr;</span>
                          </h3>
                          <div className="flex flex-wrap gap-2 group-hover:-translate-y-1 transition-transform">
                              <span className="px-3 py-1.5 bg-blue-600/90 text-xs font-semibold rounded-full backdrop-blur shadow-sm">Top Universities: {c.univs}</span>
                              <span className="px-3 py-1.5 bg-white/90 text-slate-800 text-xs font-bold rounded-full backdrop-blur shadow-sm">Avg. Salary: {c.salary}</span>
                              <span className="px-3 py-1.5 bg-white/90 text-slate-800 text-xs font-bold rounded-full backdrop-blur shadow-sm">Part-time: {c.parts}</span>
                          </div>
                      </div>
                  </div>
              ))}
  
              {/* Explore All Card */}
              <div 
                  onClick={() => onSelectCountry('All')}
                  className="group relative h-[450px] rounded-3xl overflow-hidden cursor-pointer border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50 hover:bg-blue-50 transition-all duration-300 flex flex-col items-center justify-center p-8 text-center"
              >
                  <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                      🌍
                  </div>
                  <h3 className="text-2xl font-bold font-serif text-slate-800 mb-3 group-hover:text-blue-700">Explore 50+ More</h3>
                  <p className="text-slate-500 text-sm">Ireland, France, Sweden, Japan...</p>
              </div>
  
           </div>
        </div>
      </section>
    );
  };
  
  export default CountryCards;
