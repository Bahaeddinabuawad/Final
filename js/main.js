
function initializeNavigation() {
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector("#main-nav");
  if (!navToggle || !mainNav) {
    return;
  }

  navToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
  });

  function closeMenuWithEscape(event) {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.focus();
    }
  }

  mainNav.addEventListener("keydown", closeMenuWithEscape);
  navToggle.addEventListener("keydown", closeMenuWithEscape);

  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (mainNav.classList.contains("open")) {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

const programs = [
  { name: "Computer Science", level: "BSc", faculty: "Computer Science", duration: "3 years", description: "Software development, algorithms, databases, and computing fundamentals." },
  { name: "Information Systems", level: "BSc", faculty: "Computer Science", duration: "3 years", description: "Technology planning, systems analysis, and digital organization." },
  { name: "Cybersecurity", level: "MSc", faculty: "Computer Science", duration: "2 years", description: "Network defense, security governance, and secure systems." },
  { name: "Digital Marketing", level: "BSc", faculty: "Business", duration: "3 years", description: "Data-informed brand strategy, media planning, and customer experience." },
  { name: "International Business", level: "MSc", faculty: "Business", duration: "2 years", description: "Global strategy, trade, organizational leadership, and finance." },
  { name: "Accounting and Finance", level: "BSc", faculty: "Business", duration: "3 years", description: "Financial reporting, budgeting, auditing, and modern finance." },
  { name: "Law", level: "BSc", faculty: "Law", duration: "3 years", description: "Public law, private law, legal reasoning, and professional ethics." },
  { name: "International and European Law", level: "MSc", faculty: "Law", duration: "2 years", description: "European frameworks, international regulation, and comparative law." },
  { name: "Political Science", level: "BSc", faculty: "Social Sciences", duration: "3 years", description: "Public institutions, policy analysis, comparative politics, and citizenship." },
  { name: "Public Policy", level: "MSc", faculty: "Social Sciences", duration: "2 years", description: "Policy design, evaluation, governance, and evidence-led research." }
];

function renderPrograms() {
  const searchInput = document.querySelector("#program-search");
  const facultySelect = document.querySelector("#faculty-filter");
  const levelSelect = document.querySelector("#level-filter");
  const results = document.querySelector("#program-results");
  const count = document.querySelector("#program-count");
  if (!searchInput || !facultySelect || !levelSelect || !results || !count) {
    return;
  }

  const searchTerm = searchInput.value.trim().toLowerCase();
  const faculty = facultySelect.value;
  const level = levelSelect.value;
  const matches = programs.filter(function (program) {
    const searchableText = (program.name + " " + program.faculty + " " + program.description).toLowerCase();
    const matchesSearch = searchTerm === "" || searchableText.includes(searchTerm);
    const matchesFaculty = faculty === "all" || program.faculty === faculty;
    const matchesLevel = level === "all" || program.level === level;
    return matchesSearch && matchesFaculty && matchesLevel;
  });

  results.innerHTML = matches.map(function (program) {
    return `<article class="program-card"><h2>${program.name}</h2><p><strong>${program.level}</strong> &middot; ${program.faculty}</p><p>${program.duration}</p><p>${program.description}</p></article>`;
  }).join("");

  if (matches.length === 0) {
    results.innerHTML = '<p class="info-card">No programs match the current filters.</p>';
  }
  count.textContent = `Showing ${matches.length}${matches.length === 1 ? " program" : " programs"}`;
}

function initializePrograms() {
  const searchInput = document.querySelector("#program-search");
  const facultySelect = document.querySelector("#faculty-filter");
  const levelSelect = document.querySelector("#level-filter");
  const resetButton = document.querySelector("#program-reset");
  if (!searchInput || !facultySelect || !levelSelect || !resetButton) {
    return;
  }

  searchInput.addEventListener("input", renderPrograms);
  facultySelect.addEventListener("change", renderPrograms);
  levelSelect.addEventListener("change", renderPrograms);
  resetButton.addEventListener("click", function () {
    searchInput.value = "";
    facultySelect.value = "all";
    levelSelect.value = "all";
    renderPrograms();
    searchInput.focus();
  });
  renderPrograms();
}

function initializeFaq() {
  const faqButtons = document.querySelectorAll(".faq-toggle");
  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const answer = document.getElementById(button.dataset.target);
      if (answer) {
        answer.hidden = !answer.hidden;
        button.setAttribute("aria-expanded", String(!answer.hidden));
      }
    });
  });
}

function isValidEmail(value) {
  const email = value.trim();
  const atIndex = email.indexOf("@");

  return atIndex > 0 &&
    atIndex === email.lastIndexOf("@") &&
    email.indexOf(".", atIndex + 2) > atIndex + 1 &&
    email.indexOf(".", atIndex + 2) < email.length - 1 &&
    !email.includes(" ") &&
    !email.includes("\t") &&
    !email.includes("\n") &&
    !email.includes("\r");
}


function updateFieldError(field, error, message) {
  if (field) {
    field.setAttribute("aria-invalid", message === "" ? "false" : "true");
  }
  if (message === "") {
    field.classList.remove("is-invalid");
    error.textContent = "";
    return true;
  }
  field.classList.add("is-invalid");
  error.textContent = message;
  return false;
}

function getRegistrationFieldError(field, values) {
  const rules = [
    [values.fullName, () => values.fullName.value.trim() === "" ? "Please enter your full name." : ""],
    [values.dateOfBirth, () => {
      if (values.dateOfBirth.value.trim() === "") {
        return "Please enter your date of birth.";
      }
      return values.dateOfBirth.value > new Date().toISOString().slice(0, 10)
        ? "Date of birth cannot be in the future."
        : "";
    }],
    [values.email, () => isValidEmail(values.email.value) ? "" : "Please enter a valid email address."],
    [values.phone, () => {
      if (values.phone.value.trim() === "") {
        return "Please enter your phone number.";
      }
      return values.phone.value.replace(/\D/g, "").length < 7
        ? "Please enter a phone number with at least 7 digits."
        : "";
    }],
    [values.program, () => values.program.value.trim() === "" ? "Please enter a program or major." : ""],
    [values.studyLevel, () => values.studyLevel.value === "" ? "Please select a study level." : ""],
    [values.gpa, () => {
      const gpaValue = Number(values.gpa.value);
      return values.gpa.value !== "" && (gpaValue < 0 || gpaValue > 4)
        ? "Please enter a GPA from 0 to 4.00."
        : "";
    }],
    [values.graduationYear, () => {
      const year = Number(values.graduationYear.value);
      return values.graduationYear.value !== "" && (year < 1950 || year > 2100)
        ? "Please enter a graduation year from 1950 to 2100."
        : "";
    }],
    [values.confirmDetails, () => values.confirmDetails.checked
      ? ""
      : "Please confirm that the information is demo data."]
  ];

  for (const [ruleField, validate] of rules) {
    if (field === ruleField) {
      return validate();
    }
  }
  return "";
}

function initializeRegistration() {
  const form = document.querySelector("#registration-form");
  if (!form) {
    return;
  }

  const fullName = document.querySelector("#full-name");
  const dateOfBirth = document.querySelector("#date-of-birth");
  const email = document.querySelector("#email");
  const phone = document.querySelector("#phone");
  const program = document.querySelector("#program");
  const studyLevel = document.querySelector("#study-level");
  const gpa = document.querySelector("#gpa");
  const graduationYear = document.querySelector("#graduation-year");
  const confirmDetails = document.querySelector("#confirm-details");
  const fields = [
    [fullName, document.querySelector("#full-name-error")],
    [dateOfBirth, document.querySelector("#date-of-birth-error")],
    [email, document.querySelector("#email-error")],
    [phone, document.querySelector("#phone-error")],
    [program, document.querySelector("#program-error")],
    [studyLevel, document.querySelector("#study-level-error")],
    [gpa, document.querySelector("#gpa-error")],
    [graduationYear, document.querySelector("#graduation-year-error")],
    [confirmDetails, document.querySelector("#confirm-details-error")]
  ];
  const registrationValues = { fullName, dateOfBirth, email, phone, program, studyLevel, gpa, graduationYear, confirmDetails };

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let firstInvalid = null;
    const confirmation = document.querySelector("#registration-confirmation");

    fields.forEach(function (item) {
      const field = item[0];
      const error = item[1];
      const message = getRegistrationFieldError(field, registrationValues);

      if (!updateFieldError(field, error, message) && firstInvalid === null) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      confirmation.hidden = true;
      firstInvalid.focus();
      return;
    }

    const summary = document.querySelector("#registration-summary");
    const values = [
      ["Name", fullName.value.trim()],
      ["Email", email.value.trim()],
      ["Program", program.value.trim()],
      ["Study level", studyLevel.options[studyLevel.selectedIndex].text]
    ];
    summary.textContent = "";
    
    values.forEach(function (item) {
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = item[0];
      description.textContent = item[1];
      summary.appendChild(term);
      summary.appendChild(description);
    });
    confirmation.hidden = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    confirmation.focus({ preventScroll: true });
    confirmation.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  });
}

function initializeContact() {
  const form = document.querySelector("#contact-form");
  if (!form) {
    return;
  }

  const name = document.querySelector("#contact-name");
  const email = document.querySelector("#contact-email");
  const topic = document.querySelector("#contact-topic");
  const message = document.querySelector("#contact-message");
  const fields = [
    [name, document.querySelector("#contact-name-error")],
    [email, document.querySelector("#contact-email-error")],
    [topic, document.querySelector("#contact-topic-error")],
    [message, document.querySelector("#contact-message-error")]
  ];

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let firstInvalid = null;
    const confirmation = document.querySelector("#contact-confirmation");

    fields.forEach(function (item) {
      const field = item[0];
      const error = item[1];
      let errorMessage = "";

      if (field === name && name.value.trim() === "") {
        errorMessage = "Please enter your name.";
      } else if (field === email && !isValidEmail(email.value)) {
        errorMessage = "Please enter a valid email address.";
      } else if (field === topic && topic.value === "") {
        errorMessage = "Please choose a topic.";
      } else if (field === message && message.value.trim().length < 10) {
        errorMessage = "Please enter at least 10 characters.";
      }

      if (!updateFieldError(field, error, errorMessage) && firstInvalid === null) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      confirmation.hidden = true;
      firstInvalid.focus();
      return;
    }

    const confirmationMessage = document.querySelector("#contact-confirmation-message");
    confirmationMessage.textContent = `Thank you. Your demo inquiry topic is: ${topic.value}.`;
    confirmation.hidden = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    confirmation.focus({ preventScroll: true });
    confirmation.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  });
}

initializeNavigation();
initializePrograms();
initializeFaq();
initializeRegistration();
initializeContact();
