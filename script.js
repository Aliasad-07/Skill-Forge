// ===== UTILITY: TOAST NOTIFICATION =====
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    toastMsg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== NAVBAR SCROLL EFFECT & ACTIVE LINKS =====
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id], header[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    // Navbar glass effect
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Scroll-to-top button visibility
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }

    // Active nav link on scroll
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ===== SCROLL TO TOP =====
document.getElementById('scrollTopBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SMOOTH SCROLL WITH OFFSET =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = 90;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ===== ANIMATED COUNTER =====
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        // Format with K for thousands
        if (target >= 1000) {
            el.textContent = (current / 1000).toFixed(1).replace('.0', '') + 'K+';
        } else if (el.closest('.stat-item').querySelector('p').textContent.includes('%')) {
            el.textContent = Math.floor(current) + '%';
        } else {
            el.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Intersection Observer for counters
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(counter => {
    counterObserver.observe(counter);
});

// ===== COURSE FILTER TABS =====
const filterBtns = document.querySelectorAll('.filter-btn');
const courseCards = document.querySelectorAll('.course-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        courseCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'none';
                requestAnimationFrame(() => {
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                });
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ===== HERO SEARCH =====
document.getElementById('heroSearchBtn').addEventListener('click', () => {
    const query = document.getElementById('heroSearch').value.trim().toLowerCase();
    if (!query) return;

    // Scroll to courses section
    const coursesSection = document.getElementById('courses');
    const offset = 90;
    const top = coursesSection.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });

    // Filter by search query
    let found = false;
    courseCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const tags = card.querySelectorAll('.course-tags span');
        const tagText = Array.from(tags).map(t => t.textContent.toLowerCase()).join(' ');
        const cat = card.getAttribute('data-category');

        if (title.includes(query) || tagText.includes(query) || cat.includes(query)) {
            card.classList.remove('hidden');
            found = true;
        } else {
            card.classList.add('hidden');
        }
    });

    // Reset filter tabs
    filterBtns.forEach(b => b.classList.remove('active'));
    filterBtns[0].classList.add('active');

    if (!found) {
        showToast('No courses found for "' + query + '". Showing all courses.');
        courseCards.forEach(card => card.classList.remove('hidden'));
    }
});

// Search on Enter key
document.getElementById('heroSearch').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('heroSearchBtn').click();
    }
});

// ===== MODAL LOGIC =====
const modalOverlay = document.getElementById('modalOverlay');
const loginContent = document.getElementById('loginContent');
const signupContent = document.getElementById('signupContent');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const closeModal = document.getElementById('closeModal');
const closeSignup = document.getElementById('closeSignup');
const toSignup = document.getElementById('toSignup');
const toLogin = document.getElementById('toLogin');

function openModal(show, hide) {
    modalOverlay.style.display = 'flex';
    show.style.display = 'block';
    hide.style.display = 'none';
    document.body.style.overflow = 'hidden';
}

function closeAll() {
    modalOverlay.style.display = 'none';
    document.body.style.overflow = 'auto';
}

loginBtn.addEventListener('click', () => openModal(loginContent, signupContent));
signupBtn.addEventListener('click', () => openModal(signupContent, loginContent));
closeModal.addEventListener('click', closeAll);
closeSignup.addEventListener('click', closeAll);
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeAll(); });
toSignup.addEventListener('click', () => openModal(signupContent, loginContent));
toLogin.addEventListener('click', () => openModal(loginContent, signupContent));

// Escape key to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
});

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
const navLinksMenu = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinksMenu.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinksMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.replace('fa-times', 'fa-bars');
    });
});

// ===== FORM SUBMISSIONS (with Toast) =====
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    closeAll();
    setTimeout(() => showToast('Welcome back! Login successful.'), 300);
});

document.getElementById('signupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    closeAll();
    setTimeout(() => showToast('Account created! Welcome to Skill Forge 🎉'), 300);
});

// ===== NEWSLETTER FORM =====
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('You\'re in! Check your inbox for free courses 🚀');
});

// ===== ENROLL BUTTONS =====
document.querySelectorAll('.enroll-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openModal(signupContent, loginContent);
    });
});

// ===== VIEW ALL COURSES BUTTON =====
document.getElementById('viewAllBtn').addEventListener('click', () => {
    showToast('Full course catalog coming soon! Stay tuned 🔥');
});

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-item, .path-card, .testimonial-card, .course-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    animateOnScroll.observe(el);
});

// ===== CARD ICON COLORS (CSS variable fallback for older browsers) =====
document.querySelectorAll('.card-icon').forEach(icon => {
    const color = icon.style.getPropertyValue('--icon-color') || '#4f46e5';
    icon.style.color = color;
    icon.style.backgroundColor = color + '18';
});

// Inject fadeInUp animation
const style = document.createElement('style');
style.textContent = `
@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);
