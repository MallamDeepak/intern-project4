import { Link } from 'react-router-dom';
import { handleWhatsAppRedirect } from '../../utils/whatsapp';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-8 border-blue-600">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 lg:p-12 mb-16 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between text-white z-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
          <div className="mb-6 md:mb-0 max-w-2xl relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">Start Your Global Journey Today</h2>
            <p className="text-blue-100 text-lg">Partner with experts who have helped 1,000+ students secure their dream university admissions.</p>
          </div>
          <button 
            onClick={() => handleWhatsAppRedirect('Free Consultation')} 
            className="flex-shrink-0 bg-white text-blue-600 font-bold px-8 py-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgba(255,255,255,0.2)] hover:-translate-y-1 hover:bg-slate-50 transition-all duration-300 transform active:scale-95"
          >
            Claim Free Consultation &rarr;
          </button>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
               <img src="/assets/new_logo.png" alt="Ayush EduVibe" className="h-12 w-auto brightness-0 invert opacity-90" />
               <span className="text-2xl font-bold text-white tracking-tight">Ayush EduVibe</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your trusted partner for global education, visa filing, and career planning. Making international study accessible and hassle-free.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 flex border-2 border-slate-700 items-center justify-center rounded-full bg-slate-800 hover:bg-blue-600 hover:border-blue-600 transition-colors">
                <span className="sr-only">Facebook</span>
                <i className="fa-brands fa-facebook-f text-white text-sm" />
              </a>
              <a href="#" className="h-10 w-10 flex border-2 border-slate-700 items-center justify-center rounded-full bg-slate-800 hover:bg-pink-600 hover:border-pink-600 transition-colors">
                 <span className="sr-only">Instagram</span>
                 <i className="fa-brands fa-instagram text-white text-sm" />
              </a>
              <a href="#" className="h-10 w-10 flex border-2 border-slate-700 items-center justify-center rounded-full bg-slate-800 hover:bg-red-600 hover:border-red-600 transition-colors">
                 <span className="sr-only">YouTube</span>
                 <i className="fa-brands fa-youtube text-white text-sm" />
              </a>
            </div>
          </div>

          {/* Contact Cards */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <a href="tel:+916300810337" className="group bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/50 p-6 rounded-xl transition-all duration-300">
               <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-2xl">📞</span>
               </div>
               <h4 className="text-white font-semibold mb-2">Call Us</h4>
               <p className="text-slate-400 text-sm font-medium">+91 63008 10337</p>
               <p className="text-slate-500 text-xs mt-1">Mon-Sat, 9AM-7PM</p>
            </a>
            
            <a href="mailto:info@aevibe.in" className="group bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/50 p-6 rounded-xl transition-all duration-300">
               <div className="h-12 w-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-2xl">✉️</span>
               </div>
               <h4 className="text-white font-semibold mb-2">Email Us</h4>
               <p className="text-slate-400 text-sm font-medium">info@aevibe.in</p>
               <p className="text-slate-500 text-xs mt-1">24/7 Support</p>
            </a>

            <a href="#" className="group bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/50 p-6 rounded-xl transition-all duration-300">
               <div className="h-12 w-12 rounded-lg bg-teal-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-2xl">📍</span>
               </div>
               <h4 className="text-white font-semibold mb-2">Visit Us</h4>
               <p className="text-slate-400 text-sm font-medium">Visakhapatnam, AP, India</p>
               <p className="text-slate-500 text-xs mt-1">Head Office</p>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Ayush EduVibe. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <Link to="/study-abroad" className="hover:text-blue-400 transition-colors">Study Abroad</Link>
             <Link to="/exams" className="hover:text-blue-400 transition-colors">Exams</Link>
             <Link to="/jobs" className="hover:text-blue-400 transition-colors">Jobs</Link>
             <Link to="/services" className="hover:text-blue-400 transition-colors">Services</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
