import { useState } from 'react';
import { handleWhatsAppRedirect } from '../utils/whatsapp';
import { APP_DATA } from '../data/appData';

const JobsPage = () => {
  const { jobs } = APP_DATA;
  const [resumeData, setResumeData] = useState({ name: '', email: '', phone: '', target: '', degree: '' });
  const [files, setFiles] = useState([]);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
      e.preventDefault();
      
      const { name, email, phone, target, degree } = resumeData;
      if (!name || !email || !phone || !target || !degree) {
          alert("Please fill all fields for your free resume.");
          return;
      }
      
      const fileNames = files.map(f => f.name).join(', ') || 'No files attached';
      const msg = `Resume Creation Request:
Name: ${name}
Email: ${email}
Phone: ${phone}
Target Country: ${target}
Degree: ${degree}
Files: ${fileNames}`;

      handleWhatsAppRedirect(msg);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
      setResumeData({ name: '', email: '', phone: '', target: '', degree: '' });
      setFiles([]);
  };

  const handleFileChange = (e) => {
      if (e.target.files) {
          setFiles(prev => [...prev, ...Array.from(e.target.files)].slice(0, 3)); // Max 3 files
      }
  };

  const removeFile = (index) => {
      setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-indigo-900 pt-24 pb-32 text-center px-6 clip-path-polygon">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-6 font-serif">
          Work While You <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Study</span>
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
          From on-campus assistantships to full-time post-study career paths. Navigate the global job market with expert-crafted resumes and tailored advice.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => document.getElementById('resume-form').scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-[0_8px_30px_rgb(37,99,235,0.3)] transition-all">
                Create Free Resume
            </button>
            <button onClick={() => document.getElementById('job-listings').scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/20 backdrop-blur transition-all">
                Browse Campus Jobs
            </button>
        </div>
      </section>

      {/* Jobs Listing */}
      <section id="job-listings" className="py-20 -mt-20 relative px-6 container mx-auto max-w-7xl">
         <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100">
             <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
                <h2 className="text-2xl font-bold text-slate-800 font-serif">Popular Student Jobs</h2>
                <span className="bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">{jobs.length} Openings</span>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map(job => (
                    <div key={job.id} onClick={() => handleWhatsAppRedirect(`Job Inquiry: ${job.type} - ${job.title}`)} className="group cursor-pointer border border-slate-100 bg-slate-50 hover:bg-white hover:border-blue-200 p-6 rounded-2xl transition-all hover:shadow-lg flex flex-col h-full">
                        <div className="flex items-start justify-between mb-4">
                           <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded ${job.tagClass}`}>
                               {job.type}
                           </span>
                           <span className="text-xs font-bold text-slate-400 group-hover:text-blue-500 transition-colors uppercase tracking-widest">{job.location}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-blue-700 transition-colors">{job.title}</h3>
                        <p className="text-sm font-medium text-slate-500 mb-6">{job.company}</p>
                        
                        <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100/50">
                           <span className="font-bold text-slate-700 text-sm">{job.salary}</span>
                           <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity font-bold text-sm bg-blue-50 px-3 py-1 rounded-lg">Apply &rarr;</span>
                        </div>
                    </div>
                ))}
             </div>
             
             <button onClick={() => handleWhatsAppRedirect('Find More Job Opportunities')} className="w-full mt-10 py-4 font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors border border-blue-100 uppercase tracking-wider text-sm">
                 Explore 500+ More Opportunities
             </button>
         </div>
      </section>

      {/* Free Resume Form */}
      <section id="resume-form" className="py-24 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
              <div className="text-center mb-12">
                  <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Get Hired Faster</span>
                  <h2 className="text-3xl md:text-5xl font-bold text-slate-800 font-serif mb-6">Create Your ATS-Friendly Resume</h2>
                  <p className="text-slate-600">Submit your details and past experience docs. Our experts will craft a professional, international-standard resume—absolutely free.</p>
              </div>
              
              <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm relative">
                  
                  {showToast && (
                     <div className="absolute top-4 right-4 bg-green-100 text-green-800 px-6 py-3 rounded-xl font-bold shadow-lg animate-slide-down flex items-center gap-3">
                        <span className="text-xl">✓</span> Request Sent Successfully!
                     </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Full Name *</label>
                              <input required type="text" value={resumeData.name} onChange={e => setResumeData({...resumeData, name: e.target.value})} className="w-full border border-slate-300 p-4 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-shadow bg-white" placeholder="John Doe" />
                          </div>
                          <div>
                              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Email Address *</label>
                              <input required type="email" value={resumeData.email} onChange={e => setResumeData({...resumeData, email: e.target.value})} className="w-full border border-slate-300 p-4 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-shadow bg-white" placeholder="john@example.com" />
                          </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Phone Number *</label>
                              <input required type="tel" value={resumeData.phone} onChange={e => setResumeData({...resumeData, phone: e.target.value})} className="w-full border border-slate-300 p-4 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-shadow bg-white" placeholder="+91 98765 43210" />
                          </div>
                          <div>
                              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Target Country *</label>
                              <select required value={resumeData.target} onChange={e => setResumeData({...resumeData, target: e.target.value})} className="w-full border border-slate-300 p-4 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-shadow bg-white">
                                  <option value="">Select Destination</option>
                                  <option value="USA">USA</option>
                                  <option value="UK">UK</option>
                                  <option value="Canada">Canada</option>
                                  <option value="Australia">Australia</option>
                                  <option value="Germany">Germany</option>
                                  <option value="Other">Other</option>
                              </select>
                          </div>
                      </div>
                      
                      <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Course / Degree *</label>
                          <input required type="text" value={resumeData.degree} onChange={e => setResumeData({...resumeData, degree: e.target.value})} className="w-full border border-slate-300 p-4 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-shadow bg-white" placeholder="e.g., MS in Computer Science" />
                      </div>
                      
                      <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Upload Past Resumes / Docs (Optional)</label>
                          <div className="mt-2 text-center rounded-2xl border-2 border-dashed border-slate-300 px-6 py-10 hover:bg-slate-100 hover:border-blue-400 transition-colors bg-white relative cursor-pointer">
                             <span className="text-4xl mb-4 block">📁</span>
                             <div className="text-sm text-slate-600 font-medium">
                                <label className="relative cursor-pointer text-blue-600 font-bold hover:text-blue-500">
                                  <span>Upload a file</span>
                                  <input type="file" multiple className="sr-only" onChange={handleFileChange} accept=".pdf,.doc,.docx" />
                                </label>
                                <p className="pl-1 hidden sm:inline">or drag and drop</p>
                             </div>
                             <p className="text-xs text-slate-400 mt-2 font-medium">PDF, DOC up to 10MB</p>
                          </div>
                      </div>

                      {files.length > 0 && (
                          <ul className="space-y-3">
                              {files.map((file, idx) => (
                                  <li key={idx} className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-200">
                                      <span className="text-sm font-bold text-slate-600 flex items-center gap-2">
                                         <i className="fa-solid fa-file-lines text-blue-500" /> {file.name} 
                                         <span className="text-xs text-slate-400 font-normal">({(file.size/1024/1024).toFixed(2)} MB)</span>
                                      </span>
                                      <button type="button" onClick={() => removeFile(idx)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors leading-none font-bold">✕</button>
                                  </li>
                              ))}
                          </ul>
                      )}

                      <button type="submit" className="w-full flex justify-center py-5 px-4 border border-transparent rounded-xl shadow-[0_8px_30px_rgb(37,99,235,0.2)] text-base font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all active:scale-[0.98]">
                         Submit & Get Started on WhatsApp
                      </button>
                  </form>
              </div>
          </div>
      </section>

    </div>
  );
};

export default JobsPage;
