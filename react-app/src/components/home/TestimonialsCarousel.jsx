import { useState, useEffect } from 'react';

const TestimonialsCarousel = () => {
  const [isPaused, setIsPaused] = useState(false);

  const testimonials = [
    { name: "Rahul Sharma", uni: "University of Toronto, Canada", text: "Ayush EduVibe made my Canadian dream come true! Their visa guidance was flawless.", avatar: "👨🏻‍🎓" },
    { name: "Sneha Reddy", uni: "Coventry University, UK", text: "From IELTS prep to finding off-campus housing in the UK, they helped me at every step.", avatar: "👩🏽‍🎓" },
    { name: "Amit Patel", uni: "Monash University, Australia", text: "The scholarship hub feature is a lifesaver. I secured a 30% reduction in my tuition fees.", avatar: "👨🏽‍💻" },
    { name: "Priya Singh", uni: "Technical University of Munich, Germany", text: "Their mock interviews for the German student visa completely built my confidence.", avatar: "👩🏻‍💼" },
    { name: "Vikram Mehta", uni: "Northeastern University, USA", text: "Exceptional service for my US F1 visa process. Very transparent and highly professional.", avatar: "👨🏻‍🎓" }
  ];

  // We duplicate the array to create a seamless infinite scroll loop
  const seamlessTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl mb-12 text-center">
        <h2 className="text-3xl md:text-5xl font-bold font-serif text-slate-800 mb-6">Student Success Stories</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">Hear what our candidates have to say about their journey to international institutions.</p>
      </div>

      <div 
        className="scroll-container group relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
          {/* Gradient Edges */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Marquee Track */}
          <div className="flex gap-8 w-max pl-4 animate-[scroll-left_40s_linear_infinite]" style={{ animationPlayState: isPaused ? 'paused' : 'running' }}>
             {seamlessTestimonials.map((review, i) => (
                <div key={i} className="w-[350px] md:w-[450px] bg-slate-50 border border-slate-200 rounded-3xl p-8 py-10 flex-shrink-0 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
                   <div className="flex items-start gap-4 mb-6">
                      <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-2xl border border-blue-200">
                         {review.avatar}
                      </div>
                      <div>
                         <h4 className="font-bold text-slate-900 text-lg">{review.name}</h4>
                         <p className="text-sm font-medium text-blue-600">{review.uni}</p>
                      </div>
                   </div>
                   <div className="flex gap-1 mb-4 text-blue-600 text-sm">
                      <i className="fa-solid fa-star" />
                      <i className="fa-solid fa-star" />
                      <i className="fa-solid fa-star" />
                      <i className="fa-solid fa-star" />
                      <i className="fa-solid fa-star" />
                   </div>
                   <p className="text-slate-600 text-lg leading-relaxed italic border-l-4 border-blue-200 pl-4">"{review.text}"</p>
                </div>
             ))}
          </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
