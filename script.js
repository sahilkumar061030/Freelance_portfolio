/* ================================================
   SAHIL KUMAR — PORTFOLIO JS
   Three.js 3D Scene, Animations, Interactions
   ================================================ */

// ---- Wait for DOM ----
document.addEventListener('DOMContentLoaded', () => {
  // ---- Loading Screen ----
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 1800);
  });

  // ---- Three.js 3D Hero Scene ----
  initHeroScene();

  // ---- Navbar Scroll ----
  initNavbar();

  // ---- Mobile Menu ----
  initMobileMenu();

  // ---- Typewriter ----
  initTypewriter();

  // ---- Scroll Reveal ----
  initScrollReveal();

  // ---- Animated Counters ----
  initCounters();

  // ---- Portfolio Filter ----
  initPortfolioFilter();

  // ---- Testimonial Carousel ----
  initCarousel();

  // ---- FAQ Accordion ----
  initFAQ();

  // ---- Contact Form ----
  initContactForm();

  // ---- Back to Top ----
  initBackToTop();

  // ---- Timeline Animation ----
  initTimeline();

  // ---- Smooth Scroll for Nav Links ----
  initSmoothScroll();
});


// ================================================
// THREE.JS 3D HERO SCENE
// ================================================
function initHeroScene() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Mouse tracking
  const mouse = { x: 0, y: 0 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // Colors
  const colors = [0x3b82f6, 0x8b5cf6, 0xec4899, 0x6366f1, 0xa855f7];

  // Floating shapes
  const shapes = [];
  const geometries = [
    new THREE.IcosahedronGeometry(1.5, 0),
    new THREE.TorusKnotGeometry(1, 0.3, 64, 8),
    new THREE.OctahedronGeometry(1.2, 0),
    new THREE.TorusGeometry(1.2, 0.4, 8, 32),
    new THREE.DodecahedronGeometry(1, 0),
  ];

  for (let i = 0; i < 12; i++) {
    const geo = geometries[i % geometries.length];
    const mat = new THREE.MeshBasicMaterial({
      color: colors[i % colors.length],
      wireframe: true,
      transparent: true,
      opacity: 0.15 + Math.random() * 0.15,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 50,
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 30
    );
    mesh.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );
    const scale = 0.5 + Math.random() * 1.5;
    mesh.scale.set(scale, scale, scale);
    mesh.userData = {
      rotSpeed: { x: (Math.random() - 0.5) * 0.005, y: (Math.random() - 0.5) * 0.005 },
      floatSpeed: 0.0005 + Math.random() * 0.001,
      floatOffset: Math.random() * Math.PI * 2,
      origY: mesh.position.y,
    };
    scene.add(mesh);
    shapes.push(mesh);
  }

  // Particle field
  const particleCount = window.innerWidth < 768 ? 300 : 800;
  const particleGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 80;
  }
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMaterial = new THREE.PointsMaterial({
    color: 0x8b5cf6,
    size: 0.08,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);

  // Central glowing sphere
  const sphereGeo = new THREE.SphereGeometry(3, 32, 32);
  const sphereMat = new THREE.MeshBasicMaterial({
    color: 0x8b5cf6,
    wireframe: true,
    transparent: true,
    opacity: 0.06,
  });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  scene.add(sphere);

  // Animation loop
  let time = 0;
  function animate() {
    requestAnimationFrame(animate);
    time += 0.01;

    // Rotate shapes
    shapes.forEach((mesh) => {
      mesh.rotation.x += mesh.userData.rotSpeed.x;
      mesh.rotation.y += mesh.userData.rotSpeed.y;
      mesh.position.y = mesh.userData.origY + Math.sin(time + mesh.userData.floatOffset) * 2;
    });

    // Rotate particles slowly
    particles.rotation.y += 0.0003;
    particles.rotation.x += 0.0001;

    // Pulse sphere
    const s = 1 + Math.sin(time * 0.5) * 0.1;
    sphere.scale.set(s, s, s);
    sphere.rotation.y += 0.002;
    sphere.rotation.x += 0.001;

    // Camera follow mouse
    camera.position.x += (mouse.x * 3 - camera.position.x) * 0.02;
    camera.position.y += (mouse.y * 2 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();

  // Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}


// ================================================
// NAVBAR
// ================================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('.section, .hero');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Solid background on scroll
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlight
    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
}


// ================================================
// MOBILE MENU
// ================================================
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}


// ================================================
// TYPEWRITER
// ================================================
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    'I Design Brands ✦',
    'I Write Content That Converts ✦',
    'I Build Websites That Perform ✦',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let pauseEnd = 0;

  function type() {
    const current = phrases[phraseIndex];

    if (!deleting) {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === current.length) {
        pauseEnd = Date.now() + 2000;
        deleting = true;
      }
    } else {
      if (Date.now() < pauseEnd) {
        requestAnimationFrame(type);
        return;
      }

      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    const speed = deleting ? 30 : 60;
    setTimeout(type, speed);
  }

  type();
}


// ================================================
// SCROLL REVEAL
// ================================================
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
}


// ================================================
// ANIMATED COUNTERS
// ================================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          animateCounter(el, target);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => observer.observe(c));
}

function animateCounter(el, target) {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 25);
}


// ================================================
// PORTFOLIO FILTER
// ================================================
function initPortfolioFilter() {
  const tabs = document.querySelectorAll('.tab-btn');
  const cards = document.querySelectorAll('.portfolio-card');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      cards.forEach((card, index) => {
        const category = card.dataset.category;

        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden-card');
          card.style.animation = `fadeInUp 0.4s ${index * 0.05}s both`;
        } else {
          card.classList.add('hidden-card');
        }
      });
    });
  });
}

// FadeInUp keyframe for portfolio (add dynamically)
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);


// ================================================
// PROJECT MODAL
// ================================================
function openModal(cardEl) {
  const hidden = cardEl.querySelector('.card-info-hidden');
  if (!hidden) return;

  document.getElementById('modalTitle').textContent = hidden.dataset.title;
  document.getElementById('modalProblem').textContent = hidden.dataset.problem;
  document.getElementById('modalSolution').textContent = hidden.dataset.solution;
  document.getElementById('modalResult').textContent = hidden.dataset.result;

  // Build link buttons
  const linksContainer = document.getElementById('modalLinks');
  linksContainer.innerHTML = '';

  const liveUrl = cardEl.dataset.live;
  const githubUrl = cardEl.dataset.github;

  if (liveUrl) {
    linksContainer.innerHTML += `<a href="${liveUrl}" target="_blank" class="modal-link-btn live">🌐 Live Demo</a>`;
  }
  if (githubUrl) {
    linksContainer.innerHTML += `<a href="${githubUrl}" target="_blank" class="modal-link-btn github">💻 View Code</a>`;
  }

  document.getElementById('projectModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('projectModal').classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on overlay click
document.getElementById('projectModal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});


// ================================================
// TESTIMONIAL CAROUSEL
// ================================================
function initCarousel() {
  const track = document.getElementById('testimonialTrack');
  const dots = document.querySelectorAll('.dot');
  if (!track || !dots.length) return;

  let currentSlide = 0;
  const totalSlides = dots.length;
  let autoplayTimer;

  function goToSlide(index) {
    currentSlide = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d) => d.classList.remove('active'));
    dots[index].classList.add('active');
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.slide));
      resetAutoplay();
    });
  });

  function autoplay() {
    autoplayTimer = setInterval(() => {
      const next = (currentSlide + 1) % totalSlides;
      goToSlide(next);
    }, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplay();
  }

  autoplay();
}


// ================================================
// FAQ ACCORDION
// ================================================
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      items.forEach((i) => {
        i.classList.remove('open');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if wasn't open)
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}


// ================================================
// CONTACT FORM (sends email via formsubmit.co)
// ================================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validation
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !message) return;

    // Get submit button and show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;

    // Send via formsubmit.co AJAX
    const formData = new FormData(form);

    fetch('https://formsubmit.co/ajax/sahilkumarverma23@gmail.com', {
      method: 'POST',
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        // Show success toast
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4000);

        // Reset form
        form.reset();
      })
      .catch((err) => {
        // Fallback: open mailto
        const subject = encodeURIComponent('Portfolio Contact from ' + name);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nMessage: ${message}`);
        window.open(`mailto:sahilkumarverma23@gmail.com?subject=${subject}&body=${body}`);
      })
      .finally(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      });
  });
}


// ================================================
// BACK TO TOP
// ================================================
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


// ================================================
// TIMELINE ANIMATION
// ================================================
function initTimeline() {
  const steps = document.querySelectorAll('.timeline-step');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Activate steps sequentially
          const index = Array.from(steps).indexOf(entry.target);
          setTimeout(() => {
            entry.target.classList.add('active');
          }, index * 300);
        }
      });
    },
    { threshold: 0.3 }
  );

  steps.forEach((step) => observer.observe(step));
}


// ================================================
// SMOOTH SCROLL
// ================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}
