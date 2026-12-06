document.addEventListener('DOMContentLoaded', () => {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const fabricCards = document.querySelectorAll('.fabric-card');
  const swatchButtons = document.querySelectorAll('.request-swatch-btn');
  const swatchTextarea = document.getElementById('swatchRequest');
  const clearSwatchesBtn = document.getElementById('clearSwatchesBtn');
  const navSwatchCount = document.getElementById('navSwatchCount');
  const inquiryForm = document.getElementById('swatchInquiryForm');
  const formFeedback = document.getElementById('formFeedback');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mainNav = document.getElementById('mainNav');
  const toastEl = document.getElementById('toast');

  // Modal elements
  const profileModal = document.getElementById('profileModal');
  const modalTitle = document.getElementById('modalTitle');
  const downloadProfileBtn = document.getElementById('downloadProfileBtn');
  const footerProfileBtn = document.getElementById('footerProfileBtn');
  const footerSustainBtn = document.getElementById('footerSustainBtn');
  const footerCertBtn = document.getElementById('footerCertBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const cancelModalBtn = document.getElementById('cancelModalBtn');
  const confirmDownloadBtn = document.getElementById('confirmDownloadBtn');

  const selectedArticles = new Set();
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function updateSwatchCounter() {
    if (!navSwatchCount) return;
    const count = selectedArticles.size;
    navSwatchCount.textContent = String(count);
    navSwatchCount.hidden = count === 0;
  }

  // 1. Mobile Navigation Toggle
  if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Digital Fabric Library Category Filtering
  function applyCategoryFilter(category) {
    filterTabs.forEach((tab) => {
      const isActive = tab.dataset.category === category;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    fabricCards.forEach((card) => {
      const matches = category === 'all' || card.dataset.category === category;
      card.classList.toggle('is-hidden', !matches);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      applyCategoryFilter(tab.dataset.category);
    });
  });

  // Footer collection shortcuts also filter the Fabric Library
  document.querySelectorAll('[data-filter-link]').forEach((link) => {
    link.addEventListener('click', () => {
      const category = link.getAttribute('data-filter-link');
      applyCategoryFilter(category);
    });
  });

  // 3. Interactive "+ Request Swatch" -> Append Article Code & Smooth Scroll
  swatchButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const articleCode = btn.dataset.article;
      const fabricName = btn.dataset.name;
      const entryLine = `${articleCode} — ${fabricName}`;

      if (!selectedArticles.has(articleCode)) {
        selectedArticles.add(articleCode);
        const currentValue = swatchTextarea.value.trim();
        swatchTextarea.value = currentValue
          ? `${currentValue}\n${entryLine}`
          : `Requested Swatch Hangers:\n${entryLine}`;

        btn.classList.add('added');
        btn.textContent = '✓ Added to Swatch Box';
        updateSwatchCounter();
        showToast(`${articleCode} added to your Swatch Request.`);
      } else {
        showToast(`${articleCode} is already in your Swatch Request.`);
      }

      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setTimeout(() => {
        swatchTextarea.focus();
      }, 450);
    });
  });

  // Clear Swatch Request list
  if (clearSwatchesBtn) {
    clearSwatchesBtn.addEventListener('click', () => {
      swatchTextarea.value = '';
      selectedArticles.clear();
      swatchButtons.forEach((btn) => {
        btn.classList.remove('added');
        btn.textContent = '+ Request Swatch';
      });
      updateSwatchCounter();
      showToast('Swatch request list cleared.');
    });
  }

  // 4. Export Inquiry Form Validation & Submission
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const company = document.getElementById('companyName').value.trim();
      const buyer = document.getElementById('buyerName').value.trim();
      const email = document.getElementById('buyerEmail').value.trim();
      const market = document.getElementById('targetMarket').value;
      const requestText = swatchTextarea.value.trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!company || !buyer || !emailValid || !requestText) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent =
          'Please complete Company Name, Buyer Name, a valid Business Email, and your Swatch Request details.';
        formFeedback.hidden = false;
        return;
      }

      const visitRequested = document.getElementById('bookMillVisit') && document.getElementById('bookMillVisit').checked;
      const visitNote = visitRequested ? ' + Gazipur Mill Visit request' : '';
      formFeedback.className = 'form-feedback success';
      formFeedback.textContent =
        `[Interactive Demo Preview] Inquiry validated for ${buyer} (${company} — ${market}${visitNote}). No data was sent to a server. In the live production website, this submission will connect to your Export Desk CRM/SMTP server and send an automated confirmation to ${email}.`;
      formFeedback.hidden = false;

      showToast('Demo Preview: Form validated (backend not connected).');
      inquiryForm.reset();
      selectedArticles.clear();
      swatchButtons.forEach((btn) => {
        btn.classList.remove('added');
        btn.textContent = '+ Request Swatch';
      });
      updateSwatchCounter();
    });
  }

  // 5. Corporate Profile / Dossier Modal & Download
  function openModal(titleText) {
    if (!profileModal) return;
    modalTitle.textContent = titleText;
    profileModal.hidden = false;
  }

  function closeModal() {
    if (!profileModal) return;
    profileModal.hidden = true;
  }

  if (downloadProfileBtn) {
    downloadProfileBtn.addEventListener('click', () => {
      openModal('Indigo Craft Denim Ltd. — Company Profile (2026)');
    });
  }
  if (footerProfileBtn) {
    footerProfileBtn.addEventListener('click', () => {
      openModal('Indigo Craft Denim Ltd. — Company Profile (2026)');
    });
  }
  if (footerSustainBtn) {
    footerSustainBtn.addEventListener('click', () => {
      openModal('2026 Sustainability & ETP Water Recovery Report');
    });
  }
  if (footerCertBtn) {
    footerCertBtn.addEventListener('click', () => {
      openModal('Compliance & Accredited Lab Dossier');
    });
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (cancelModalBtn) cancelModalBtn.addEventListener('click', closeModal);

  if (profileModal) {
    profileModal.addEventListener('click', (e) => {
      if (e.target === profileModal) closeModal();
    });
  }

  if (confirmDownloadBtn) {
    confirmDownloadBtn.addEventListener('click', () => {
      const dossierContent = [
        'INDIGO CRAFT DENIM LTD. — CORPORATE BUYER DOSSIER',
        '===================================================',
        'Plant: Plot 42-48, Maona Industrial Zone, Sreepur, Gazipur 1740, Bangladesh',
        'Corporate Office: Level 9, Crystal Tower, Road 11, Banani, Dhaka 1213',
        'Export Desk: exports@indigocraftdenim.com | +880 2 5504 8812',
        '',
        'CAPACITY & INFRASTRUCTURE',
        '- Monthly Capacity: 3.5 Million Yards',
        '- Dyeing: 12-Box European Nitrogen Rope Dyeing',
        '- Weaving: 240+ Picanol Air-Jet & Rapier Looms',
        '- Certifications: USGBC LEED Platinum, OEKO-TEX Standard 100, GOTS, GRS, BCI, Sedex SMETA',
        '- Sustainability: 75% ETP Water Recycling | 4.5 MW Rooftop Solar | 100% ZDHC Level 3'
      ].join('\n');

      const blob = new Blob([dossierContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Indigo-Craft-Denim-Corporate-Profile.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      closeModal();
      showToast('Demo Preview: Sample dossier downloaded.');
    });
  }
});

// 6. Search Input + Tech-Pack Modal
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('fabricSearchInput');
  const cards = document.querySelectorAll('.fabric-card');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const techPackModal = document.getElementById('techPackModal');
  const closeTechPackBtn = document.getElementById('closeTechPackBtn');
  const tpAddSwatchBtn = document.getElementById('tpAddSwatchBtn');
  const downloadSpecBtn = document.getElementById('downloadSpecBtn');

  let activeCategory = 'all';
  let activeCardSwatchBtn = null;
  let currentSpecData = null;

  function filterCards() {
    const query = (searchInput ? searchInput.value.trim().toLowerCase() : '');
    cards.forEach((card) => {
      const catMatch = activeCategory === 'all' || card.dataset.category === activeCategory;
      const textMatch = !query || card.textContent.toLowerCase().includes(query);
      card.classList.toggle('is-hidden', !(catMatch && textMatch));
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.category;
      filterCards();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', filterCards);
  }

  document.querySelectorAll('.view-tech-pack-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.fabric-card');
      const swatchBtn = card.querySelector('.request-swatch-btn');
      const rows = card.querySelectorAll('.spec-table td');

      activeCardSwatchBtn = swatchBtn;
      currentSpecData = {
        code: swatchBtn.dataset.article,
        name: card.querySelector('.fabric-name').textContent.trim(),
        weight: rows[0] ? rows[0].textContent.trim() : '',
        composition: rows[1] ? rows[1].textContent.trim() : '',
        weave: rows[2] ? rows[2].textContent.trim() : '',
        shade: rows[3] ? rows[3].textContent.trim() : '',
        moq: swatchBtn.dataset.moq || '1,500 yds',
        lead: swatchBtn.dataset.lead || '7d Sample / 30d Bulk',
        shrinkage: swatchBtn.dataset.shrinkage || '±2.5% Warp / ±2.0% Weft',
        wash: swatchBtn.dataset.wash || 'Raw Rinse, Enzyme Stone'
      };

      const cardImg = card.querySelector('.swatch-photo');
      const tpImg = document.getElementById('tpSwatchImg');
      const tpWeft = document.getElementById('tpWeftOverlay');
      const tpFaceBtn = document.getElementById('tpFaceBtn');
      const tpBackBtn = document.getElementById('tpBackBtn');
      const tpZoomBtn = document.getElementById('tpZoomBtn');

      if (tpImg && cardImg) {
        tpImg.src = cardImg.src;
        tpImg.alt = cardImg.alt;
        tpImg.classList.remove('is-back', 'is-zoomed');
      }
      if (tpWeft) tpWeft.hidden = true;
      if (tpFaceBtn) tpFaceBtn.classList.add('active');
      if (tpBackBtn) tpBackBtn.classList.remove('active');
      if (tpZoomBtn) tpZoomBtn.classList.remove('active');

      document.getElementById('tpArticleCode').textContent = currentSpecData.code;
      document.getElementById('techPackTitle').textContent = currentSpecData.name;
      document.getElementById('tpWeight').textContent = `${currentSpecData.weight} (${currentSpecData.weave})`;
      document.getElementById('tpComposition').textContent = currentSpecData.composition;
      document.getElementById('tpShade').textContent = currentSpecData.shade;
      document.getElementById('tpMoq').textContent = currentSpecData.moq;
      document.getElementById('tpLead').textContent = currentSpecData.lead;
      document.getElementById('tpShrinkage').textContent = currentSpecData.shrinkage;
      document.getElementById('tpWash').textContent = currentSpecData.wash;

      techPackModal.hidden = false;
    });
  });

  if (closeTechPackBtn) {
    closeTechPackBtn.addEventListener('click', () => {
      techPackModal.hidden = true;
    });
  }

  if (techPackModal) {
    techPackModal.addEventListener('click', (e) => {
      if (e.target === techPackModal) techPackModal.hidden = true;
    });
  }

  if (tpAddSwatchBtn) {
    tpAddSwatchBtn.addEventListener('click', () => {
      techPackModal.hidden = true;
      if (activeCardSwatchBtn) activeCardSwatchBtn.click();
    });
  }

  if (downloadSpecBtn) {
    downloadSpecBtn.addEventListener('click', () => {
      if (!currentSpecData) return;
      const specText = [
        'INDIGO CRAFT DENIM LTD. — FABRIC TECH PACK',
        '==========================================',
        `Article: ${currentSpecData.code} — ${currentSpecData.name}`,
        `Weight: ${currentSpecData.weight}`,
        `Weave / Width: ${currentSpecData.weave}`,
        `Composition: ${currentSpecData.composition}`,
        `Shade: ${currentSpecData.shade}`,
        `MOQ: ${currentSpecData.moq}`,
        `Lead Time: ${currentSpecData.lead}`,
        `Shrinkage: ${currentSpecData.shrinkage}`,
        `Recommended Washes: ${currentSpecData.wash}`,
        '',
        'Export Desk: exports@indigocraftdenim.com | Gazipur, Bangladesh'
      ].join('\n');

      const blob = new Blob([specText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${currentSpecData.code.replace(/[^A-Z0-9-]+/gi, '_')}_Spec_Sheet.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }
});

  const tpImgEl = document.getElementById('tpSwatchImg');
  const tpWeftEl = document.getElementById('tpWeftOverlay');
  const tpFaceBtn = document.getElementById('tpFaceBtn');
  const tpBackBtn = document.getElementById('tpBackBtn');
  const tpZoomBtn = document.getElementById('tpZoomBtn');

  if (tpFaceBtn && tpBackBtn && tpImgEl && tpWeftEl) {
    tpFaceBtn.addEventListener('click', () => {
      tpFaceBtn.classList.add('active');
      tpBackBtn.classList.remove('active');
      tpImgEl.classList.remove('is-back');
      tpWeftEl.hidden = true;
    });
    tpBackBtn.addEventListener('click', () => {
      tpBackBtn.classList.add('active');
      tpFaceBtn.classList.remove('active');
      tpImgEl.classList.add('is-back');
      tpWeftEl.hidden = false;
    });
  }

  if (tpZoomBtn && tpImgEl) {
    tpZoomBtn.addEventListener('click', () => {
      const zoomed = tpImgEl.classList.toggle('is-zoomed');
      tpZoomBtn.classList.toggle('active', zoomed);
    });
  }
