/* ============================================
   MINTREX — Interactive Script
   Scroll animations, FAQ, counters, navbar
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initNavbarScroll();
  initCounterAnimation();
  initParallax();
  initLiveNodeFeed();
});

/* ── Scroll Animations (IntersectionObserver) ── */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve stagger-children so they can re-animate if revisited
        if (!entry.target.classList.contains('stagger-children')) {
          observer.unobserve(entry.target);
        }
      }
    });
  }, observerOptions);

  // Observe all animated elements
  document.querySelectorAll('.animate-on-scroll, .stagger-children, .animate-left, .animate-right').forEach(el => {
    observer.observe(el);
  });
}

/* ── Navbar — Background blur on scroll ── */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Initial check
}

/* ── Mobile Menu Toggle ── */
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  if (navLinks && hamburger) {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  }
}

// Close menu when clicking a link
document.addEventListener('click', (e) => {
  if (e.target.closest('.navbar-links a') && window.innerWidth <= 768) {
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    if (navLinks) navLinks.classList.remove('open');
    if (hamburger) hamburger.classList.remove('active');
  }
});

/* ── FAQ Accordion ── */
function toggleFaq(button) {
  const item = button.closest('.faq-item');
  const isActive = item.classList.contains('active');

  // Close all
  document.querySelectorAll('.faq-item').forEach(i => {
    i.classList.remove('active');
  });

  // Open clicked (if wasn't active)
  if (!isActive) {
    item.classList.add('active');
  }
}

/* ── Counter Animation (About Page Stats) ── */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (counters.length === 0) return;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
}

function animateCounter(element) {
  const target = parseInt(element.dataset.target);
  const prefix = element.dataset.prefix || '';
  const suffix = element.dataset.suffix || '';
  const duration = 2000;
  const start = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    element.textContent = prefix + current + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = prefix + target + suffix;
    }
  }

  requestAnimationFrame(update);
}

/* ── Parallax Effect for Sphere Image ── */
function initParallax() {
  const sphereImg = document.getElementById('sphereImg');
  if (!sphereImg) return;

  window.addEventListener('scroll', () => {
    const rect = sphereImg.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight && rect.bottom > 0) {
      const scrollProgress = (windowHeight - rect.top) / (windowHeight + rect.height);
      const translateY = (scrollProgress - 0.5) * 30;
      sphereImg.style.transform = `translateY(${translateY}px)`;
    }
  }, { passive: true });
}

/* ── Smooth scroll for anchor links ── */
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (link) {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
});

/* ── Live Node Feed Simulation ── */
function initLiveNodeFeed() {
  const nodeFeed = document.querySelector('.node-feed');
  if (!nodeFeed) return;

  const listItems = Array.from(nodeFeed.querySelectorAll('li'));
  
  // Data for mock updates
  const nodes = [
    { flag: '🇮🇳', name: 'India Node / UPI' },
    { flag: '🇵🇰', name: 'Pakistan Node / Raast' },
    { flag: '🇧🇩', name: 'Bangladesh Node / Wallet' },
    { flag: '🇪🇬', name: 'Egypt Node / Local APM' },
    { flag: '🇪🇹', name: 'Ethiopia Node / Telebirr' },
    { flag: '🇳🇵', name: 'Nepal Node / Fonepay' },
    { flag: '🇧🇷', name: 'Brazil Node / PIX' },
    { flag: '🇯🇲', name: 'Jamaica Node / Scotia' },
    { flag: '🇨🇷', name: 'Costa Rica Node / SNIPE' },
    { flag: '🇧🇹', name: 'Bhutan Node / BNB' },
    { flag: '🇧🇭', name: 'Bahrain Node / BenefitPay' },
    { flag: '🇱🇦', name: 'Laos Node / BCEL One' },
    { flag: '🇺🇾', name: 'Uruguay Node / BROU' },
    { flag: '🇦🇷', name: 'Argentina Node / CBU' },
    { flag: '🇹🇳', name: 'Tunisia Node / D17' }
  ];
  
  const statuses = [
    'Settled < 1s',
    'Settled < 2s',
    'Success',
    'Validated',
    'Settled < 3s'
  ];

  function updateRandomNode() {
    // Pick a random list item to update
    const randomLiIndex = Math.floor(Math.random() * listItems.length);
    const li = listItems[randomLiIndex];
    
    // Generate new mock data
    const randomNode = nodes[Math.floor(Math.random() * nodes.length)];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    
    // Animate out
    li.style.opacity = '0';
    li.style.transform = 'translateY(-10px)';
    
    setTimeout(() => {
      // Update DOM
      li.innerHTML = `
        <span class="node-name"><span class="flag">${randomNode.flag}</span> ${randomNode.name}</span>
        <span class="node-status">${randomStatus}</span>
      `;
      
      // Animate in
      li.style.opacity = '1';
      li.style.transform = 'translateY(0)';
      
      // Add background flash effect
      li.classList.remove('update-flash');
      void li.offsetWidth; // trigger reflow
      li.classList.add('update-flash');
    }, 300); // Wait for fade out
  }

  // Initial styling for transition
  listItems.forEach(li => {
    li.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  });

  // Run update periodically (every 1.5 - 3.5 seconds)
  function scheduleNextUpdate() {
    const nextInterval = Math.random() * 2000 + 1500;
    setTimeout(() => {
      updateRandomNode();
      scheduleNextUpdate();
    }, nextInterval);
  }

  scheduleNextUpdate();
}
