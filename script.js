 const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
  });
 
  const toggle = document.getElementById('menuToggle');
  const panel = document.getElementById('mobilePanel');
  toggle.addEventListener('click', () => {
    const isOpen = panel.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
 
  document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => {
      panel.classList.remove('open');
      toggle.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('DOMContentLoaded', function () {
  // current file name, e.g. "about.html" — treat "" or "/" as index.html
  let current = window.location.pathname.split('/').pop();
if (current === '' || current === '/') current = 'index.html';

const navLinks = document.querySelectorAll('.primary-nav a, .mobile-nav a');

navLinks.forEach(function (link) {
  let linkFile = new URL(link.href, window.location.href).pathname.split('/').pop();
  if (linkFile === '' || linkFile === '/') linkFile = 'index.html';
  if (linkFile === current) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});
 


  // reveal + count-up when the stat card scrolls into view
document.addEventListener('DOMContentLoaded', function () {
  const card = document.getElementById('statCard');
  if (!card) return;

  const counters = card.querySelectorAll('.num[data-count]');

  const runCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1100;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        card.classList.add('in-view');
        counters.forEach(runCount);
        io.disconnect();
      }
    });
  }, { threshold: 0.35 });

  io.observe(card);
});

 // scroll-triggered reveal for the feature rows
  const features = document.querySelectorAll('.why-feature');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  features.forEach(f => observer.observe(f));


   // scroll-in animation for footer columns
  const cols = document.querySelectorAll('.footer-top > div');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); }
    });
  }, { threshold: 0.2 });
  cols.forEach(c => io.observe(c));
 
  // back to top button visibility
  const btt = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400){ btt.classList.add('show'); }
    else{ btt.classList.remove('show'); }
  });


  // about page

    // about page
  const aboutReveal = document.querySelectorAll('.who-copy, .who-card');
  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        aboutObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  aboutReveal.forEach(el => aboutObserver.observe(el));



   const whyBand = document.getElementById('whyBand');
  const whyBandObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        whyBandObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  whyBandObserver.observe(whyBand);



  document.addEventListener('DOMContentLoaded', function(){
 
  const ICONS = {
    leaf:   '<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M12 2C9 6 7 9 7 13a5 5 0 0010 0c0-4-2-7-5-11z"/></svg>',
    bolt:   '<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    drop:   '<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/></svg>',
    sun:    '<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',
    purity: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/></svg>',
    energy: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M12 3l7 3v6c0 5-3.2 8-7 9-3.8-1-7-4-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    globe:  '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 010 18 15 15 0 010-18z"/></svg>'
  };
 
  const TECH_DATA = {
    cbg: {
      tabIcon: ICONS.leaf,
      tabLabel: 'Compressed Biogas<br>Technology',
      title: 'Compressed Biogas (CBG) Technology',
      desc: 'Our CBG technology converts organic waste and biomass into high-purity biomethane through an advanced and efficient process.',
      bullets: [
        'CSTR Digestion Technology &ndash; Stable &amp; efficient anaerobic digestion',
        'VPSA Upgradation System &ndash; High-purity biomethane (&ge; 95% CH4)',
        'Multi-Feedstock Capability &ndash; Handles 8+ types of feedstock',
        'High Pressure Compression &ndash; Up to 250 bar for seamless utilization',
        'Smart Automation &ndash; PLC/SCADA based monitoring &amp; control'
      ],
      cta: 'Explore CBG Process',
      steps: ['Feedstock Handling','Anaerobic Digestion (CSTR)','Gas Storage (Double Membrane)','Gas Upgradation (VPSA)','Compression (250 bar)','CBG Storage &amp; Dispensing'],
      stats: [
        { icon: ICONS.purity, value: '&ge; 95%', label: 'Methane Purity' },
        { icon: ICONS.energy, value: 'High Energy', label: 'Efficiency' },
        { icon: ICONS.shield, value: 'Safe, Reliable', label: '&amp; Automated' },
        { icon: ICONS.globe,  value: 'Low Carbon', label: 'Footprint' }
      ]
    },
    power: {
      tabIcon: ICONS.bolt,
      tabLabel: 'Power Generation<br>Technology',
      title: 'Electric Power Generation Technology',
      desc: 'We design and engineer power plants that convert biogas and renewable feedstock into stable, grid-ready electricity.',
      bullets: [
        'Gas Engine &amp; Genset Integration &ndash; High-efficiency biogas gensets',
        'Grid Synchronization &ndash; Seamless grid-tie and islanding support',
        'Waste Heat Recovery &ndash; Combined heat and power (CHP) systems',
        'Automated Load Management &ndash; Real-time load balancing',
        'Remote SCADA Monitoring &ndash; 24x7 plant performance tracking'
      ],
      cta: 'Explore Power Process',
      steps: ['Fuel Gas Conditioning','Gas Engine Generation','Power Conditioning','Grid Synchronization','Load Distribution'],
      stats: [
        { icon: ICONS.energy, value: '90%+', label: 'Plant Uptime' },
        { icon: ICONS.purity, value: 'High', label: 'Conversion Efficiency' },
        { icon: ICONS.shield, value: 'Grid-Compliant', label: 'Output' },
        { icon: ICONS.globe,  value: 'Reduced', label: 'Emissions' }
      ]
    },
    stp: {
      tabIcon: ICONS.drop,
      tabLabel: 'Sewage Treatment<br>Technology',
      title: 'Sewage Treatment Technology',
      desc: 'Our STP systems treat wastewater to reusable standards using proven biological and membrane-based processes.',
      bullets: [
        'SBR / MBBR Process &ndash; Efficient biological treatment',
        'Membrane Filtration &ndash; Tertiary treatment for reuse-grade water',
        'Sludge Management &ndash; Automated dewatering &amp; disposal',
        'Odour Control Systems &ndash; Enclosed, low-odour operations',
        'Real-Time Water Quality Monitoring'
      ],
      cta: 'Explore STP Process',
      steps: ['Screening &amp; Equalization','Biological Treatment','Clarification','Filtration &amp; Disinfection','Treated Water Reuse'],
      stats: [
        { icon: ICONS.purity, value: '95%+', label: 'BOD Removal' },
        { icon: ICONS.globe,  value: 'Reuse-Grade', label: 'Output' },
        { icon: ICONS.shield, value: 'Low', label: 'Footprint Design' },
        { icon: ICONS.energy, value: 'Automated', label: 'Operation' }
      ]
    },
    solar: {
      tabIcon: ICONS.sun,
      tabLabel: 'Solar Power<br>Technology',
      title: 'Solar Power Technology',
      desc: 'We deliver grid-connected and off-grid solar systems engineered for maximum yield across varied site conditions.',
      bullets: [
        'High-Efficiency Modules &ndash; Mono PERC / Bifacial panels',
        'Smart Inverter Systems &ndash; MPPT-based conversion efficiency',
        'Structural Engineering &ndash; Wind and load optimized mounting',
        'Remote Performance Monitoring &ndash; Real-time yield tracking',
        'Grid &amp; Net-Metering Compliance'
      ],
      cta: 'Explore Solar Process',
      steps: ['Site Assessment','Module &amp; Structure Design','Installation','Grid Synchronization','Monitoring &amp; O&amp;M'],
      stats: [
        { icon: ICONS.purity, value: '25+ Year', label: 'Lifespan' },
        { icon: ICONS.energy, value: 'High', label: 'Yield Output' },
        { icon: ICONS.shield, value: 'Grid-Compliant', label: 'Systems' },
        { icon: ICONS.globe,  value: 'Minimal', label: 'Maintenance' }
      ]
    }
  };
 
  const tabsEl = document.getElementById('techTabs');
  const copyEl = document.getElementById('techCopy');
  const processEl = document.getElementById('techProcess');
  const statsEl = document.getElementById('techStats');
 
  Object.keys(TECH_DATA).forEach((key) => {
    const t = TECH_DATA[key];
    const btn = document.createElement('button');
    btn.className = 'tech-tab' + (key === 'cbg' ? ' active' : '');
    btn.dataset.key = key;
    btn.innerHTML = '<div class="tech-tab-icon">' + t.tabIcon + '</div><div class="tech-tab-label">' + t.tabLabel + '</div>';
    btn.addEventListener('click', () => renderTech(key));
    tabsEl.appendChild(btn);
  });
 
  function renderTech(key){
    const t = TECH_DATA[key];
 
    document.querySelectorAll('.tech-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.key === key);
    });
 
    const isFirst = copyEl.innerHTML.trim() === '';
    copyEl.classList.remove('show');
 
    setTimeout(() => {
      copyEl.innerHTML =
        '<h3>' + t.title + '</h3>' +
        '<p>' + t.desc + '</p>' +
        '<ul class="tech-bullets">' +
          t.bullets.map(b => '<li><span class="tick"><svg viewBox="0 0 24 24"><path d="M5 12l4 4 10-10" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' + b + '</li>').join('') +
        '</ul>' +
        '<a href="#" class="tech-cta">' + t.cta +
          '<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>' +
        '</a>';
      requestAnimationFrame(() => copyEl.classList.add('show'));
 
      processEl.innerHTML = t.steps.map((label, i) =>
        '<div class="tech-step" style="transition-delay:' + (i*80) + 'ms">' +
          '<div class="step-media"><img src="YOUR-IMAGE-' + key.toUpperCase() + '-STEP-' + (i+1) + '.jpg" alt="' + label + '"></div>' +
          '<div class="step-num">' + (i+1) + '</div>' +
          '<div class="step-label">' + label + '</div>' +
        '</div>' +
        ( i < t.steps.length-1 ? '<div class="step-arrow" style="transition-delay:' + (i*80+40) + 'ms"><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>' : '' )
      ).join('');
 
      requestAnimationFrame(() => {
        processEl.querySelectorAll('.tech-step, .step-arrow').forEach(el => el.classList.add('show'));
      });
 
      statsEl.innerHTML = t.stats.map(s =>
        '<div class="tech-stat">' +
          '<div class="tech-stat-icon">' + s.icon + '</div>' +
          '<div><h5>' + s.value + '</h5><p>' + s.label + '</p></div>' +
        '</div>'
      ).join('');
 
    }, isFirst ? 0 : 180);
  }
 
  renderTech('cbg');
 
  const bottomCards = [document.getElementById('pillarsCard'), document.getElementById('approachCard')];
  const techBottomObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        techBottomObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  bottomCards.forEach(c => techBottomObserver.observe(c));
 
});