
document.addEventListener('DOMContentLoaded', () => {
    /* =========================================
       ELIGIBILITY MODAL LOGIC
       ========================================= */

    const modal = document.getElementById('eligibility-modal');
    const modalContent = document.getElementById('modal-step-content');
    const closeBtn = document.getElementById('close-modal-btn');

    if (!modal || !modalContent) return; // Exit if not on the page

    let currentStep = 0;
    let isExploreAll = false; // True when user clicked "Explore All"
    let selectedData = {
        destination: '',
        degree: '',
        intake: '',
        course: '',
        name: '',
        email: '',
        phone: ''
    };

    // Popular country suggestions for autocomplete
    const popularCountries = [
        'Afghanistan', 'Argentina', 'Australia', 'Austria', 'Bangladesh', 'Belgium',
        'Brazil', 'Canada', 'China', 'Denmark', 'Egypt', 'Finland', 'France',
        'Germany', 'Greece', 'Hong Kong', 'Hungary', 'India', 'Indonesia',
        'Ireland', 'Italy', 'Japan', 'Jordan', 'Kenya', 'Malaysia', 'Mexico',
        'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Pakistan', 'Philippines',
        'Poland', 'Portugal', 'Qatar', 'Russia', 'Saudi Arabia', 'Singapore',
        'South Africa', 'South Korea', 'Spain', 'Sri Lanka', 'Sweden', 'Switzerland',
        'Taiwan', 'Thailand', 'Turkey', 'UAE', 'Ukraine', 'United Kingdom', 'USA',
        'Vietnam', 'Zimbabwe'
    ];

    const universitiesData = {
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
    };

    // Steps Configuration with Dynamic Placeholders
    const steps = [
        {
            id: 'degree',
            title: 'What Are You Planning To Pursue in {destination}?',
            type: 'options',
            options: ['Masters', 'Bachelors']
        },
        {
            id: 'intake',
            title: 'Which Intake Are You Planning For?',
            type: 'options',
            // In a real app, these would be calculated based on current date
            options: ['May 2026', 'Sep 2026', 'Jan 2027', 'May 2027']
        },
        {
            id: 'course',
            title: 'Which Course Do You Wish To Study?',
            type: 'search-options',
            options: ['Business Administration', 'Engineering', 'Law', 'Medicine', 'Computer Science', 'Data Science', 'Marketing']
        },
        {
            id: 'university',
            title: '{destination} Top Universities',
            subtext: 'Select your preferred university',
            type: 'university'
        },
        {
            id: 'name',
            title: 'What Should We Call You?',
            type: 'input',
            placeholder: 'Enter Your Name'
        },
        {
            id: 'contact-otp',
            title: '{name}, Share Your Contact Details, And Our Expert Counsellors Will Guide You Every Step Of The Way!',
            type: 'contact-otp',
            splitLayout: true
        }
    ];

    const popularCourses = [
        'Information Technology', 'Cyber Security', 'Artificial Intelligence',
        'Public Health', 'Nursing', 'MBA', 'Big Data Analytics',
        'Logistics & Supply Chain', 'Hospitality Management', 'Digital Marketing',
        'Civil Engineering', 'Mechatronics', 'Psychology', 'Biotechnology',
        'International Relations', 'Architecture', 'Finance & Accounting', 'Quantity Surveying'
    ];

    // Country Flag Image Mapping - Official Flags
    const countryFlags = {
        'USA': 'assets/us.png',
        'UK': 'assets/gb.webp',
        'Canada': 'assets/ca.webp',
        'Australia': 'assets/au.webp',
        'Germany': 'assets/de.webp',
        'Global': 'assets/flag_global.png'  // Keep the existing global icon
    };

    // Emoji fallback (uncomment to use emoji instead of images)
    // const countryFlagsEmoji = {
    //     'USA': '🇺🇸',
    //     'UK': '🇬🇧',
    //     'Canada': '🇨🇦',
    //     'Australia': '🇦🇺',
    //     'Germany': '🇩🇪',
    //     'Global': '🌍'
    // };

    // 1. Event Listener for Country Cards
    const countryBtns = document.querySelectorAll('[data-country]');
    countryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const country = btn.getAttribute('data-country');

            if (country === 'All') {
                // "Explore All" → show custom country input step first
                isExploreAll = true;
                selectedData.destination = '';
                openModal(true); // pass flag to start at country-input step
            } else {
                isExploreAll = false;
                selectedData.destination = country;
                openModal(false);
            }
        });
    });

    // 2. Open Modal Function
    function openModal(showCountryInput = false) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        if (showCountryInput) {
            currentStep = -1; // Special step: country input
            renderCountryInputStep();
        } else {
            currentStep = 0;
            renderStep();
        }
    }

    // 2b. Render the "Enter the Country" step (step -1)
    function renderCountryInputStep() {
        const html = `
            <div class="modal-step-header">
                <h2 style="font-size: clamp(1.2rem, 3vw, 1.6rem); color: #111827; margin-bottom: 0.5rem;">
                    🌍 Where do you want to study?
                </h2>
                <p style="font-size: 0.95rem; color: #6b7280; margin-bottom: 1rem;">Tell us your preferred destination and we'll guide you.</p>
                <div class="progress-bar-container" style="width:100%; height:4px; background:#eee; margin-top:6px;">
                    <div style="width: 5%; height:100%; background:#0ea5e9; border-radius:4px; transition:width 0.3s;"></div>
                </div>
            </div>
            <div class="step-body" style="margin-top: 1.2rem;">
                <label style="display:block; font-weight:600; font-size:0.95rem; color:#374151; margin-bottom:0.5rem;">Enter Your Preferred Country <span style="color:#ef4444;">*</span></label>
                <div style="position: relative;">
                    <input
                        type="text"
                        id="custom-country-input"
                        class="name-input-field"
                        placeholder="e.g. France, Japan, Sweden..."
                        autocomplete="off"
                        oninput="window.filterCountrySuggestions(this.value)"
                        onkeydown="window.handleCountryKeydown(event)"
                        style="width:100%; padding: 14px 16px; border: 1.5px solid #d1d5db; border-radius: 10px; font-size:1rem; outline:none; transition: border-color 0.2s;"
                    >
                    <ul id="country-suggestions"
                        style="display:none; position:absolute; top:calc(100% + 4px); left:0; right:0;
                               background:#fff; border:1px solid #e5e7eb; border-radius:10px;
                               box-shadow: 0 8px 24px rgba(0,0,0,0.10); max-height:200px; overflow-y:auto;
                               list-style:none; padding:6px 0; margin:0; z-index:9999;">
                    </ul>
                </div>
                <p id="country-input-error" style="display:none; color:#ef4444; font-size:0.85rem; margin-top:6px; font-weight:500;">
                    ⚠️ Please enter a country name before continuing.
                </p>
                <button
                    class="modal-btn-primary"
                    onclick="window.submitCustomCountry()"
                    style="margin-top: 1.4rem; width: 100%;">
                    Continue →
                </button>
            </div>
        `;
        modalContent.innerHTML = html;
        setTimeout(() => {
            const inp = document.getElementById('custom-country-input');
            if (inp) inp.focus();
        }, 120);
    }

    // 3. Close Modal Function
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        selectedData = {
            destination: '',
            degree: '',
            intake: '',
            course: '',
            name: '',
            email: '',
            phone: '',
            otp: ''
        };
        currentStep = 0;
        isExploreAll = false;
    }

    closeBtn.addEventListener('click', closeModal);

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // 4. Render Step Function
    function renderStep() {
        const step = steps[currentStep];

        let html = '';

        // Dynamic Title Replacement
        let displayTitle = step.title;
        // Replace placeholders like {name}, {destination}, {degree} from selectedData
        Object.keys(selectedData).forEach(key => {
            if (selectedData[key]) {
                const regex = new RegExp(`{${key}}`, 'g');
                displayTitle = displayTitle.replace(regex, selectedData[key]);
            }
        });

        // Fallback for empty placeholders if data is missing (e.g. at start)
        displayTitle = displayTitle.replace(/{.*?}/g, 'Global'); // Simple fallback

        // Add country flag image to title if destination is set
        const countryFlagPath = countryFlags[selectedData.destination] || (selectedData.destination === 'United Kingdom' ? countryFlags['UK'] : (selectedData.destination === 'United States' ? countryFlags['USA'] : ''));
        let flagHTML = '';
        if (countryFlagPath && (step.id === 'degree' || step.id === 'university')) {
            flagHTML = `<img src="${countryFlagPath}" alt="${selectedData.destination}" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover; object-position: center; margin-right: 10px; vertical-align: middle; border: 2px solid #e5e7eb;">`;
        }

        // Header (only for non-split or special split handling)
        if (!step.splitLayout) {
            // Bonus: Show summary at top: Country → Course
            let breadcrumb = '';
            if (currentStep > 0 && selectedData.destination) {
                breadcrumb = `<div style="font-size: 0.75rem; color: #94a3b8; margin-bottom: 8px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">${selectedData.destination} ${selectedData.course ? ` &nbsp;→&nbsp; ${selectedData.course}` : ''}</div>`;
            }

            html += `
            <div class="modal-step-header">
                ${breadcrumb}
                <h2 style="display: flex; align-items: center; gap: 10px;">${flagHTML}${displayTitle}</h2>
                ${step.subtext ? `<p style="color: #64748b; font-size: 0.95rem; margin-top: 4px;">${step.subtext}</p>` : ''}
                <div class="progress-bar-container" style="width:100%; height:4px; background:#eee; margin-top:10px; border-radius: 10px; overflow: hidden;">
                    <div style="width:${((currentStep + 1) / steps.length) * 100}%; height:100%; background: linear-gradient(90deg, #0ea5e9, #2563eb); transition:width 0.4s cubic-bezier(0.4, 0, 0.2, 1);"></div>
                </div>
            </div>
            <div class="step-body">
            `;
        } else {
            html += `<div class="step-body">`; // Wrapper start
        }

        // ------------------
        // RENDER LOGIC
        // ------------------

        // TYPE: OPTIONS / SEARCH-OPTIONS
        if (step.type === 'options' || step.type === 'search-options') {
            html += `<div class="step-options">`;
            step.options.forEach(opt => {
                const isSelected = selectedData[step.id] === opt ? 'selected' : '';
                html += `<div class="step-option-btn ${isSelected}" onclick="window.selectOption('${opt}')">${opt}</div>`;
            });
            html += `</div>`;

            if (step.type === 'search-options') {
                html += `
                <div id="course-accordion" class="course-accordion">
                    <div class="accordion-header" onclick="window.toggleCourseAccordion(event)">
                        <input type="text" id="course-search" placeholder="Explore More Courses" 
                               oninput="window.filterCourses(this.value)" 
                               onclick="event.stopPropagation()"
                               onfocus="window.openCourseAccordion()">
                        <span class="accordion-icon">⌄</span>
                    </div>
                    <div id="course-accordion-content" class="accordion-content">
                        <div class="popular-courses-title">Popular Suggestions:</div>
                        <div id="extra-courses-container" class="extra-courses-list">
                `;
                popularCourses.forEach(course => {
                    html += `<div class="course-tag" onclick="window.selectOption('${course}')">${course}</div>`;
                });
                html += `
                        </div>
                    </div>
                </div>`;
            }
        }

        // TYPE: UNIVERSITY
        else if (step.type === 'university') {
            const country = selectedData.destination || 'Global';
            const countryNormalized = country === 'United Kingdom' ? 'UK' : (country === 'United States' ? 'USA' : country);
            const unis = universitiesData[countryNormalized] || universitiesData[country] || [];
            const selectedUni = selectedData.university || '';

            html += `
                <div id="university-grid" class="university-grid">
            `;

            if (unis.length > 0) {
                // Show top 5 cards
                unis.slice(0, 5).forEach(uniName => {
                    const isSelected = selectedUni === uniName ? 'selected' : '';
                    html += `
                        <div class="uni-card ${isSelected} simple-card" onclick="window.selectUniversity('${uniName}')">
                            <h4 class="uni-name">${uniName}</h4>
                            <div class="uni-check">✓</div>
                        </div>
                    `;
                });
            } else {
                html += `<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748b; font-weight: 500;">No universities available. Please enter manually.</p>`;
            }

            html += `
                </div>
                <div class="modal-btn-wrapper" style="margin-top:25px; display:flex; justify-content:flex-end;">
                    <button id="uni-next-btn" class="modal-btn-primary gradient-btn" onclick="window.nextStep()" style="width: auto; min-width:140px; ${selectedUni ? '' : 'background: #d1d5db; color: #9ca3af; cursor: not-allowed; border:none; shadow:none;'}" ${selectedUni ? '' : 'disabled'}>Next &rarr;</button>
                </div>
            `;
        }

        // TYPE: INPUT (NAME)
        else if (step.type === 'input') {
            html += `
                <input type="text" id="step-input-value" class="name-input-field" placeholder="${step.placeholder}" value="${selectedData[step.id] || ''}">
                <button class="modal-btn-primary" onclick="window.submitName()">Next</button>
            `;
        }

        // TYPE: CONTACT-OTP (MERGED Step 5)
        else if (step.type === 'contact-otp') {
            const phoneVal = selectedData.phone ? `+91 ${selectedData.phone}` : '+91 XXXXXXXXXX';
            html += `
            <div style="max-width: 480px; margin: 0 auto; padding: 10px;">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <h2 style="font-size: 1.5rem; font-weight: 700; color: #0f172a; margin: 0;">Step 3: Tell us about you</h2>
                </div>
                
                <div style="margin-bottom: 1.25rem; text-align: left;">
                    <label style="display: block; font-weight: 500; font-size: 0.95rem; margin-bottom: 6px; color: #1e293b;">Full Name</label>
                    <input type="text" id="contact-name" placeholder="John Doe" value="${selectedData.name || ''}" style="width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; box-sizing: border-box; font-size: 1rem; color: #334155; background: #fff;">
                </div>
                
                <div style="margin-bottom: 1.25rem; text-align: left;">
                    <label style="display: block; font-weight: 500; font-size: 0.95rem; margin-bottom: 6px; color: #1e293b;">Email Address</label>
                    <input type="email" id="contact-email" placeholder="name@example.com" value="${selectedData.email || ''}" style="width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; box-sizing: border-box; font-size: 1rem; color: #334155; background: #fff;">
                </div>
                
                <div style="margin-bottom: 1.25rem; text-align: left;">
                    <label style="display: block; font-weight: 500; font-size: 0.95rem; margin-bottom: 6px; color: #1e293b;">Phone Number</label>
                    <div style="display: flex; gap: 8px;">
                         <select id="phone-country-code" style="width: 110px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; background: white; color: #334155; font-size: 1rem;">
                            <option value="+91">+91 (IN)</option>
                            <option value="+1">+1 (US)</option>
                            <option value="+44">+44 (UK)</option>
                            <option value="+61">+61 (AU)</option>
                         </select>
                         <input type="tel" id="contact-phone" placeholder="9876543210" maxlength="10" value="${selectedData.phone || ''}" style="flex: 1; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; box-sizing: border-box; font-size: 1rem; color: #334155; background: #fff;">
                    </div>
                </div>

                <div id="trigger-wrapper" style="margin-bottom: 2rem;">
                     <button id="continue-trigger-btn" onclick="window.handleTriggerOTP()" style="width: 100%; background: #ffffff; border: 1px solid #3b82f6; color: #2563eb; padding: 12px; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 1rem; display: flex; align-items: center; justify-content: center; gap: 8px; transition: background 0.2s;">
                         <span style="opacity: 0.8">✉️</span> Send Verification Code
                     </button>
                </div>

                <!-- OTP Hidden Section (Revealed on Click) -->
                <div id="otp-inline-section" style="display:none; margin-bottom: 1.5rem; text-align: left; animation: slideDown 0.3s ease-out;">
                    <label style="display: block; font-weight: 600; font-size: 0.95rem; margin-bottom: 10px; color: #1e293b;">Enter 6-Digit Code</label>
                    <div class="otp-inputs-container" style="justify-content: space-between; gap: 6px; margin-bottom: 15px; display: flex;">
                        <input type="text" class="otp-box" maxlength="1" oninput="window.moveFocus(this)" style="width: 46px; height: 50px; text-align: center; font-size: 1.25rem; font-weight: 700; border: 1px solid #cbd5e1; border-radius: 8px; color: #0f172a; background: #fff;">
                        <input type="text" class="otp-box" maxlength="1" oninput="window.moveFocus(this)" style="width: 46px; height: 50px; text-align: center; font-size: 1.25rem; font-weight: 700; border: 1px solid #cbd5e1; border-radius: 8px; color: #0f172a; background: #fff;">
                        <input type="text" class="otp-box" maxlength="1" oninput="window.moveFocus(this)" style="width: 46px; height: 50px; text-align: center; font-size: 1.25rem; font-weight: 700; border: 1px solid #cbd5e1; border-radius: 8px; color: #0f172a; background: #fff;">
                        <input type="text" class="otp-box" maxlength="1" oninput="window.moveFocus(this)" style="width: 46px; height: 50px; text-align: center; font-size: 1.25rem; font-weight: 700; border: 1px solid #cbd5e1; border-radius: 8px; color: #0f172a; background: #fff;">
                        <input type="text" class="otp-box" maxlength="1" oninput="window.moveFocus(this)" style="width: 46px; height: 50px; text-align: center; font-size: 1.25rem; font-weight: 700; border: 1px solid #cbd5e1; border-radius: 8px; color: #0f172a; background: #fff;">
                        <input type="text" class="otp-box" maxlength="1" oninput="window.moveFocus(this)" style="width: 46px; height: 50px; text-align: center; font-size: 1.25rem; font-weight: 700; border: 1px solid #cbd5e1; border-radius: 8px; color: #0f172a; background: #fff;">
                    </div>

                    <div id="otp-inline-error" style="margin-bottom:10px; color: #ef4444; font-size: 0.85rem; visibility: hidden; font-weight: 500;">
                         &#9888; Invalid code. Please try again.
                    </div>

                    <button id="verify-proceed-btn" style="width: 100%; background: #3b82f6; color: white; padding: 12px; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 1rem;" onclick="window.verifyOTP()">Verify &amp; Proceed</button>

                    <div style="margin-top:15px; text-align: center; font-size: 0.9rem; display: flex; flex-direction: column; align-items: center; color: #64748b;">
                        <span id="resend-otp-btn" style="opacity:0.5; pointer-events:none; cursor: pointer; color: #2563eb; font-weight: 600;" onclick="window.handleTriggerOTP()">Resend Code</span>
                        <span id="resend-timer-txt" style="margin-top: 4px;"></span>
                    </div>
                </div>

                <!-- Footer Buttons (Back / Submit) -->
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top: 10px;">
                    <button style="border: 1px solid #cbd5e1; background:#ffffff; padding: 10px 24px; border-radius: 8px; color:#3b82f6; font-weight:600; cursor: pointer; font-size: 0.95rem; display: flex; align-items: center; gap: 6px;" onclick="window.prevStep()">
                        <span style="font-size: 1.1rem; line-height: 1;">&larr;</span> Back
                    </button>
                    <button id="final-submit-btn" style="padding:10px 32px; opacity: 1; background:#93c5fd; color: #ffffff; border: none; border-radius:8px; font-weight: 600; font-size: 0.95rem; cursor: not-allowed;" disabled onclick="window.finishFlow()">Submit</button>
                </div>
            </div>
            `;
        }

        html += `</div>`; // Close step-body

        // Navigation (Back button) - Improved styling
        if (currentStep > 0) {
            html = `
                <div class="modal-nav" style="margin-bottom: 15px;">
                    <button class="step-option-btn" style="border:none; background:transparent; padding:8px 0; color:#666; display:flex; align-items:center; gap:6px; font-size:0.95rem; font-weight:500; cursor:pointer; transition: color 0.2s;" onclick="window.prevStep()" onmouseover="this.style.color='#0ea5e9'" onmouseout="this.style.color='#666'">
                        <span style="font-size:1.1rem;">←</span> Prev
                    </button>
                </div>
            ` + html;
        }

        modalContent.innerHTML = html;

        // Focus input if text field
        if (step.type === 'input') {
            setTimeout(() => document.getElementById('step-input-value').focus(), 100);
        }
        if (step.type === 'otp') {
            setTimeout(() => document.querySelector('.otp-box').focus(), 100);
        }
    }

    // 5. Global Functions for Inline OnClick (attached to window)
    window.selectOption = (value) => {
        const step = steps[currentStep];
        selectedData[step.id] = value;

        // Auto-advance for options
        window.nextStep();
    };

    window.selectUniversity = (value) => {
        selectedData.university = value;
        // Re-render to show selection highlight and enable next button
        renderStep();
        // Optional: auto-advance if user wants it, but the prompt says 
        // "Disable Next button until user selects", implying a Next button exists.
        // However, most steps auto-advance. Let's make it more solid with visibility.
    };

    window.filterUniversities = (query) => {
        const q = query.toLowerCase();
        const cards = document.querySelectorAll('.uni-card');
        cards.forEach(card => {
            const name = card.querySelector('.uni-name').innerText.toLowerCase();
            if (name.includes(q)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    };

    window.submitName = () => {
        const input = document.getElementById('step-input-value');
        if (input && input.value.trim() !== '') {
            selectedData.name = input.value.trim();
            // Proceed to next step (Contact)
            nextStep();
        } else {
            alert('Please enter your name.');
        }
    };

    window.prevStep = () => {
        if (currentStep > 0) {
            currentStep--;
            renderStep();
        } else if (currentStep === 0 && isExploreAll) {
            // Go back to the custom country input step
            currentStep = -1;
            renderCountryInputStep();
        }
    };

    // Submit the custom country from "Explore All" flow
    window.submitCustomCountry = () => {
        const input = document.getElementById('custom-country-input');
        const errorEl = document.getElementById('country-input-error');
        const val = input ? input.value.trim() : '';
        if (!val) {
            if (errorEl) errorEl.style.display = 'block';
            if (input) input.style.borderColor = '#ef4444';
            return;
        }
        selectedData.destination = val;
        currentStep = 0;
        renderStep();
    };

    // Live filter country suggestions
    window.filterCountrySuggestions = (query) => {
        const list = document.getElementById('country-suggestions');
        const input = document.getElementById('custom-country-input');
        const errorEl = document.getElementById('country-input-error');
        if (!list) return;
        if (errorEl) errorEl.style.display = 'none';
        if (input) input.style.borderColor = '#d1d5db';

        if (!query.trim()) { list.style.display = 'none'; return; }
        const q = query.toLowerCase();
        const matches = popularCountries.filter(c => c.toLowerCase().includes(q)).slice(0, 8);
        if (!matches.length) { list.style.display = 'none'; return; }
        list.innerHTML = matches.map(c => `
            <li onclick="window.pickCountrySuggestion('${c}')"
                style="padding: 10px 16px; cursor:pointer; font-size:0.95rem; color:#1f2937;
                       transition: background 0.15s; border-radius: 6px;"
                onmouseover="this.style.background='#f0f9ff'"
                onmouseout="this.style.background=''"
            >${c}</li>
        `).join('');
        list.style.display = 'block';
    };

    // Pick a suggestion from the dropdown
    window.pickCountrySuggestion = (country) => {
        const input = document.getElementById('custom-country-input');
        const list = document.getElementById('country-suggestions');
        if (input) input.value = country;
        if (list) list.style.display = 'none';
    };

    // Keyboard: Enter key submits, Escape closes suggestions
    window.handleCountryKeydown = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); window.submitCustomCountry(); }
        if (e.key === 'Escape') {
            const list = document.getElementById('country-suggestions');
            if (list) list.style.display = 'none';
        }
    };

    // Close suggestions when clicking outside
    document.addEventListener('click', (e) => {
        const list = document.getElementById('country-suggestions');
        const input = document.getElementById('custom-country-input');
        if (list && input && !input.contains(e.target) && !list.contains(e.target)) {
            list.style.display = 'none';
        }
    });

    window.nextStep = function() {
        if (currentStep < steps.length - 1) {
            currentStep++;
            renderStep();
        } else {
            finishFlow();
        }
    };

    function nextStep() {
        window.nextStep();
    }

    // Merged Contact & OTP Logic
    let resendTimer = null;
    let otpSent = false;

    window.handleTriggerOTP = async () => {
        const name = document.getElementById('contact-name') ? document.getElementById('contact-name').value.trim() : '';
        const email = document.getElementById('contact-email').value.trim();
        const phone = document.getElementById('contact-phone').value.trim();
        const code = document.getElementById('phone-country-code').value;

        if (!name) {
            alert('Please enter your full name.');
            return;
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        if (!phone || phone.length < 10) {
            alert('Please enter a valid 10-digit phone number.');
            return;
        }

        selectedData.name = name;
        selectedData.email = email;
        selectedData.phone = phone;

        // Disable button during request
        const triggerBtn = document.getElementById('continue-trigger-btn');
        const originalText = triggerBtn.innerText;
        triggerBtn.innerText = 'Sending OTP...';
        triggerBtn.disabled = true;

        // Send OTP via backend
        const response = await API_CONFIG.post('SEND_OTP', {
            phone: phone,
            form_type: 'study_abroad'
        });

        if (response.success) {
            otpSent = true;
            // 1. Reveal OTP Section
            const otpSection = document.getElementById('otp-inline-section');
            const displayPhone = document.getElementById('display-phone-otp');

            if (displayPhone) displayPhone.innerText = code + phone;
            if (otpSection) {
                otpSection.style.display = 'block';
                // Focus first box
                setTimeout(() => {
                    const firstBox = document.querySelector('.otp-box');
                    if (firstBox) firstBox.focus();
                }, 100);
            }
            if (triggerBtn) {
                triggerBtn.innerText = '✓ OTP Sent';
                triggerBtn.style.opacity = '0.7';
                triggerBtn.style.pointerEvents = 'none';
            }

            // 2. Start Countdown
            startCountdown();
        } else {
            alert(response.message || 'Failed to send OTP. Please try again.');
            triggerBtn.innerText = originalText;
            triggerBtn.disabled = false;
        }
    };

    function startCountdown() {
        let seconds = 60;
        const timerText = document.getElementById('resend-timer-txt');
        const resendBtn = document.getElementById('resend-otp-btn');

        if (resendTimer) clearInterval(resendTimer);
        if (resendBtn) {
            resendBtn.style.opacity = '0.5';
            resendBtn.style.pointerEvents = 'none';
        }

        resendTimer = setInterval(() => {
            seconds--;
            if (timerText) timerText.innerText = `Resend in ${seconds}s`;

            if (seconds <= 0) {
                clearInterval(resendTimer);
                if (timerText) timerText.innerText = '';
                if (resendBtn) {
                    resendBtn.style.opacity = '1';
                    resendBtn.style.pointerEvents = 'auto';
                }
            }
        }, 1000);
    }

    // OTP Handler Redefined
    window.verifyOTP = async () => {
        const inputs = document.querySelectorAll('.otp-box');
        let otp = '';
        inputs.forEach(input => otp += input.value);

        if (otp.length !== 6) {
            alert('Please enter 6-digit OTP.');
            return;
        }

        const verifyBtn = document.getElementById('verify-proceed-btn');
        const originalText = verifyBtn.innerText;
        verifyBtn.innerText = 'Verifying...';
        verifyBtn.disabled = true;

        // Call backend to verify OTP
        const response = await API_CONFIG.post('VERIFY_STUDY_ABROAD', {
            action: 'verify_otp',
            otp: otp
        });

        if (response.success) {
            const errorEl = document.getElementById('otp-inline-error');
            const submitBtn = document.getElementById('final-submit-btn');

            if (errorEl) errorEl.style.visibility = 'hidden';
            if (verifyBtn) {
                verifyBtn.innerText = '✓ Verified Successfully';
                verifyBtn.style.background = '#059669'; // Emerald 600
                verifyBtn.style.pointerEvents = 'none';
            }
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.cursor = 'pointer';
                submitBtn.style.background = '#2563eb'; // Blue 600
            }
        } else {
            const errorEl = document.getElementById('otp-inline-error');
            // Show the real server message (expired, invalid, rate-limited etc.)
            const msg = response.message || 'Invalid OTP. Please try again.';
            if (errorEl) {
                errorEl.style.visibility = 'visible';
                errorEl.innerText = '⚠ ' + msg;
            } else {
                alert(msg);
            }
            verifyBtn.innerText = originalText;
            verifyBtn.disabled = false;
        }
    };

    // OTP Input Auto-Move (typing forward)
    window.moveFocus = (element) => {
        if (element.value.length >= 1) {
            const next = element.nextElementSibling;
            if (next && next.classList.contains('otp-box')) next.focus();
        }
    };

    // OTP Paste Handler — fills all boxes when user pastes a 6-digit code
    document.addEventListener('paste', (e) => {
        if (!e.target.classList.contains('otp-box')) return;
        const pasted = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6);
        if (pasted.length < 2) return; // let normal input handle single digits
        e.preventDefault();
        const boxes = document.querySelectorAll('.otp-box');
        pasted.split('').forEach((digit, i) => {
            if (boxes[i]) boxes[i].value = digit;
        });
        // Focus the last filled box or next empty one
        const lastFilled = Math.min(pasted.length, boxes.length - 1);
        if (boxes[lastFilled]) boxes[lastFilled].focus();
    });

    // Add event listener for backspace on OTP inputs
    document.addEventListener('keydown', (e) => {
        if (e.target.classList.contains('otp-box') && e.key === 'Backspace' && e.target.value.length === 0) {
            const prev = e.target.previousElementSibling;
            if (prev && prev.classList.contains('otp-box')) prev.focus();
        }
    });

    window.filterCourses = (query) => {
        const container = document.getElementById('extra-courses-container');
        const accordion = document.getElementById('course-accordion');
        if (!container) return;

        // Auto-open if typing
        if (query.trim() !== '' && accordion && !accordion.classList.contains('open')) {
            window.openCourseAccordion();
        }

        const filtered = popularCourses.filter(c => c.toLowerCase().includes(query.toLowerCase()));
        let html = '';
        if (filtered.length > 0) {
            filtered.forEach(course => {
                html += `<div class="course-tag" onclick="window.selectOption('${course}')">${course}</div>`;
            });
        } else {
            html = `<div style="font-size: 0.85rem; color: #999; width: 100%; text-align: center; padding: 10px;">No matching courses found. Try searching something else!</div>`;
        }
        container.innerHTML = html;
    };

    window.toggleCourseAccordion = (e) => {
        const accordion = document.getElementById('course-accordion');
        if (accordion) {
            accordion.classList.toggle('open');
        }
    };

    window.openCourseAccordion = () => {
        const accordion = document.getElementById('course-accordion');
        if (accordion && !accordion.classList.contains('open')) {
            accordion.classList.add('open');
        }
    };

    window.finishFlow = function () {
        console.log('Final Data:', selectedData);

        // Show processing message
        const modal = document.getElementById('eligibility-modal');
        const submitBtn = document.getElementById('final-submit-btn');
        if (submitBtn) {
            submitBtn.innerText = 'Processing...';
            submitBtn.disabled = true;
        }

        // Extract country code from input
        const countryCodeInput = document.getElementById('phone-country-code');
        const countryCode = countryCodeInput ? countryCodeInput.value : '+91';

        // Submit study abroad data to backend
        API_CONFIG.post('VERIFY_STUDY_ABROAD', {
            action: 'submit',
            name: selectedData.name,
            email: selectedData.email,
            phone: selectedData.phone,
            country_code: countryCode,
            country: selectedData.destination,
            degree: selectedData.degree,
            course: selectedData.course,
            university: selectedData.university,
            intake: selectedData.intake
        }).then(response => {
            if (response.success) {
                // Show beautiful success screen inside the modal
                modalContent.innerHTML = `
                    <div style="text-align:center; padding: 2rem 1rem;">
                        <div style="font-size: 4rem; margin-bottom: 1rem;">🎉</div>
                        <h2 style="font-size: 1.6rem; font-weight: 800; color: #0f172a; margin-bottom: 0.75rem;">You're All Set!</h2>
                        <p style="color: #475569; font-size: 1rem; margin-bottom: 0.5rem;">
                            Thank you, <strong>${selectedData.name || 'there'}</strong>! We've received your enquiry.
                        </p>
                        <p style="color: #475569; font-size: 0.95rem; margin-bottom: 2rem;">
                            Our expert counsellor will call you on <strong>+91 ${selectedData.phone || ''}</strong> within 24 hours.
                        </p>
                        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 1rem; margin-bottom: 2rem; text-align: left;">
                            <p style="margin:0; font-size:0.9rem; color:#166534;">✓ &nbsp;Application submitted successfully</p>
                            <p style="margin:4px 0 0; font-size:0.9rem; color:#166534;">✓ &nbsp;Counsellor notified</p>
                            <p style="margin:4px 0 0; font-size:0.9rem; color:#166534;">✓ &nbsp;Confirmation sent to ${selectedData.email || 'your email'}</p>
                        </div>
                        <button onclick="document.getElementById('eligibility-modal').style.display='none'; document.body.style.overflow='';" style="background: linear-gradient(135deg, #0ea5e9, #6366f1); color: white; border: none; padding: 14px 40px; border-radius: 50px; font-weight: 700; font-size: 1rem; cursor: pointer; box-shadow: 0 4px 15px rgba(99,102,241,0.3);">
                            Close
                        </button>
                    </div>
                `;

                // Reset internal data
                selectedData = { destination: '', degree: '', intake: '', course: '', name: '', email: '', phone: '' };
                currentStep = 0;
                isExploreAll = false;
            } else {
                alert(response.message || 'An error occurred. Please try again.');
                if (submitBtn) {
                    submitBtn.innerText = 'Submit';
                    submitBtn.disabled = false;
                }
            }
        }).catch(error => {
            console.error('Submission error:', error);
            alert('An error occurred. Please try again.');
            if (submitBtn) {
                submitBtn.innerText = 'Submit';
                submitBtn.disabled = false;
            }
        });
    }
});
