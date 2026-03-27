document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
       1. GLOBAL UTILITIES
       ========================================= */

  // Global WhatsApp Redirect Utility
  window.handleWhatsAppRedirect = function (subject) {
    const waNumber = "916300810337";
    let message = `Hello Ayush EduVibe, I am interested in: ${subject}. Please guide me on this.`;

    sessionStorage.setItem("wa_submitted", "true");

    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
  };

  // Helper to format currency/text if needed
  const formatMoney = (amount) => `${amount}`;

  /* =========================================
       2. MOBILE MENU
       ========================================= */
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const isActive = navLinks.classList.toggle("active");
      mobileMenuBtn.innerHTML = isActive ? "&#10005;" : "&#9776;"; // Toggle X and Hamburger
    });

    // Close menu when clicking a link (improves UX on mobile)
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        mobileMenuBtn.innerHTML = "&#9776;";
      });
    });
  }

  /* =========================================
       2b. SCROLL EFFECT (Fixed Header Shadow)
       ========================================= */
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  /* =========================================
       3. DYNAMIC CONTENT RENDERING
       ========================================= */

  /* =========================================
       3. DYNAMIC CONTENT RENDERING
       ========================================= */

  // (Code removed as per user request to delete Top Universities section)

  // Portal logic removed - transitioning to consultation flow.

  // Render Jobs (Jobs Page)
  const jobsContainer = document.getElementById("jobs-list");
  const jobSearchInput = document.getElementById("job-search");

  if (jobsContainer && typeof APP_DATA !== "undefined") {
    renderJobs(APP_DATA.jobs);

    // Search Filter
    if (jobSearchInput) {
      jobSearchInput.addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = APP_DATA.jobs.filter(
          (job) =>
            job.title.toLowerCase().includes(term) ||
            job.company.toLowerCase().includes(term) ||
            job.location.toLowerCase().includes(term),
        );
        renderJobs(filtered);
      });
    }
  }

  function renderJobs(data) {
    jobsContainer.innerHTML = "";
    if (data.length === 0) {
      jobsContainer.innerHTML =
        '<p class="text-center">No jobs found matching your criteria.</p>';
      return;
    }
    data.forEach((job) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
                <div class="flex-between" style="width: 100%; margin-bottom: 0.75rem; align-items: flex-start;">
                    <h3 style="margin: 0; font-size: 1.25rem;">${job.title}</h3>
                    <span class="tag ${job.tagClass}">${job.type}</span>
                </div>
                <div class="job-meta">
                    <span>🏢 ${job.company}</span>
                    <span>•</span>
                    <span>📍 ${job.location}</span>
                </div>
                <p class="job-salary">${job.salary}</p>
                <button class="btn btn-secondary btn-full mt-auto" onclick="applyForJob(this, '${job.title}')">Apply Now</button>
            `;
      jobsContainer.appendChild(card);
    });
  }

  // Global function for onclick events (Redirects to WhatsApp)
  window.applyForJob = function (btn, jobTitle) {
    const waNumber = "916300810337";
    const message = `Hello, I want to apply for the "${jobTitle}" position at Ayush EduVibe. Please find my resume attached.`;
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

    // user feedback
    const originalText = btn.innerText;
    btn.innerText = "Opening WhatsApp... 📲";
    btn.style.background = "var(--primary)";
    btn.style.color = "white";

    // Save to local storage (Mock Tracking)
    const applications = JSON.parse(
      localStorage.getItem("myApplications") || "[]",
    );
    applications.push({ job: jobTitle, date: new Date().toLocaleDateString() });
    localStorage.setItem("myApplications", JSON.stringify(applications));

    // Redirect after a small delay
    setTimeout(() => {
      window.open(waUrl, "_blank");
      btn.innerText = "Redirected! ✓";

      setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = "";
        btn.style.color = "";
      }, 3000);
    }, 800);
  };

  // Render Exams (Exams Page)
  const examsFreeContainer = document.getElementById("exams-free-list");
  const examsPaidContainer = document.getElementById("exams-paid-list");

  if (
    examsFreeContainer &&
    examsPaidContainer &&
    typeof APP_DATA !== "undefined"
  ) {
    examsFreeContainer.innerHTML = "";
    examsFreeContainer.className = ""; // Remove default auto-grid

    // 1. Split items
    const isExamTest = (e) => !e.isFeatured && !e.points;
    const examTests = APP_DATA.exams.free.filter(isExamTest);
    const promoBanners = APP_DATA.exams.free.filter((e) => !isExamTest(e));

    // 2. Render Exam Tests Grid (4 columns)
    const testsContainer = document.createElement("div");
    testsContainer.className = "premium-exam-grid";

    examTests.forEach((exam) => {
      const card = document.createElement("div");
      card.className = "premium-exam-card";
      card.setAttribute("onclick", `window.open('${exam.link}', '_blank')`);
      card.innerHTML = `
        <div class="pec-icon-box">
            <span class="pec-icon">${exam.icon}</span>
        </div>
        <div class="pec-info">
            <h3>${exam.name}</h3>
            ${exam.desc ? `<p>${exam.desc}</p>` : ""}
        </div>
        <div class="pec-arrow">→</div>
      `;
      testsContainer.appendChild(card);
    });
    examsFreeContainer.appendChild(testsContainer);

    // 3. Render Promo Banners (Flexible grid)
    const bannersContainer = document.createElement("div");
    bannersContainer.className = "premium-promo-grid";

    promoBanners.forEach((banner) => {
      const card = document.createElement("div");
      // Add a specific class if it's the "Closing Soon" one so we can style it differently
      const cardStyleClass = banner.isFeatured ? "promo-card-featured" : "promo-card-standard";
      card.className = `premium-promo-card ${cardStyleClass}`;

      const pointsHtml = banner.points
        ? `
          <ul class="premium-promo-points">
              ${banner.points.map((p) => `<li><span class="promo-check-icon">✓</span> ${p}</li>`).join("")}
          </ul>
        `
        : "";

      card.innerHTML = `
        ${banner.isFeatured ? '<div class="promo-badge">🔥 RECOMMENDED</div>' : ""}
        <div class="promo-top-content">
            <div class="promo-icon-large">${banner.icon}</div>
            <div class="promo-text-content">
                <h3>${banner.name}</h3>
                <p>${banner.desc}</p>
                ${pointsHtml}
            </div>
        </div>
        <div class="promo-action-area">
            ${banner.buttons ?
          banner.buttons.map(btn => `<button class="btn-premium-solid" onclick="window.open('${btn.link}', '_blank')">${btn.text}</button>`).join('') :
          `<button class="btn-premium-solid" onclick="${banner.link ? `window.open('${banner.link}', '_blank')` : `handleWhatsAppRedirect('${banner.name}')`}">
                    ${banner.btnText || "Learn More"}
                </button>`
        }
        </div>
      `;
      bannersContainer.appendChild(card);
    });
    examsFreeContainer.appendChild(bannersContainer);

    // Render Paid
    examsPaidContainer.innerHTML = "";
    examsPaidContainer.className = "premium-paid-grid modern-pricing-grid auto-grid"; // keep auto-grid for responsive

    APP_DATA.exams.paid.forEach((exam) => {
      const card = document.createElement("div");
      // Add 'popular' class if the pack is popular
      card.className = "modern-pricing-card " + (exam.isPopular ? "popular-card" : "");
      card.style.setProperty("--theme-color", exam.color);

      // Icon array for feature list (alternating generic icons or relying on the first word)
      // Icon array for feature list (alternating generic icons or relying on the first word)
      const getIcon = (featStr) => {
        return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
      };

      const featuresList = exam.features
        .map(
          (f) => `
            <li>
                <span class="feat-styled-icon" style="color: ${exam.color};">
                    ${getIcon(f.text)}
                </span> 
                <span class="feat-text-wrapper">
                    ${f.text} 
                    ${f.highlight ? `<span class="badge-feature">${f.highlight}</span>` : ''}
                </span>
            </li>
          `,
        )
        .join("");

      const bonusesList = exam.bonuses
        ? exam.bonuses.map((b) => `
            <li class="bonus-row">
                <span class="feat-styled-icon" style="color: #ec4899;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </span>
                <span style="font-weight: 600; color: #1f2937;">${b}</span>
            </li>
        `).join("")
        : '';

      const popularRibbon = exam.isPopular
        ? `<div class="popular-ribbon"><span class="ribbon-star">★</span> MOST POPULAR</div>`
        : '';

      const topFloatingIcon = (exam.icon && !exam.isPopular)
        ? `<div class="top-floating-icon" style="background: ${exam.color};">${exam.icon}</div>`
        : '';

      card.innerHTML = `
        ${popularRibbon}
        <div class="card-header-flex-container">
          ${topFloatingIcon}
          ${exam.urgentBadge ? `<div class="urgent-badge">${exam.urgentBadge}</div>` : ''}
          <div class="price-display-block">
            ${exam.originalPrice ? `<div class="original-price"><strike>${exam.originalPrice}</strike></div>` : ''}
            <div class="price-amount-wrap"><span class="price-amount" style="color: ${exam.color};">${exam.price}</span></div>
          </div>
        </div>
        ${exam.saveLabel ? `<div class="save-label" style="background: ${exam.color}15; color: ${exam.color}; margin-top: 10px; margin-bottom: 12px;">${exam.saveLabel}</div>` : ''}
        <div class="paid-card-header">
            <div class="price-block" style="display: none;">
                ${exam.saveLabel ? `<div class="save-label" style="background: ${exam.color}15; color: ${exam.color};">${exam.saveLabel}</div>` : ''}
            </div>
            <h3 class="pack-title">${exam.name}</h3>
            ${exam.tag ? `<div class="pack-tag" ${exam.tag.includes('Best Value') ? `style="background: #e0f2fe; color: #0369a1;"` : `style="background: #fdf6b2; color: #723b13;"`}>${exam.tag}</div>` : ''}
            <div class="modern-divider"></div>
        </div>
        <div class="paid-card-body">
            <ul class="paid-features-list modern-features">
                ${featuresList}
                ${bonusesList}
                ${exam.duration ? `
                <li class="duration-row" style="margin-top: 8px; padding-top: 14px; border-top: 1px dashed #e2e8f0;">
                    <span class="feat-styled-icon" style="color: ${exam.color};">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                    </span> 
                    <span style="font-weight: 700; color: #334155;">${exam.duration}</span>
                </li>
                ` : ''}
            </ul>
        </div>
        <div class="paid-card-action">
            <button class="btn-modern-solid interactive-btn" style="background: linear-gradient(135deg, ${exam.color}, ${exam.color}dd); color: white; box-shadow: 0 4px 15px ${exam.color}40;" 
                onclick="handleWhatsAppRedirect('I want to buy the ${exam.name} for ${exam.price}')">
                ${exam.btnText || "Get Access Now"} →
            </button>
            <div class="student-success-indicator">
                ⭐ 4.9 Rating by Students
            </div>
        </div>
      `;
      examsPaidContainer.appendChild(card);
    });
  }

  // Render Accommodation (Services Page)
  const accomContainer = document.getElementById("accom-list");
  if (accomContainer && typeof APP_DATA !== "undefined") {
    accomContainer.innerHTML = ""; // Clear loading message
    APP_DATA.accommodation.forEach((item) => {
      const card = document.createElement("div");
      card.className = "premium-country-card";
      card.innerHTML = `
                <div class="dest-img-wrap">
                    <img src="${item.image}" alt="${item.title}">
                    <div class="dest-overlay"></div>
                </div>
                <div class="dest-content">
                    <h3 style="margin-bottom: 0px; font-size: 1.4rem;">${item.title}</h3>
                    <p style="color: #64748b; font-size: 0.95rem; margin-bottom: 1.5rem;">📍 ${item.location}</p>
                    <div class="dest-stats" style="margin-top: auto; display: flex; align-items: center; justify-content: space-between;">
                        <span style="color: #2563eb; font-weight: 800; font-size: 1.25rem;">${item.price}</span>
                        <button class="btn-premium-solid" style="padding: 10px 20px; font-size: 0.95rem;" onclick="handleWhatsAppRedirect('I want to inquire about accommodation: ${item.title} at ${item.location}')">Inquire</button>
                    </div>
                </div>
            `;
      accomContainer.appendChild(card);
    });
  }

  /* =========================================
       4. REGISTRATION WIZARD
       ========================================= */
  /* =========================================
       4. REGISTRATION WIZARD (ENHANCED)
       ========================================= */
  const wizardForm = document.getElementById("wizard-form");
  if (wizardForm) {
    let currentStep = 1;
    const totalSteps = 3;
    const formData = {};

    const nextBtns = document.querySelectorAll("[data-next]");
    const prevBtns = document.querySelectorAll("[data-prev]");
    const steps = document.querySelectorAll(".step-content");

    // Qualification & Branch Logic
    const qualSelect = document.getElementById("reg-qualification");
    const specContainer = document.getElementById("specialization-container");
    const specSelect = document.getElementById("reg-specialization");

    if (qualSelect && typeof BRANCH_DATA !== "undefined") {
      qualSelect.addEventListener("change", (e) => {
        const qual = e.target.value;
        specContainer.style.display = "none";
        specSelect.innerHTML = "";

        let options = [];
        // Check if branch data exists for this qualification
        if (BRANCH_DATA[qual]) {
          if (Array.isArray(BRANCH_DATA[qual])) {
            options = BRANCH_DATA[qual];
          } else if (typeof BRANCH_DATA[qual] === "object") {
            // It's grouped (like B.Tech with categories)
            // flattened for dropdown, or use optgroups
            for (const [group, branches] of Object.entries(BRANCH_DATA[qual])) {
              const optGroup = document.createElement("optgroup");
              optGroup.label = group;
              branches.forEach((b) => {
                const opt = document.createElement("option");
                opt.value = b;
                opt.textContent = b;
                optGroup.appendChild(opt);
              });
              specSelect.appendChild(optGroup);
            }
            specContainer.style.display = "block";
            return; // Done for grouped
          } else if (BRANCH_DATA[qual].Streams) {
            options = BRANCH_DATA[qual].Streams;
          } else if (BRANCH_DATA[qual].Specializations) {
            options = BRANCH_DATA[qual].Specializations;
          } else if (BRANCH_DATA[qual].Courses) {
            options = BRANCH_DATA[qual].Courses;
          }
        }

        if (options.length > 0) {
          options.forEach((optVal) => {
            const opt = document.createElement("option");
            opt.value = optVal;
            opt.textContent = optVal;
            specSelect.appendChild(opt);
          });
          specContainer.style.display = "block";
        }
      });
    }

    // Password Strength Logic
    const passInput = document.getElementById("reg-password");
    const passStrength = document.getElementById("pass-strength");
    if (passInput) {
      passInput.addEventListener("input", (e) => {
        const val = e.target.value;
        if (val.length === 0) {
          passStrength.innerText = "Weak";
          passStrength.style.color = "#bbb";
        } else if (val.length < 6) {
          passStrength.innerText = "Too Short";
          passStrength.style.color = "red";
        } else if (val.length < 10) {
          passStrength.innerText = "Medium";
          passStrength.style.color = "orange";
        } else {
          passStrength.innerText = "Strong";
          passStrength.style.color = "#00ff88";
        }
      });
    }

    function validateStep(step) {
      if (step === 1) {
        const name = document.getElementById("reg-name").value.trim();
        const phone = document.getElementById("reg-phone").value.trim();

        if (!name || !phone) {
          alert("Please fill in all required fields");
          return false;
        }

        formData.name = name;
        formData.phone = phone;
      }
      if (step === 2) {
        const qual = document.getElementById("reg-qualification").value;
        if (!qual) {
          alert("Please select your qualification.");
          return false;
        }
        formData.qualification = qual;
        formData.interest = document.getElementById("reg-interest").value;
        const spec = document.getElementById("reg-specialization").value;
        if (
          spec &&
          document.getElementById("specialization-container").style.display !==
          "none"
        ) {
          formData.specialization = spec;
        }
      }
      if (step === 3) {
        const pass = document.getElementById("reg-password").value;
        if (pass.length < 8) {
          alert("Password must be at least 8 characters long.");
          return false;
        }
        formData.password = pass; // In real app, never store plain text
      }
      return true;
    }

    function showStep(step) {
      steps.forEach((s, index) => {
        s.style.display = index + 1 === step ? "block" : "none";
      });
      const indicators = document.querySelectorAll(".wizard-steps .step");
      indicators.forEach((s, index) => {
        if (index + 1 <= step) s.classList.add("active");
        else s.classList.remove("active");
      });
      currentStep = step;
    }

    nextBtns.forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!validateStep(currentStep)) return;

        if (currentStep < totalSteps) {
          showStep(currentStep + 1);
        } else {
          // Final Submission - Send to Backend
          formData.registeredAt = new Date().toISOString();

          const btn = document.querySelector("#step3 button[data-next]");
          const originalText = btn.innerText;
          btn.innerText = "Creating Account...";
          btn.disabled = true;

          // Send registration data to backend
          const response = await API_CONFIG.post("SAVE_REGISTRATION", {
            name: formData.name,
            phone: formData.phone,
            email: formData.email || "",
            qualification: formData.qualification,
            interest: formData.interest,
            specialization: formData.specialization || "",
            password: formData.password,
          });

          if (response.success) {
            alert(
              "🎉 Account created successfully! \n\nYou can now access your dashboard.",
            );

            // Store user session
            localStorage.setItem(
              "userProfile",
              JSON.stringify({
                name: formData.name,
                phone: formData.phone,
                email: formData.email,
                qualification: formData.qualification,
              }),
            );
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("portal_session", formData.phone);

            // Redirect to dashboard
            setTimeout(() => {
              window.location.href = "portal-dashboard.html";
            }, 1500);
          } else {
            alert(
              "Error: " +
              (response.message ||
                "Failed to create account. Please try again."),
            );
            btn.innerText = originalText;
            btn.disabled = false;
          }
        }
      });
    });

    prevBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (currentStep > 1) showStep(currentStep - 1);
      });
    });

    showStep(1);
  }

  /* =========================================
       5. GENERAL TAB LOGIC
       ========================================= */
  // If any tabs exist
  const tabBtns = document.querySelectorAll(".tab-btn");
  if (tabBtns.length > 0) {
    // Logic handled in specific pages if needed,
    // generally handled by specific IDs in my implementation above.
  }
});

/* =========================================
   6. GUIDANCE TAB SWITCHER (Added for Index Page)
   ========================================= */
window.switchGuidance = function (index) {
  // 1. Update Menu Items
  const menuItems = document.querySelectorAll(".guidance-item");
  menuItems.forEach((item, idx) => {
    if (idx === index) item.classList.add("active");
    else item.classList.remove("active");
  });

  // 2. Hide All Panels
  const panels = document.querySelectorAll(".guidance-panel");
  panels.forEach((panel) => {
    panel.classList.remove("active");
    panel.style.display = "none"; // Ensure hidden
  });

  // 3. Show Selected Panel
  const selectedPanel = document.getElementById("guidance-panel-" + index);
  if (selectedPanel) {
    selectedPanel.classList.add("active");
    // Remove inline display:none so CSS grid takes over
    selectedPanel.style.display = "";
  }
};
