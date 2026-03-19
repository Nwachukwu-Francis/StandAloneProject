const faqs = [
  {
    category: "Courses & Curriculum",
    items: [
      {
        q: "What courses does TechCrush offer?",
        a: "We offer courses in Frontend Development, Backend Development, UI/UX Design, Data Analytics, Data Science, Cybersecurity, Digital Marketing, Product Management, Web3 Development, AI & Machine Learning, Virtual Assistant, Technical Writing, Business Analysis, and Project Management."
      },
      {
        q: "How long does a course take to complete?",
        a: "Our courses are designed to be completed within 12 weeks, and students also get 3 months of mentorship and guidance from their tutor after the course."
      },
      {
        q: "How are the courses delivered?",
        a: "Courses are delivered through an online platform with interactive learning modules, quizzes, practical projects, and collaborative exercises. The focus is on hands-on learning so you walk away with real, usable skills."
      },
      {
        q: "Is there a community where I can connect with other learners?",
        a: "Yes. TechCrush has an online community forum where learners connect, collaborate, and share knowledge. We also host live webinars and interactive sessions regularly."
      }
    ]
  },
  {
    category: "Admissions & Enrollment",
    items: [
      {
        q: "Do I need any prior experience to join?",
        a: "No, most of our courses are beginner-friendly and designed to take you from zero to skilled. Some advanced tracks may build on foundational knowledge, which will be clearly stated on the course page."
      },
      {
        q: "How do I enroll in a course?",
        a: "You can enroll directly on our website at techcrush.pro. You can either pay outrightly or apply for a scholarship depending on the available openings for that cohort."
      }
    ]
  },
  {
    category: "Scholarships & Pricing",
    items: [
      {
        q: "Do you offer scholarships?",
        a: "Yes, we offer scholarships based on a selection quota per cohort. Openings are limited and depend on specified sponsors and selection criteria. Check our website regularly for updates on when applications open."
      },
      {
        q: "Will my scholarship application be automatically approved?",
        a: "No, selection is not automatic. It is based on a quota per cohort and depends on the sponsors' criteria and other factors. Applicants are selected on a first-come, first-served basis, so apply as soon as the window opens."
      },
      {
        q: "Are there affordable pricing options?",
        a: "Yes. We offer affordable pricing models for our learn-on-demand enrollment. You can pay outrightly or explore scholarship options if you qualify."
      }
    ]
  },
  {
    category: "Certification & Career Support",
    items: [
      {
        q: "Will I get a certificate after completing a course?",
        a: "Yes. You will receive a certificate upon successful completion of any TechCrush course. Our certificates are globally recognized, issued and accredited by the American Council of Training and Development (ACTD, USA) and the Skills Development Council (SDC, Canada)."
      },
      {
        q: "Does TechCrush help with job placement?",
        a: "Yes. Each course curriculum includes access to mentorship, career counseling, resume building, interview preparation, and job placement assistance. We also have partnerships with top tech companies for internship and hiring opportunities."
      }
    ]
  },
  {
    category: "Payments & Withdrawals",
    items: [
      {
        q: "When are withdrawal requests processed?",
        a: "All withdrawal requests are processed and paid out on the second Friday and the last Friday of every month."
      },
      {
        q: "How does the affiliate program work?",
        a: "You can earn by promoting TechCrush courses as an affiliate. Fill out the registration form and our team will review and either approve or decline your application. Affiliates earn 10% commission per sale, and this increases to 15% after 20 successful sales. Your first commission is paid after your second successful referral."
      }
    ]
  }
];

const container = document.getElementById("faq-container");

faqs.forEach(function(section) {
  const cat = document.createElement("div");
  cat.className = "faq-category";

  const heading = document.createElement("h2");
  heading.textContent = section.category;
  cat.appendChild(heading);

  section.items.forEach(function(item) {
    const wrapper = document.createElement("div");
    wrapper.className = "accordion";

    wrapper.innerHTML = `
      <button class="acc-header">
        ${item.q}
        <span class="acc-icon">▾</span>
      </button>
      <div class="acc-body">
        <p>${item.a}</p>
      </div>
    `;

    const header = wrapper.getElementsByClassName("acc-header")[0];
    const body = wrapper.getElementsByClassName("acc-body")[0];
    const icon = wrapper.getElementsByClassName("acc-icon")[0];

    header.addEventListener("click", function() {
      const openBodies = document.getElementsByClassName("acc-body open");
      while (openBodies.length > 0) {
        const openBody = openBodies[0];
        if (openBody !== body) {
          openBody.classList.remove("open");
          openBody.parentElement.getElementsByClassName("acc-icon")[0].classList.remove("open");
        } else {
          break;
        }
      }

      const isOpen = body.classList.toggle("open");
      icon.classList.toggle("open", isOpen);
    });

    cat.appendChild(wrapper);
  });

  container.appendChild(cat);
});