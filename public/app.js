'use strict';

(function () {
  const PRODUCT_DETAILS = {
    'pdf-clad': {
      category: 'Document Studio',
      title: 'PDF Clad',
      domain: 'pdfclad.com',
      url: 'https://pdfclad.com',
      launchLabel: 'Launch PDF Clad',
      description:
        'PDF Clad is a precision browser-based document studio built for professionals who need fast, secure PDF editing, combining, organizing, conversion, and sharing without heavy desktop software.',
      features: [
        'Combine PDF, Word, Excel, PowerPoint, and image files into a single document',
        'Reorder, rotate, insert, delete, and crop pages cleanly',
        'Color-code sections, add annotations, permanently redact text, and apply AES-256 protection',
        'Sign, fill forms, compress, and deliver documents directly via email',
      ],
    },
    docuclad: {
      category: 'eSignature Suite',
      title: 'DocuClad',
      domain: 'docuclad.com',
      url: 'https://docuclad.com',
      launchLabel: 'Launch DocuClad',
      description:
        'DocuClad is an enterprise eSignature and agreement workflow platform engineered for legally binding document execution, reusable templates, team governance, and verifiable compliance.',
      features: [
        'Create reusable templates with multi-signer roles and routing order',
        'Send bulk signature requests and track real-time completion status',
        'Tamper-evident SHA-256 sealing with downloadable audit certificates',
        'Workspace controls, webhook/API integration, and companion Android app',
      ],
    },
    'wonder-lab': {
      category: 'Applied Innovation Lab',
      title: 'The Wonder Lab',
      domain: 'wonderlab.cloud.run',
      url: 'https://wonderlab.cloud.run',
      launchLabel: 'Open The Wonder Lab',
      description:
        'The Wonder Lab is the experimental R&D and discovery studio inside Open Apps Lab — a home for interactive ideas, creative digital explorations, and next-generation product concepts.',
      features: [
        'Dedicated space for curiosity-driven interactive prototypes',
        'Rapid iteration on new user experience patterns and tools',
        'Incubation bridge from concept to standalone Open Apps Lab products',
      ],
    },
    games: {
      category: 'Games Arcade',
      title: 'Games Arcade',
      domain: 'games.openappsai.com',
      url: 'https://games.openappsai.com',
      launchLabel: 'Play on games.openappsai.com',
      description:
        'The OpenAppsAI Games Arcade brings together 12 live browser-native titles spanning cognitive training, strategy classics, visual duels, and trivia — all directly accessible at games.openappsai.com.',
      features: [
        'Mind & Memory: Chimp Test, Dual N-Back, Verbal Memory, Memory Matrix, BrainGym',
        'Strategy & Logic: Chess, Minesweeper, and Escape Lab',
        'Creative & Visual: Sketch Duel and Prompt Alchemist',
        'Word & Trivia: MindReader Blitz and DeepThink',
      ],
    },
  };

  const LEGAL_CONTENT = {
    privacy: {
      title: 'Privacy Principles',
      text: 'Open Apps Lab builds every product with data minimization and security in mind. Individual applications hosted across tryapps.com, pdfclad.com, docuclad.com, wonderlab.cloud.run, and games.openappsai.com publish their respective operational controls and handle user data solely to deliver the requested service.',
    },
    terms: {
      title: 'Terms of Use',
      text: 'tryapps.com serves as the official holding company website and application directory for Open Apps Lab. Each linked application may provide additional product-specific terms, service tiers, and acceptable-use policies appropriate to its workflow.',
    },
    ownership: {
      title: 'IP & Ownership Notice',
      text: 'All applications hosted on tryapps.com — including PDF Clad, DocuClad, The Wonder Lab, and the Games Arcade linked at games.openappsai.com — are owned and built by Open Apps Lab. All brand marks, software, and visual assets belong to Open Apps Lab unless otherwise noted.',
    },
  };

  // Mobile Menu Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Category Filter Tabs
  const tabButtons = document.querySelectorAll('.tab-btn');
  const productCards = document.querySelectorAll('.product-card');
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      tabButtons.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      productCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  // Modal helpers
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    const anyOpen = document.querySelector('.modal-backdrop:not([hidden])');
    if (!anyOpen) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeModal(btn.getAttribute('data-close-modal'));
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop.id);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop:not([hidden])').forEach((m) => {
        closeModal(m.id);
      });
    }
  });

  // Product Detail Modal
  const detailBtns = document.querySelectorAll('.js-detail-btn');
  detailBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-product');
      const data = PRODUCT_DETAILS[key];
      if (!data) return;

      document.getElementById('detailModalCategory').textContent = data.category;
      document.getElementById('detailModalTitle').textContent = data.title;
      document.getElementById('detailModalDomain').textContent = data.domain;
      document.getElementById('detailModalDesc').textContent = data.description;

      const list = document.getElementById('detailModalFeatures');
      list.innerHTML = '';
      data.features.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
      });

      const launchLink = document.getElementById('detailModalLaunch');
      launchLink.href = data.url;
      launchLink.firstChild.textContent = data.launchLabel + ' ';

      openModal('detailModal');
    });
  });

  // Contact Modal Triggers
  const contactTriggers = [
    'openContactHeader',
    'openContactMobile',
    'openContactHero',
    'openContactFooter',
    'openContactLink',
  ];
  contactTriggers.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => openModal('contactModal'));
    }
  });

  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');
  const resetContactForm = document.getElementById('resetContactForm');
  const contactSummaryText = document.getElementById('contactSummaryText');
  const mailtoInquiryLink = document.getElementById('mailtoInquiryLink');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const topic = String(formData.get('topic') || '').trim();
      const message = String(formData.get('message') || '').trim();

      const subject = encodeURIComponent(`[tryapps.com] ${topic} — ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}\n\n— Sent via Open Apps Lab (tryapps.com)`
      );
      mailtoInquiryLink.href = `mailto:hello@tryapps.com?subject=${subject}&body=${body}`;
      contactSummaryText.textContent =
        `Your "${topic}" message from ${name} (${email}) is prepared. Click below to open it in your email client and send directly to Open Apps Lab.`;

      contactForm.hidden = true;
      contactSuccess.hidden = false;
    });
  }

  if (resetContactForm && contactForm && contactSuccess) {
    resetContactForm.addEventListener('click', () => {
      contactSuccess.hidden = true;
      contactForm.hidden = false;
    });
  }

  // Legal Modals
  document.querySelectorAll('.js-legal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-legal');
      const data = LEGAL_CONTENT[key];
      if (!data) return;
      document.getElementById('legalModalTitle').textContent = data.title;
      document.getElementById('legalModalContent').textContent = data.text;
      openModal('legalModal');
    });
  });
})();
