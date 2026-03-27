import { useState } from 'react';
import EligibilityModal from '../components/home/EligibilityModal';
import CountryCards from '../components/study-abroad/CountryCards';

const StudyAbroadPage = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);

  return (
    <div className="flex flex-col animate-fade-in-up">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-20 pb-12">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4 block">Destinations</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 mb-6 font-serif tracking-tight">
            Where Do You Want<br className="hidden md:block" /> To Study?
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            From the bustling cities of the USA to the serene landscapes of New Zealand. Select your dream destination to see tailored requirements and university options.
          </p>
        </div>
      </section>

      {/* Country Selection Integration */}
      <CountryCards onSelectCountry={(country) => setSelectedCountry(country)} />

      {/* Reused Modal Component initialized with country */}
      {selectedCountry && (
        <EligibilityModal 
          onClose={() => setSelectedCountry(null)} 
          initialCountry={selectedCountry}
        />
      )}
    </div>
  );
};

export default StudyAbroadPage;
