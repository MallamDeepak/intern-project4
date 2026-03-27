/* 
  MOCK DATABASE (data.js)
  This file contains all the dynamic data for the website.
  In a real app, this would come from a backend server/database.
*/

const APP_DATA = {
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
        {
            id: 1,
            title: "Campus Ambassador",
            type: "Part-Time",
            company: "Google Student Club",
            location: "Remote",
            salary: "₹5,000 / month",
            tagClass: "tag-popular"
        },
        {
            id: 2,
            title: "Junior Web Developer",
            type: "Full-Time",
            company: "TechStart Solutions",
            location: "Bangalore",
            salary: "₹4.5 LPA",
            tagClass: "tag-free"
        },
        {
            id: 3,
            title: "Library Assistant",
            type: "Part-Time",
            company: "University Library",
            location: "On-Campus",
            salary: "Local Student Wage",
            tagClass: "tag-popular"
        },
        {
            id: 4,
            title: "Teaching Assistant (TA)",
            type: "Part-Time",
            company: "Academic Dept",
            location: "On-Campus",
            salary: "Paid Stipend",
            tagClass: "tag-popular"
        },
        {
            id: 5,
            title: "Retail Associate",
            type: "Part-Time",
            company: "Global Retail Mall",
            location: "Off-Campus",
            salary: "Hourly Wage",
            tagClass: "tag-popular"
        },
        {
            id: 6,
            title: "Software Engineer",
            type: "Full-Time",
            company: "Innovation Labs",
            location: "Canada/UK/USA",
            salary: "Competitive Graduate Pay",
            tagClass: "tag-free"
        },
        {
            id: 7,
            title: "Business Analyst",
            type: "Full-Time",
            company: "Global Consulting",
            location: "Australia/Germany",
            salary: "Graduate Salary",
            tagClass: "tag-free"
        },
        {
            id: 8,
            title: "Online Tutor",
            type: "Part-Time",
            company: "EduTech Global",
            location: "Remote",
            salary: "₹1,500 / hour",
            tagClass: "tag-popular"
        },
        {
            id: 9,
            title: "Content Creator / Blogger",
            type: "Part-Time",
            company: "Personal Brand / Agency",
            location: "Remote",
            salary: "Revenue Based",
            tagClass: "tag-popular"
        },
        {
            id: 10,
            title: "Hospitality Staff",
            type: "Part-Time",
            company: "Grand Hyatt / Local F&B",
            location: "UK / Canada / Australia",
            salary: "Min. Wage + Tips",
            tagClass: "tag-popular"
        },
        {
            id: 11,
            title: "Research Assistant (RA)",
            type: "Part-Time",
            company: "University Research Lab",
            location: "On-Campus",
            salary: "Monthly Stipend",
            tagClass: "tag-popular"
        }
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
                price: "₹99", 
                originalPrice: "₹299",
                saveLabel: "Save ₹200 Today",
                urgentBadge: "� Limited Offer",
                name: "Basic Plan", 
                tag: "Perfect for Beginners",
                icon: "🚀",
                features: [
                    { text: "1,000+ Students Guided" },
                    { text: "Expert Mentorship", highlight: "⭐ Most Requested" },
                    { text: "University Selection Guidance" },
                    { text: "Visa Process Guidance" },
                    { text: "Application Tips" }
                ],
                bonuses: ["🎓 Free IELTS Strategy Guide"],
                duration: "Access for 30 Days",
                color: "#1d4ed8", 
                btnText: "Enroll Now",
                isPopular: false
            },
            { 
                price: "₹199", 
                originalPrice: "₹499",
                saveLabel: "Save ₹300 Today",
                urgentBadge: "⏳ Offer Ends Soon",
                name: "Standard Plan", 
                tag: "Best Value Plan",
                icon: "⭐",
                features: [
                    { text: "1,000+ Students Guided" },
                    { text: "Expert Mentorship", highlight: "🔥 Popular Feature" },
                    { text: "University Selection Guidance" },
                    { text: "Visa Process Guidance" },
                    { text: "Application Tips" }
                ],
                bonuses: ["🎓 Free IELTS Strategy Guide", "📄 Free SOP Template Pack"],
                duration: "Access for 60 Days",
                color: "#f59e0b",
                btnText: "Enroll Now",
                isPopular: true
            },
            { 
                price: "₹299", 
                originalPrice: "₹699",
                saveLabel: "Save ₹400 Today",
                urgentBadge: "🎁 Special Launch Price",
                name: "Pro Plan", 
                tag: "Advanced Preparation",
                icon: "🏆",
                features: [
                    { text: "1,000+ Students Guided" },
                    { text: "Expert Mentorship" },
                    { text: "University Selection Guidance", highlight: "🎓 IELTS Included" },
                    { text: "Visa Process Guidance" },
                    { text: "Application Tips" }
                ],
                bonuses: ["🎓 Free IELTS Strategy Guide", "📄 Free SOP Template Pack", "📞 Free 1-to-1 Consultation"],
                duration: "Access for 90 Days",
                color: "#10b981",
                btnText: "Enroll Now",
                isPopular: false
            },
            { 
                price: "₹499", 
                originalPrice: "₹999",
                saveLabel: "Save ₹500 Today",
                urgentBadge: "⚡ Final Call",
                name: "Ultimate Plan", 
                tag: "All-in-One Solution",
                icon: "💎",
                features: [
                    { text: "1,000+ Students Guided" },
                    { text: "Expert Mentorship" },
                    { text: "University Selection Guidance" },
                    { text: "Visa Process Guidance" },
                    { text: "Application Tips", highlight: "💼 Guaranteed Support" }
                ],
                bonuses: ["All Pro Bonuses", "Premium Priority Support", "Guaranteed Placement Help"],
                duration: "Unlimited Access",
                color: "#6b21a8",
                btnText: "Enroll Now",
                isPopular: false
            }
        ]
    },

    accommodation: [
        {
            id: 1,
            title: "Shared Apartment",
            location: "Near London University",
            price: "£600 / month",
            image: "images/shared_apartment_london.png"
        },
        {
            id: 2,
            title: "Student Dorm",
            location: "Berlin Campus",
            price: "€400 / month",
            image: "images/student_dorm_berlin.png"
        },
        {
            id: 3,
            title: "Private Studio",
            location: "Toronto Downtown",
            price: "$1200 / month",
            image: "images/private_studio_toronto.png"
        }
    ]
};
