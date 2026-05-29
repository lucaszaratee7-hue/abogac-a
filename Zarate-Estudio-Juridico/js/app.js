// LÓGICA DE RENDERIZADO Y CONTROL DE LA LANDING PAGE
document.addEventListener("DOMContentLoaded", () => {
  // 1. CARGAR DATOS DINÁMICOS
  const data = window.STUDIO_DATA;
  if (!data) {
    console.error("No se encontraron los datos del estudio en window.STUDIO_DATA");
    return;
  }

  // Helper para generar iconos SVG en línea (mantiene la app 100% autónoma y ultra-rápida)
  const getIconSvg = (iconName) => {
    const icons = {
      "user-check": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>`,
      "shield": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      "zap": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
      "credit-card": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
      "check": `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
      "award": `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
      "plus": `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
      "phone": `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
      "mail": `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
      "map-pin": `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
      "whatsapp": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`
    };
    return icons[iconName] || "";
  };

  // 2. RENDERIZAR DATOS DE LA CABECERA Y HERO
  document.title = data.metadata.title;
  document.querySelector('meta[name="description"]').setAttribute("content", data.metadata.description);
  
  // Logos
  document.querySelectorAll(".logo-main").forEach(el => {
    el.innerHTML = `${data.personal.name.split(" ")[0]} <span>${data.personal.name.split(" ")[1] || ""}</span>`;
  });
  document.querySelectorAll(".logo-sub").forEach(el => {
    el.textContent = "ESTUDIO JURÍDICO";
  });

  // Hero
  document.getElementById("hero-license").innerHTML = `Matrícula Profesional: <strong>${data.personal.license}</strong>`;
  
  // Generar enlaces dinámicos de WhatsApp
  const wsLink = `https://wa.me/${data.personal.phone.replace(/[^0-9]/g, "")}?text=Hola%20Abogado%20Marco%20Z%C3%A1rate,%20quisiera%20realizar%20una%20consulta.`;
  document.getElementById("hero-cta-whatsapp").setAttribute("href", wsLink);
  document.getElementById("whatsapp-float-btn").setAttribute("href", wsLink);

  // 3. RENDERIZAR SECCIÓN: SOBRE MÍ
  document.getElementById("about-profile-img").setAttribute("src", data.personal.profileImg);
  document.getElementById("about-profile-img").setAttribute("alt", `Abogado ${data.personal.name}`);
  document.getElementById("about-license").textContent = data.personal.license;

  const diplomasContainer = document.getElementById("about-diplomas-list");
  diplomasContainer.innerHTML = "";
  data.education.forEach(dip => {
    const card = document.createElement("div");
    card.className = "diploma-card";
    card.innerHTML = `
      <div class="diploma-icon">${getIconSvg("award")}</div>
      <div>
        <h4 class="diploma-title">${dip.title}</h4>
        <p class="diploma-inst">${dip.institution}</p>
      </div>
    `;
    diplomasContainer.appendChild(card);
  });

  // 4. RENDERIZAR SECCIÓN: SERVICIOS (TABS)
  // Tab 1: Divorcios
  const divData = data.areas.divorcios;
  document.getElementById("divorcios-title").textContent = divData.title;
  document.getElementById("divorcios-subtitle").textContent = divData.subtitle;
  
  const divServicesList = document.getElementById("divorcios-services-list");
  divServicesList.innerHTML = "";
  divData.services.forEach(serv => {
    const li = document.createElement("div");
    li.className = "service-item";
    li.innerHTML = `<span class="service-item-icon">${getIconSvg("check")}</span> ${serv}`;
    divServicesList.appendChild(li);
  });

  const divBenefitsList = document.getElementById("divorcios-benefits-list");
  divBenefitsList.innerHTML = "";
  divData.benefits.forEach(ben => {
    const li = document.createElement("li");
    li.className = "info-bullet";
    li.innerHTML = `<span class="info-bullet-icon">${getIconSvg("check")}</span> <span>${ben}</span>`;
    divBenefitsList.appendChild(li);
  });

  const divInfoList = document.getElementById("divorcios-info-list");
  divInfoList.innerHTML = "";
  divData.importantInfo.forEach(info => {
    const li = document.createElement("li");
    li.className = "info-bullet";
    li.innerHTML = `<span class="info-bullet-icon">${getIconSvg("check")}</span> <span>${info}</span>`;
    divInfoList.appendChild(li);
  });

  document.getElementById("divorcios-cta-ws").setAttribute("href", wsLink);

  // Tab 2: Sucesiones
  const sucData = data.areas.sucesiones;
  document.getElementById("sucesiones-title").textContent = sucData.title;
  document.getElementById("sucesiones-subtitle").textContent = sucData.subtitle;

  const sucServicesList = document.getElementById("sucesiones-services-list");
  sucServicesList.innerHTML = "";
  sucData.services.forEach(serv => {
    const li = document.createElement("div");
    li.className = "service-item";
    li.innerHTML = `<span class="service-item-icon">${getIconSvg("check")}</span> ${serv}`;
    sucServicesList.appendChild(li);
  });

  const sucBenefitsList = document.getElementById("sucesiones-benefits-list");
  sucBenefitsList.innerHTML = "";
  sucData.benefits.forEach(ben => {
    const li = document.createElement("li");
    li.className = "info-bullet";
    li.innerHTML = `<span class="info-bullet-icon">${getIconSvg("check")}</span> <span>${ben}</span>`;
    sucBenefitsList.appendChild(li);
  });

  const sucInfoList = document.getElementById("sucesiones-info-list");
  sucInfoList.innerHTML = "";
  sucData.importantInfo.forEach(info => {
    const li = document.createElement("li");
    li.className = "info-bullet";
    li.innerHTML = `<span class="info-bullet-icon">${getIconSvg("check")}</span> <span>${info}</span>`;
    sucInfoList.appendChild(li);
  });

  document.getElementById("sucesiones-cta-ws").setAttribute("href", wsLink);

  // CONTROL DE PESTAÑAS (TABS)
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".services-tab-content");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      
      tabButtons.forEach(b => b.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));

      btn.classList.add("active");
      const activeContent = document.getElementById(target);
      activeContent.classList.add("active");
    });
  });

  // 5. RENDERIZAR BENEFICIOS GENERALES
  const benefitsContainer = document.getElementById("general-benefits-grid");
  benefitsContainer.innerHTML = "";
  data.benefitsGeneral.forEach(ben => {
    const card = document.createElement("div");
    card.className = "benefit-card";
    card.innerHTML = `
      <div class="benefit-icon">${getIconSvg(ben.icon)}</div>
      <h3 class="benefit-title">${ben.title}</h3>
      <p class="benefit-desc">${ben.description}</p>
    `;
    benefitsContainer.appendChild(card);
  });

  // 6. RENDERIZAR PROCESO DE TRABAJO
  const processContainer = document.getElementById("process-grid");
  processContainer.innerHTML = "";
  data.process.forEach(proc => {
    const card = document.createElement("div");
    card.className = "process-card";
    card.innerHTML = `
      <div class="process-number">${proc.step}</div>
      <h3 class="process-card-title">${proc.title}</h3>
      <p class="process-desc">${proc.description}</p>
    `;
    processContainer.appendChild(card);
  });

  // 7. RENDERIZAR PREGUNTAS FRECUENTES (FAQs) Y FILTROS
  const faqAccordion = document.getElementById("faq-accordion");
  
  const renderFaqs = (filter = "all") => {
    faqAccordion.innerHTML = "";
    
    const filteredFaqs = filter === "all" 
      ? data.faqs 
      : data.faqs.filter(f => f.category === filter);
      
    filteredFaqs.forEach(faq => {
      const item = document.createElement("div");
      item.className = "faq-item";
      item.innerHTML = `
        <button class="faq-question-btn" aria-expanded="false">
          <span>${faq.question}</span>
          <span class="faq-icon-wrapper">${getIconSvg("plus")}</span>
        </button>
        <div class="faq-answer-container">
          <div class="faq-answer-content">
            <p>${faq.answer}</p>
          </div>
        </div>
      `;
      faqAccordion.appendChild(item);
    });

    // Añadir interactividad de acordeón a las FAQs recién renderizadas
    const faqButtons = faqAccordion.querySelectorAll(".faq-question-btn");
    faqButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const item = btn.parentElement;
        const answerContainer = item.querySelector(".faq-answer-container");
        const isActive = item.classList.contains("active");

        // Cerrar todos los demás
        faqAccordion.querySelectorAll(".faq-item").forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove("active");
            otherItem.querySelector(".faq-question-btn").setAttribute("aria-expanded", "false");
            otherItem.querySelector(".faq-answer-container").style.maxHeight = "0";
          }
        });

        // Toggle actual
        if (isActive) {
          item.classList.remove("active");
          btn.setAttribute("aria-expanded", "false");
          answerContainer.style.maxHeight = "0";
        } else {
          item.classList.add("active");
          btn.setAttribute("aria-expanded", "true");
          answerContainer.style.maxHeight = answerContainer.scrollHeight + "px";
        }
      });
    });
  };

  // Inicializar FAQs
  renderFaqs();

  // Control de filtros FAQ
  const faqFilters = document.querySelectorAll(".faq-filter-btn");
  faqFilters.forEach(filterBtn => {
    filterBtn.addEventListener("click", () => {
      faqFilters.forEach(f => f.classList.remove("active"));
      filterBtn.classList.add("active");
      renderFaqs(filterBtn.dataset.filter);
    });
  });

  // 8. RENDERIZAR CONTACTO
  document.getElementById("contact-phone").setAttribute("href", `tel:${data.personal.phone}`);
  document.getElementById("contact-phone").innerHTML = `${getIconSvg("phone")} ${data.personal.phoneFormatted}`;
  
  document.getElementById("contact-email").setAttribute("href", `mailto:${data.personal.email}`);
  document.getElementById("contact-email").innerHTML = `${getIconSvg("mail")} ${data.personal.email}`;
  
  document.getElementById("contact-location").innerHTML = `${getIconSvg("map-pin")} ${data.personal.location}`;
  document.getElementById("contact-license-badge-num").textContent = data.personal.license;

  // 9. HEADER & MENU MOVIL INTERACTIVO
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Efecto scroll en Navbar
  window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 50) {
      navbar.classList.add("navbar-scrolled");
    } else {
      navbar.classList.remove("navbar-scrolled");
    }
  });

  // 10. FORMULARIO DE CONTACTO PREMIUM (VALIDACIÓN Y ACCIÓN)
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.createElement("div");
  formStatus.style.padding = "1rem";
  formStatus.style.borderRadius = "4px";
  formStatus.style.fontSize = "0.9rem";
  formStatus.style.marginTop = "1rem";
  formStatus.style.display = "none";
  contactForm.appendChild(formStatus);

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = document.getElementById("form-name").value.trim();
    const phoneInput = document.getElementById("form-phone").value.trim();
    const type = document.getElementById("form-type").value;
    const message = document.getElementById("form-message").value.trim();

    if (!name || !phoneInput || !message) {
      formStatus.style.backgroundColor = "rgba(239, 68, 68, 0.1)";
      formStatus.style.border = "1px solid rgba(239, 68, 68, 0.3)";
      formStatus.style.color = "#EF4444";
      formStatus.textContent = "Por favor, complete todos los campos obligatorios.";
      formStatus.style.display = "block";
      return;
    }

    // Animación de envío exitoso simulado
    formStatus.style.backgroundColor = "rgba(16, 185, 129, 0.1)";
    formStatus.style.border = "1px solid rgba(16, 185, 129, 0.3)";
    formStatus.style.color = "#10B981";
    formStatus.textContent = "¡Consulta recibida! Abriendo canal directo con el Abogado Marco Zárate...";
    formStatus.style.display = "block";

    // Formatear mensaje para redirección directa a WhatsApp (Alta conversión)
    const customText = `Hola Abogado Marco Zárate. Mi nombre es ${encodeURIComponent(name)}, mi tel. es ${encodeURIComponent(phoneInput)}. Estoy consultando por: *${encodeURIComponent(type.toUpperCase())}*. Mensaje: ${encodeURIComponent(message)}`;
    const targetWsUrl = `https://wa.me/${data.personal.phone.replace(/[^0-9]/g, "")}?text=${customText}`;

    setTimeout(() => {
      contactForm.reset();
      formStatus.style.display = "none";
      window.open(targetWsUrl, "_blank");
    }, 1500);
  });
});
