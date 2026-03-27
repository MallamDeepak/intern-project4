import React from 'react';
import { Link } from 'react-router-dom';
import { handleWhatsAppRedirect } from '../../utils/whatsapp';

const IeltsPromoModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-[9999] animate-fade-in-up transition-all">
      <div 
        className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Buton */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-white/80 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-900 z-10 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal Banner Space */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 h-32 relative flex items-center justify-center overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 Mix-blend-overlay"></div>
           <div className="bg-white/20 p-4 rounded-full backdrop-blur border border-white/30 animate-pulse-glow">
              <span className="text-4xl">🎁</span>
           </div>
        </div>

        {/* Modal Body */}
        <div className="p-8 text-center bg-gradient-to-b from-blue-50/50 to-white">
          <h2 className="text-2xl font-bold font-serif text-slate-800 mb-2">Claim Your Special ₹18,000 IELTS Benefit!</h2>
          <p className="text-slate-500 mb-6 text-[0.95rem] leading-relaxed">
            Get exclusive mock tests, one-on-one speaking evaluations, and an extensive prep toolkit absolutely free when you begin your application process with us.
          </p>
          
          <div className="flex flex-col gap-3">
            <button 
              onClick={() => {
                handleWhatsAppRedirect('IELTS Promo');
                onClose();
              }}
              className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#1fbc5a] transition-colors shadow-lg shadow-green-200"
            >
              <i className="fa-brands fa-whatsapp text-xl"></i> Chat On WhatsApp
            </button>
            
            <Link 
              to="/exams" 
              onClick={onClose}
              className="w-full bg-blue-50 text-blue-600 py-4 rounded-xl font-semibold hover:bg-blue-100 transition-colors border border-blue-100"
            >
              Learn More First
            </Link>
          </div>
          
          <p className="text-xs text-slate-400 mt-6">*Terms and conditions apply. Limited time offer.</p>
        </div>
      </div>
    </div>
  );
};

export default IeltsPromoModal;
