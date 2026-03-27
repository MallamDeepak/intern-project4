export const APP_DATA = {
  universities: [
      {
          id: 1,
          name: "Harvard University",
          country: "USA",
          flag: "🇺🇸",
          rank: "#1 Ranked",
          location: "Cambridge, MA, USA",
          scholarship: { title: "SCHOLARSHIP ALERT", desc: "Full Tuition Coverage Available", color: "#00f3ff" }
      },
      {
          id: 2,
          name: "University of Oxford",
          country: "UK",
          flag: "🇬🇧",
          rank: "#2 Ranked",
          location: "Oxford, UK",
          scholarship: { title: "Rhodes Scholarship", desc: "Full Funding + Stipend", color: "#bc13fe" }
      },
      {
          id: 3,
          name: "University of Toronto",
          country: "Canada",
          flag: "🇨🇦",
          rank: "#18 Ranked",
          location: "Toronto, Canada",
          scholarship: { title: "Lester B. Pearson", desc: "Covering Tuition, Books, Residence", color: "#00ff88" }
      },
      {
          id: 4,
          name: "University of Melbourne",
          country: "Australia",
          flag: "🇦🇺",
          rank: "#33 Ranked",
          location: "Melbourne, Australia",
          scholarship: null
      },
      {
          id: 5,
          name: "Technical University of Munich",
          country: "Germany",
          flag: "🇩🇪",
          rank: "#50 Ranked",
          location: "Munich, Germany",
          scholarship: { title: "DAAD Scholarship", desc: "Monthly Stipend Available", color: "#ff0055" }
      }
  ],

  jobs: [
      { id: 1, title: "Campus Ambassador", type: "Part-Time", company: "Google Student Club", location: "Remote", salary: "₹5,000 / month", tagClass: "bg-blue-100 text-blue-800" },
      { id: 2, title: "Junior Web Developer", type: "Full-Time", company: "TechStart Solutions", location: "Bangalore", salary: "₹4.5 LPA", tagClass: "bg-green-100 text-green-800" },
      { id: 3, title: "Library Assistant", type: "Part-Time", company: "University Library", location: "On-Campus", salary: "Local Student Wage", tagClass: "bg-blue-100 text-blue-800" },
      { id: 4, title: "Teaching Assistant (TA)", type: "Part-Time", company: "Academic Dept", location: "On-Campus", salary: "Paid Stipend", tagClass: "bg-blue-100 text-blue-800" },
      { id: 5, title: "Retail Associate", type: "Part-Time", company: "Global Retail Mall", location: "Off-Campus", salary: "Hourly Wage", tagClass: "bg-blue-100 text-blue-800" },
      { id: 6, title: "Software Engineer", type: "Full-Time", company: "Innovation Labs", location: "Canada/UK/USA", salary: "Competitive Graduate Pay", tagClass: "bg-green-100 text-green-800" },
      { id: 7, title: "Business Analyst", type: "Full-Time", company: "Global Consulting", location: "Australia/Germany", salary: "Graduate Salary", tagClass: "bg-green-100 text-green-800" },
      { id: 8, title: "Online Tutor", type: "Part-Time", company: "EduTech Global", location: "Remote", salary: "₹1,500 / hour", tagClass: "bg-blue-100 text-blue-800" },
      { id: 9, title: "Content Creator / Blogger", type: "Part-Time", company: "Personal Brand / Agency", location: "Remote", salary: "Revenue Based", tagClass: "bg-blue-100 text-blue-800" },
      { id: 10, title: "Hospitality Staff", type: "Part-Time", company: "Grand Hyatt / Local F&B", location: "UK / Canada / Australia", salary: "Min. Wage + Tips", tagClass: "bg-blue-100 text-blue-800" },
      { id: 11, title: "Research Assistant (RA)", type: "Part-Time", company: "University Research Lab", location: "On-Campus", salary: "Monthly Stipend", tagClass: "bg-blue-100 text-blue-800" }
  ],

  exams: {
      free: [
          { name: "IELTS", desc: "Practice Tests & Tips", link: "https://ieltsidpindia.com/", icon: "📝" },
          { name: "DET", desc: "Duolingo English Test", link: "https://englishtest.duolingo.com/applicants", icon: "🦉" },
          { name: "PTE", desc: "Pearson Test of English", link: "https://www.pearsonpte.com/pte-academic", icon: "💻" },
          { name: "TOEFL", desc: "Test of English as Foreign Language", link: "https://www.ets.org/toefl.html", icon: "🎓" },
          {
              name: "Scholarship & Eligibility Hub",
              desc: "Check if you qualify for support up to ₹1,00,000 and stay updated on closing deadlines.",
              isFeatured: true,
              icon: "💰",
              buttons: [
                  { text: "Get Eligibility Assessment", link: "https://wa.me/916300810337?text=Hello, I want to check my Scholarship Eligibility." },
                  { text: "Check Deadlines", link: "https://wa.me/916300810337?text=Hello, I want to check Scholarship Deadlines." }
              ],
              points: ["Quick 2-min Assessment", "Expert Guidance", "Deadline Alerts"]
          }
      ],
      paid: [
          { 
              price: "₹99", originalPrice: "₹299", saveLabel: "Save ₹200 Today", urgentBadge: "🎯 Limited Offer",
              name: "Basic Plan", tag: "Perfect for Beginners", icon: "🚀",
              features: [
                  { text: "1,000+ Students Guided" }, { text: "Expert Mentorship", highlight: "⭐ Most Requested" },
                  { text: "University Selection Guidance" }, { text: "Visa Process Guidance" }, { text: "Application Tips" }
              ],
              bonuses: ["🎓 Free IELTS Strategy Guide"], duration: "Access for 30 Days", color: "#1d4ed8", 
              btnText: "Enroll Now", isPopular: false
          },
          { 
              price: "₹199", originalPrice: "₹499", saveLabel: "Save ₹300 Today", urgentBadge: "⏳ Offer Ends Soon",
              name: "Standard Plan", tag: "Best Value Plan", icon: "⭐",
              features: [
                  { text: "1,000+ Students Guided" }, { text: "Expert Mentorship", highlight: "🔥 Popular Feature" },
                  { text: "University Selection Guidance" }, { text: "Visa Process Guidance" }, { text: "Application Tips" }
              ],
              bonuses: ["🎓 Free IELTS Strategy Guide", "📄 Free SOP Template Pack"], duration: "Access for 60 Days", 
              color: "#f59e0b", btnText: "Enroll Now", isPopular: true
          },
          { 
              price: "₹299", originalPrice: "₹699", saveLabel: "Save ₹400 Today", urgentBadge: "🎁 Special Launch Price",
              name: "Pro Plan", tag: "Advanced Preparation", icon: "🏆",
              features: [
                  { text: "1,000+ Students Guided" }, { text: "Expert Mentorship" },
                  { text: "University Selection Guidance", highlight: "🎓 IELTS Included" },
                  { text: "Visa Process Guidance" }, { text: "Application Tips" }
              ],
              bonuses: ["🎓 Free IELTS Strategy Guide", "📄 Free SOP Template Pack", "📞 Free 1-to-1 Consultation"], 
              duration: "Access for 90 Days", color: "#10b981", btnText: "Enroll Now", isPopular: false
          },
          { 
              price: "₹499", originalPrice: "₹999", saveLabel: "Save ₹500 Today", urgentBadge: "⚡ Final Call",
              name: "Ultimate Plan", tag: "All-in-One Solution", icon: "💎",
              features: [
                  { text: "1,000+ Students Guided" }, { text: "Expert Mentorship" },
                  { text: "University Selection Guidance" }, { text: "Visa Process Guidance" }, 
                  { text: "Application Tips", highlight: "💼 Guaranteed Support" }
              ],
              bonuses: ["All Pro Bonuses", "Premium Priority Support", "Guaranteed Placement Help"], 
              duration: "Unlimited Access", color: "#6b21a8", btnText: "Enroll Now", isPopular: false
          }
      ]
  },

  accommodation: [
      { id: 1, title: "Shared Apartment", location: "Near London University", price: "£600 / month", image: "/images/shared_apartment_london.png" },
      { id: 2, title: "Student Dorm", location: "Berlin Campus", price: "€400 / month", image: "/images/student_dorm_berlin.png" },
      { id: 3, title: "Private Studio", location: "Toronto Downtown", price: "$1200 / month", image: "/images/private_studio_toronto.png" }
  ],
  
  universitiesData: {
      Japan: ["University of Tokyo", "Kyoto University", "Osaka University", "Tohoku University", "Nagoya University"],
      Ireland: ["Trinity College Dublin", "University College Dublin", "University of Galway", "University College Cork", "Dublin City University"],
      France: ["Sorbonne University", "PSL University", "École Polytechnique", "Sciences Po", "University of Paris"],
      Sweden: ["Lund University", "Uppsala University", "KTH Royal Institute of Technology", "Stockholm University", "Chalmers University of Technology"],
      Afghanistan: ["Kabul University", "American University of Afghanistan", "Herat University", "Kandahar University", "Balkh University"],
      Argentina: ["University of Buenos Aires", "National University of La Plata", "University of Córdoba", "Torcuato Di Tella University", "Austral University"],
      Australia: ["University of Melbourne", "Australian National University", "University of Sydney", "University of Queensland", "Monash University"],
      Austria: ["University of Vienna", "TU Wien", "University of Graz", "University of Innsbruck", "Johannes Kepler University Linz"],
      Bangladesh: ["University of Dhaka", "BUET", "North South University", "BRAC University", "Jahangirnagar University"],
      Brazil: ["University of São Paulo", "University of Campinas", "Federal University of Rio de Janeiro", "UNESP", "Federal University of Minas Gerais"],
      Canada: ["University of Toronto", "University of British Columbia", "McGill University", "University of Alberta", "University of Waterloo"],
      China: ["Tsinghua University", "Peking University", "Fudan University", "Shanghai Jiao Tong University", "Zhejiang University"],
      Belgium: ["KU Leuven", "Ghent University", "UCLouvain", "Vrije Universiteit Brussel", "University of Antwerp"],
      "Saudi Arabia": ["King Saud University", "KAUST", "King Abdulaziz University", "Prince Sultan University", "Imam Mohammad Ibn Saud University"],
      Indonesia: ["University of Indonesia", "Bandung Institute of Technology", "Gadjah Mada University", "Airlangga University", "Binus University"],
      Greece: ["National and Kapodistrian University of Athens", "Aristotle University of Thessaloniki", "Athens University of Economics and Business", "University of Crete", "Technical University of Crete"],
      "South Africa": ["University of Cape Town", "University of the Witwatersrand", "Stellenbosch University", "University of Pretoria", "University of Johannesburg"],
      "Hong Kong": ["University of Hong Kong", "Chinese University of Hong Kong", "HKUST", "City University of Hong Kong", "Hong Kong Polytechnic University"],
      Denmark: ["University of Copenhagen", "Technical University of Denmark", "Aarhus University", "Copenhagen Business School", "Aalborg University"],
      Finland: ["University of Helsinki", "Aalto University", "University of Turku", "Tampere University", "University of Oulu"],
      Italy: ["University of Bologna", "Sapienza University of Rome", "Politecnico di Milano", "University of Milan", "University of Padua"],
      Malaysia: ["University of Malaya", "Universiti Putra Malaysia", "Universiti Kebangsaan Malaysia", "Taylor’s University", "Sunway University"],
      Mexico: ["UNAM", "Tecnológico de Monterrey", "IPN", "University of Guadalajara", "Autonomous University of Nuevo León"],
      UK: ["University of Oxford", "University of Cambridge", "Imperial College London", "University College London", "King’s College London"],
      USA: ["MIT", "Harvard University", "Stanford University", "UC Berkeley", "Princeton University"],
      Germany: ["TU Munich", "RWTH Aachen", "Heidelberg", "LMU Munich"]
  },
  
  popularCourses: [
      'Information Technology', 'Cyber Security', 'Artificial Intelligence',
      'Public Health', 'Nursing', 'MBA', 'Big Data Analytics',
      'Logistics & Supply Chain', 'Hospitality Management', 'Digital Marketing',
      'Civil Engineering', 'Mechatronics', 'Psychology', 'Biotechnology',
      'International Relations', 'Architecture', 'Finance & Accounting', 'Quantity Surveying'
  ],
  
  popularCountries: [
      'Afghanistan', 'Argentina', 'Australia', 'Austria', 'Bangladesh', 'Belgium',
      'Brazil', 'Canada', 'China', 'Denmark', 'Egypt', 'Finland', 'France',
      'Germany', 'Greece', 'Hong Kong', 'Hungary', 'India', 'Indonesia',
      'Ireland', 'Italy', 'Japan', 'Jordan', 'Kenya', 'Malaysia', 'Mexico',
      'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Pakistan', 'Philippines',
      'Poland', 'Portugal', 'Qatar', 'Russia', 'Saudi Arabia', 'Singapore',
      'South Africa', 'South Korea', 'Spain', 'Sri Lanka', 'Sweden', 'Switzerland',
      'Taiwan', 'Thailand', 'Turkey', 'UAE', 'Ukraine', 'United Kingdom', 'USA',
      'Vietnam', 'Zimbabwe'
  ]
};
