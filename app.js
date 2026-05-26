/**
 * Soban's Premium WordPress Portfolio
 * Core Interactivity, Scroll Animation, Canvas Matrix & Project Planner Wizard
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. STICKY HEADER & SCROLL PROGRESS BAR
  // ==========================================
  const header = document.getElementById('header');
  const progressBar = document.getElementById('progress-bar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    
    // Add scrolled class for glassmorphic elevation
    if (scrollPos > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll Progress Fill
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollPos / windowHeight) * 100;
    progressBar.style.width = `${scrollPercentage}%`;

    // Active Navigation Highlight on Scroll
    let currentSectionId = 'home';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.offsetHeight;
      if (scrollPos >= secTop && scrollPos < secTop + secHeight) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksContainer = document.querySelector('.nav-links');
  
  mobileToggle.addEventListener('click', () => {
    if (navLinksContainer.style.display === 'flex') {
      navLinksContainer.style.display = 'none';
    } else {
      navLinksContainer.style.display = 'flex';
      navLinksContainer.style.flexDirection = 'column';
      navLinksContainer.style.position = 'absolute';
      navLinksContainer.style.top = '70px';
      navLinksContainer.style.left = '0';
      navLinksContainer.style.width = '100%';
      navLinksContainer.style.background = 'rgba(7, 7, 12, 0.95)';
      navLinksContainer.style.padding = '2rem';
      navLinksContainer.style.borderBottom = '1px solid var(--border-color)';
    }
  });

  // ==========================================
  // 2. MOUSE HOLOGRAPHIC GLOW EFFECT
  // ==========================================
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x coordinate within the card
      const y = e.clientY - rect.top;  // y coordinate within the card
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // ==========================================
  // 3. PREMIUM CONTACT FORM TO WHATSAPP
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value.trim();
      const business = document.getElementById('contact-business').value.trim();
      const phone = document.getElementById('contact-phone').value.trim();
      const websiteType = document.getElementById('contact-type').value;
      const details = document.getElementById('contact-details').value.trim();
      
      // Beautifully structured message for WhatsApp
      const message = `Hello Soban! I'd like to initiate a new project with you. Here are my specifications:\n\n` +
                      `*👤 Name:* ${name}\n` +
                      `*💼 Business Name:* ${business}\n` +
                      `*📞 Phone Number:* ${phone}\n` +
                      `*🌐 Website Type:* ${websiteType}\n\n` +
                      `*📝 Project Details & Scope:*\n${details}`;
      
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/917305130705?text=${encodedMessage}`;
      
      // Open WhatsApp in a new tab/window
      window.open(whatsappUrl, '_blank');
    });
  }

  // ==========================================
  // 4. PORTFOLIO RICH POPUP CASE STUDIES
  // ==========================================
  const projectDatabase = {
    business: {
      title: 'Business Website',
      client: 'APEX DIGITAL INC.',
      description: 'A comprehensive high-performance WordPress SaaS solution engineered to maximize visitor sign-ups, integrate customer CRM pipelines, and load in under 1.2 seconds.',
      features: ['Tailored Gutenberg Integration Blocks', 'Full-Scale API Data Exchanges', '99+ Core Web Vitals Benchmark', 'Realtime Lead Capture Analytics'],
      timeline: '3 Weeks',
      scope: 'SaaS Platform Core',
      perf: '99 / 100',
      visualTitle: 'APEX SAAS',
      visualTheme: 'linear-gradient(135deg, #1d1b33 0%, #172554 100%)'
    },
    portfolio: {
      title: 'Portfolio Website',
      client: 'NEON CREATIVE AGENCY',
      description: 'An award-winning creative portfolio engineered with full-site block modifications. Employs modern grid overlays and magnetic action points to engage prospective clients.',
      features: ['Immersive Liquid Motion UX Elements', 'Dynamic Block Custom Framework', 'Optimized Rich Media Assets', 'Custom Scroll Control Blocks'],
      timeline: '2 Weeks',
      scope: 'Agency Showcase Hub',
      perf: '97 / 100',
      visualTitle: 'NEON STUDIO',
      visualTheme: 'linear-gradient(135deg, #2b173f 0%, #4c1d95 100%)'
    },
    landing: {
      title: 'Landing Page',
      client: 'PRODUCT FLY APPARATUS',
      description: 'A razor-sharp landing page optimized explicitly for tech launches. Integrated with multi-variant call-to-action checkpoints and instantaneous lead webhooks.',
      features: ['Custom Interactive Scroll Triggers', 'Ultra-Optimized LCP Speeds', 'High Conversion Webhook Form Sync', 'A/B Testing Framework Blocks'],
      timeline: '6 Days',
      scope: 'High-Converting Funnel',
      perf: '100 / 100',
      visualTitle: 'PRODUCT FLY',
      visualTheme: 'linear-gradient(135deg, #38122c 0%, #9d174d 100%)'
    },
    ecommerce: {
      title: 'E-Commerce Store',
      client: 'AURA APPAREL BRAND',
      description: 'A luxury apparel WooCommerce storefront utilizing instantaneous Ajax filter algorithms and modular item cart slide drawers to lower shopping abandonment rate.',
      features: ['Zero-Friction Cart Drawer Modules', 'Highly Adaptable Attribute Filters', 'Integrated Payment Portals', 'Automated Warehouse Inventory Sync'],
      timeline: '4 Weeks',
      scope: 'Premium WooCommerce Store',
      perf: '98 / 100',
      visualTitle: 'AURA SHOP',
      visualTheme: 'linear-gradient(135deg, #0d281e 0%, #064e3b 100%)'
    }
  };

  const projectCards = document.querySelectorAll('.project-card');
  const projectModal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  // Modal elements to fill
  const modalTitle = document.getElementById('modal-title');
  const modalClient = document.getElementById('modal-client');
  const modalDescription = document.getElementById('modal-description');
  const modalFeatures = document.getElementById('modal-features');
  const modalTimeline = document.getElementById('modal-meta-timeline');
  const modalScope = document.getElementById('modal-meta-scope');
  const modalPerf = document.getElementById('modal-meta-perf');
  const modalVisualPanel = document.getElementById('modal-visual-panel');
  const modalVisualTitle = document.getElementById('modal-visual-title');

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const type = card.getAttribute('data-project');
      const data = projectDatabase[type];
      
      if (data) {
        // Fill Modal Content
        modalTitle.innerText = data.title;
        modalClient.innerText = `Client Project: ${data.client}`;
        modalDescription.innerText = data.description;
        modalTimeline.innerText = data.timeline;
        modalScope.innerText = data.scope;
        modalPerf.innerText = data.perf;
        
        modalVisualTitle.innerText = data.visualTitle;
        modalVisualPanel.style.background = data.visualTheme;

        // Fill features list
        modalFeatures.innerHTML = '';
        data.features.forEach(feat => {
          const li = document.createElement('li');
          li.innerHTML = `<span style="color: var(--accent); margin-right: 0.5rem;">&#10004;</span> ${feat}`;
          modalFeatures.appendChild(li);
        });

        // Open Modal overlay
        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
      }
    });
  });

  // Close Modal Actions
  function closeModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Unlock background scroll
  }

  modalCloseBtn.addEventListener('click', closeModal);
  
  // Close on outside backdrop click
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeModal();
    }
  });

  // Close on ESC keypress
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
      closeModal();
    }
  });

  // ==========================================
  // 5. CANVAS MATRIX PARTICLE INTERACTION
  // ==========================================
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  
  let particlesArray = [];
  let mouse = {
    x: null,
    y: null,
    radius: 120
  };

  // Adjust canvas parameters
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Track Cursor coordinate positions
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Particle Node Blueprint
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      // Ultra-fine crisp micro-dots (size 0.2px to 0.8px)
      this.size = Math.random() * 0.6 + 0.2;
      // Gentle, ultra-slow floating motion
      this.speedX = Math.random() * 0.14 - 0.07;
      this.speedY = Math.random() * 0.14 - 0.07;
      this.baseX = this.x;
      this.baseY = this.y;
      // Soft twinkle glow cycle parameters
      this.alpha = Math.random() * 0.4 + 0.5; // crisp white range (0.5 to 0.9)
      this.glowPhase = Math.random() * Math.PI;
      this.glowSpeed = Math.random() * 0.008 + 0.004;
    }

    draw() {
      ctx.beginPath();
      // Subtle elegant twinkle
      const currentAlpha = this.alpha + Math.sin(this.glowPhase) * 0.12;
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.2, currentAlpha)})`;
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
    }

    update() {
      // Float movement cycle
      this.x += this.speedX;
      this.y += this.speedY;

      // Handle screen edge collisions
      if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
      if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;

      // Slowly increment twinkle phase
      this.glowPhase += this.glowSpeed;

      // Interactive cursor repulsion mechanics (gentle displacement)
      if (mouse.x != null && mouse.y != null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          let forceDirectionX = dx / distance;
          let forceDirectionY = dy / distance;
          let force = (mouse.radius - distance) / mouse.radius;
          let directionX = forceDirectionX * force * 1.2;
          let directionY = forceDirectionY * force * 1.2;
          
          this.x -= directionX;
          this.y -= directionY;
        }
      }
    }
  }

  function initParticles() {
    particlesArray = [];
    // Clean, premium density
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 15000), 120);
    for (let i = 0; i < count; i++) {
      particlesArray.push(new Particle());
    }
  }
  
  initParticles();
  window.addEventListener('resize', initParticles);

  // Animation render loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    
    // Connect particles with extremely subtle, refined constellation grid lines
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        let dx = particlesArray[a].x - particlesArray[b].x;
        let dy = particlesArray[a].y - particlesArray[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 90) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(0.03 - (distance / 3000))})`;
          ctx.lineWidth = 0.3;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
    }
    
    requestAnimationFrame(animate);
  }
  
  animate();

});
