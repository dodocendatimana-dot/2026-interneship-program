const hamburger = document.getElementById('hamburger');
const navPanel = document.getElementById('navPanel');
const scrollTopButton = document.getElementById('scrollTop');

if (hamburger && navPanel) {
    hamburger.addEventListener('click', () => {
        navPanel.classList.toggle('active');
    });

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.nav-content')) {
            navPanel.classList.remove('active');
        }
    });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);
        if (!target) {
            return;
        }

        event.preventDefault();
        navPanel && navPanel.classList.remove('active');

        const siteHeader = document.querySelector('.site-header');
        const headerOffset = siteHeader ? siteHeader.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset + 8;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});

const animateCounters = () => {
    document.querySelectorAll('.stat-number').forEach((counter) => {
        if (counter.dataset.done === 'true') {
            return;
        }

        const target = Number(counter.dataset.target || 0);
        const duration = 1800;
        const startTime = performance.now();

        const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const value = Math.floor(progress * target);
            counter.textContent = `${value.toLocaleString()}+`;

            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                counter.textContent = `${target.toLocaleString()}+`;
                counter.dataset.done = 'true';
            }
        };

        requestAnimationFrame(tick);
    });
};

const impactSection = document.querySelector('.impact');

if (impactSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.disconnect();
            }
        });
    }, { threshold: 0.35 });

    observer.observe(impactSection);
}

// Fallback: animate counters on any page that has stat-number elements but no .impact section
const statNumbers = document.querySelectorAll('.stat-number');
if (statNumbers.length > 0 && !impactSection) {
    const statContainer = statNumbers[0].closest('section');
    if (statContainer) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.35 });
        observer.observe(statContainer);
    }
}

window.addEventListener('scroll', () => {
    if (!scrollTopButton) {
        return;
    }

    if (window.scrollY > 500) {
        scrollTopButton.classList.add('visible');
    } else {
        scrollTopButton.classList.remove('visible');
    }
});

scrollTopButton && scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const initAuthModal = () => {
    const accountBtn = document.querySelector('.sign-in-btn');
    const modal = document.getElementById('authModal');
    const closeBtn = document.getElementById('modalClose');
    const tabs = document.querySelectorAll('.auth-tab');
    const tabPanels = document.querySelectorAll('.auth-tab-panel');
    const googleBtns = document.querySelectorAll('.google-button');
    const forms = document.querySelectorAll('.auth-form');
    const toggleBtns = document.querySelectorAll('.password-toggle');

    if (!modal) return;

    const showPanel = (tabName) => {
        tabs.forEach(t => t.classList.remove('active'));
        tabPanels.forEach(p => p.classList.remove('active'));
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(tabName === 'sign-in' ? 'signInPanel' : 'signUpPanel').classList.add('active');
    };

    const mockLogin = (type) => {
        localStorage.setItem('macroUser', JSON.stringify({ id: 'mock' + Date.now(), name: 'Mock User', email: 'mock@example.com' }));
        alert(type === 'google' ? 'Mock Google login success!' : 'Login successful!');
        modal.classList.remove('open');
        const userBtn = document.querySelector('.sign-in-btn');
        if (userBtn) userBtn.innerHTML = '<i class="fa-solid fa-user-check"></i>';
    };

    if (accountBtn) accountBtn.addEventListener('click', () => {
        const user = localStorage.getItem('macroUser');
        if (user) {
            // Logout
            localStorage.removeItem('macroUser');
            accountBtn.innerHTML = '<i class="fa-regular fa-user"></i>';
            accountBtn.title = 'Sign In';
            alert('Logged out successfully!');
        } else {
            modal.classList.add('open');
        }
    });

    if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('open'));

    tabs.forEach(tab => tab.addEventListener('click', () => showPanel(tab.dataset.tab)));

    googleBtns.forEach(btn => btn.addEventListener('click', () => mockLogin('google')));

    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            mockLogin('email');
        });
    });

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.closest('.password-field').querySelector('input');
            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            btn.innerHTML = isPassword ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
        });
    });

    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
    });

    // Check if logged in
    const user = localStorage.getItem('macroUser');
    if (user) {
        accountBtn.innerHTML = '<i class="fa-solid fa-sign-out-alt"></i>';
        accountBtn.title = 'Log Out';
        accountBtn.classList.add('logged-in');
    }
};

const initAccountLinks = initAuthModal;

const exploreData = {
    technologies: {
        footer: 'SMART TECHNOLOGY SOLUTIONS',
        items: [
            { icon: '<i class="fa-regular fa-lightbulb"></i>', title: 'Artificial Intelligence & Machine Learning', href: 'products.html' },
            { icon: '<i class="fa-solid fa-cloud-arrow-up"></i>', title: 'Cloud Computing & DevOps', href: 'products.html' },
            { icon: '<i class="fa-solid fa-shield-halved"></i>', title: 'Cybersecurity & Network Security', href: 'products.html' },
            { icon: '<i class="fa-solid fa-chart-simple"></i>', title: 'Data Science & Analytics', href: 'products.html' },
            { icon: '<i class="fa-solid fa-bolt"></i>', title: 'Internet of Things (IoT)', href: 'products.html' },
            { icon: '<i class="fa-solid fa-qrcode"></i>', title: 'Blockchain Technology', href: 'products.html' },
            { icon: '<i class="fa-solid fa-mobile-screen-button"></i>', title: 'Mobile App Development', href: 'products.html' },
            { icon: '<i class="fa-solid fa-globe"></i>', title: 'Web Development', href: 'products.html' },
            { icon: '<i class="fa-solid fa-database"></i>', title: 'Database Management', href: 'products.html' }
        ]
    },
    programming: {
        footer: 'E-VISITORS SYSTEM',
        items: [
            { icon: 'JS', iconClass: 'programming-icon js-icon', title: 'JavaScript', href: 'products.html' },
            { icon: '<i class="fa-brands fa-java"></i>', iconClass: 'programming-icon java-icon', title: 'Java', href: 'products.html' },
            { icon: 'C++', iconClass: 'programming-icon cpp-icon', title: 'C++', href: 'products.html' },
            { icon: 'PHP', iconClass: 'programming-icon php-icon', title: 'PHP', href: 'products.html' },
            { icon: '<i class="fa-regular fa-gem"></i>', iconClass: 'programming-icon ruby-icon', title: 'Ruby', href: 'products.html' },
            { icon: 'GO', iconClass: 'programming-icon go-icon', title: 'Go', href: 'products.html' },
            { icon: 'K', iconClass: 'programming-icon kotlin-icon', title: 'Kotlin', href: 'products.html' },
            { icon: 'TS', iconClass: 'programming-icon ts-icon', title: 'TypeScript', href: 'products.html' },
            { icon: 'R', iconClass: 'programming-icon rust-icon', title: 'Rust', href: 'products.html' }
        ]
    },
    products: {
        footer: 'PRODUCTS FOR BUSINESS GROWTH',
        items: [
            { icon: '<i class="fa-solid fa-laptop-code"></i>', title: 'Custom Software', href: 'products.html' },
            { icon: '<i class="fa-solid fa-cash-register"></i>', title: 'POS Systems', href: 'products.html' },
            { icon: '<i class="fa-solid fa-id-card"></i>', title: 'E-Visitors System', href: 'products.html' },
            { icon: '<i class="fa-solid fa-school"></i>', title: 'School Management', href: 'products.html' },
            { icon: '<i class="fa-solid fa-hospital"></i>', title: 'Clinic Management', href: 'products.html' },
            { icon: '<i class="fa-solid fa-box-open"></i>', title: 'Inventory System', href: 'products.html' }
        ]
    },
    programs: {
        footer: 'LEARN WITH MACRO KIGALI',
        items: [
            { icon: '<i class="fa-solid fa-graduation-cap"></i>', title: 'Software Bootcamp', href: 'training.html' },
            { icon: '<i class="fa-solid fa-code"></i>', title: 'Web Development Training', href: 'training.html' },
            { icon: '<i class="fa-solid fa-mobile-screen-button"></i>', title: 'Mobile App Training', href: 'training.html' },
            { icon: '<i class="fa-solid fa-cloud"></i>', title: 'Cloud & DevOps Program', href: 'training.html' },
            { icon: '<i class="fa-solid fa-robot"></i>', title: 'AI & Robotics Club', href: 'training.html' },
            { icon: '<i class="fa-solid fa-certificate"></i>', title: 'Certification Tracks', href: 'training.html' }
        ]
    },
    consulting: {
        footer: 'EXPERT GUIDANCE FOR YOUR TEAM',
        items: [
            { icon: '<i class="fa-solid fa-user-tie"></i>', title: 'IT Strategy Consulting', href: 'contact.html' },
            { icon: '<i class="fa-solid fa-diagram-project"></i>', title: 'Digital Transformation', href: 'contact.html' },
            { icon: '<i class="fa-solid fa-shield-halved"></i>', title: 'Security Audits', href: 'contact.html' },
            { icon: '<i class="fa-solid fa-network-wired"></i>', title: 'Infrastructure Planning', href: 'contact.html' },
            { icon: '<i class="fa-solid fa-chart-line"></i>', title: 'Data Advisory', href: 'contact.html' },
            { icon: '<i class="fa-solid fa-handshake"></i>', title: 'Project Support', href: 'contact.html' }
        ]
    },
    leveraging: {
        footer: 'USE TECHNOLOGY TO SCALE FAST',
        items: [
            { icon: '<i class="fa-solid fa-building-columns"></i>', title: 'Government Digital Systems', href: 'products.html' },
            { icon: '<i class="fa-solid fa-briefcase"></i>', title: 'SME Automation', href: 'products.html' },
            { icon: '<i class="fa-solid fa-globe"></i>', title: 'Web Presence Growth', href: 'products.html' },
            { icon: '<i class="fa-solid fa-people-group"></i>', title: 'Community Tech Programs', href: 'training.html' },
            { icon: '<i class="fa-solid fa-server"></i>', title: 'Managed Platforms', href: 'products.html' },
            { icon: '<i class="fa-solid fa-chart-pie"></i>', title: 'Business Intelligence', href: 'products.html' }
        ]
    }
};

const exploreGrid = document.getElementById('exploreGrid');
const exploreFooterTitle = document.getElementById('exploreFooterTitle');
const exploreTabs = document.querySelectorAll('.explore-tab');

const renderExploreCategory = (category) => {
    if (!exploreGrid || !exploreFooterTitle || !exploreData[category]) {
        return;
    }

    const section = exploreData[category];
    exploreGrid.innerHTML = section.items.map((item) => `
        <a class="explore-card" href="${item.href}">
            <div class="explore-icon ${item.iconClass || ''}">${item.icon}</div>
            <h3>${item.title}</h3>
        </a>
    `).join('');

    exploreFooterTitle.textContent = section.footer;
};

if (exploreTabs.length) {
    exploreTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            exploreTabs.forEach((item) => item.classList.remove('active'));
            tab.classList.add('active');
            renderExploreCategory(tab.dataset.category);
        });
    });

    const activeTab = document.querySelector('.explore-tab.active');
    renderExploreCategory(activeTab ? activeTab.dataset.category : 'programming');
}

const initTestimoniesSlider = () => {
    const track = document.getElementById('testimonyTrack');
    const slides = track ? Array.from(track.children) : [];
    const dots = Array.from(document.querySelectorAll('#testimonyDots button'));
    const prevButton = document.querySelector('.testimony-arrow.prev');
    const nextButton = document.querySelector('.testimony-arrow.next');

    if (!track || !slides.length) {
        return;
    }

    let currentIndex = 0;
    let autoSlideId;

    const updateSlider = () => {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, index) => dot.classList.toggle('active', index === currentIndex));
    };

    const goToSlide = (index) => {
        currentIndex = (index + slides.length) % slides.length;
        updateSlider();
    };

    const restartAutoSlide = () => {
        clearInterval(autoSlideId);
        autoSlideId = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 3200);
    };

    prevButton && prevButton.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        restartAutoSlide();
    });

    nextButton && nextButton.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        restartAutoSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            restartAutoSlide();
        });
    });

    updateSlider();
    restartAutoSlide();
};

const initAwardsCarousel = () => {
    const track = document.querySelector('.awards-track');
    const cards = track ? Array.from(track.querySelectorAll('.award-card')) : [];

    if (!track || cards.length === 0) return;

    const marquee = track.parentElement;
    const cardWidth = 180;
    const gap = 16;
    const totalWidth = cards.length * (cardWidth + gap);

    // Set explicit width so absolute children have a reference
    track.style.width = `${totalWidth}px`;
    track.style.left = '0';
    track.style.transform = 'translateX(0)';
    track.style.transition = 'transform 0.5s ease';

    cards.forEach((card, index) => {
        card.style.left = `${index * (cardWidth + gap)}px`;
    });

    let currentIndex = 0;

    const updatePositions = () => {
        const marqueeWidth = marquee.offsetWidth;
        const centerCardX = currentIndex * (cardWidth + gap) + cardWidth / 2;
        const targetX = marqueeWidth / 2 - centerCardX;

        track.style.transform = `translateX(${targetX}px)`;

        cards.forEach((card, index) => {
            card.classList.remove('center', 'left', 'right');

            const prev = (currentIndex - 1 + cards.length) % cards.length;
            const next = (currentIndex + 1) % cards.length;

            if (index === currentIndex) {
                card.classList.add('center');
            } else if (index === prev) {
                card.classList.add('left');
            } else if (index === next) {
                card.classList.add('right');
            }
        });
    };

    updatePositions();

    setInterval(() => {
        currentIndex = (currentIndex + 1) % cards.length;
        updatePositions();
    }, 2500);
};

// Search functionality
const searchMap = {
    'home': 'index.html',
    'about': 'about.html',
    'training': 'training.html',
    'sanhub': 'training.html',
    'opportunity': 'opportunity.html',
    'products': 'products.html',
    'impact': 'impact.html',
    'achievements': 'impact.html',
    'awards': 'impact.html',
    'contact': 'contact.html',
    'web development': 'products.html',
    'mobile development': 'products.html',
    'cybersecurity': 'products.html',
    'data science': 'products.html',
    'cloud': 'products.html',
    'ai': 'products.html',
    'machine learning': 'products.html',
    'blockchain': 'products.html',
    'iot': 'products.html',
    'consulting': 'contact.html',
    'services': 'products.html'
};

function performSearch(query) {
    query = query.toLowerCase();
    for (const [key, page] of Object.entries(searchMap)) {
        if (query.includes(key) || key.includes(query)) {
            window.location.href = page;
            return;
        }
    }
    // If no match, alert user
    alert('No matching page found. Try keywords like: home, about, training, products, contact, web development, cybersecurity');
}

document.addEventListener('DOMContentLoaded', () => {
    initTestimoniesSlider();
    initAwardsCarousel();

    // Handle contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async(e) => {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);

            try {
                const response = await fetch('/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
                });

                const result = await response.json();
                if (result.success) {
                    alert('Thank you for your message! We will get back to you soon.');
                    contactForm.reset();
                } else {
                    alert('There was an error sending your message. Please try again.');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('There was an error sending your message. Please try again.');
            }
        });
    }

    // Handle search functionality
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    performSearch(query);
                }
            }
        });
    }
});

// ===============================
// INNOVATIONS
// ===============================

/* --- Dark Mode Toggle --- */
const initDarkMode = () => {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    const applyTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        toggle.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem('macro-theme', theme);
    };

    const savedTheme = localStorage.getItem('macro-theme');
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        applyTheme('light');
    }

    toggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
    });
};

/* --- Scroll Reveal --- */
const initScrollReveal = () => {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (revealElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach((el) => observer.observe(el));
};

/* --- Typing Effect --- */
const initTypingEffect = () => {
    const typingElement = document.getElementById('typingEffect');
    if (!typingElement) return;

    const words = ['Mobile Development', 'Web Development', 'Cybersecurity', 'Data Science & AI', 'Cloud Computing'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let pauseEnd = false;

    const type = () => {
        const currentWord = words[wordIndex];
        let displayText = currentWord.substring(0, charIndex);
        typingElement.textContent = displayText;

        if (!isDeleting && charIndex < currentWord.length) {
            charIndex++;
            setTimeout(type, 80);
        } else if (isDeleting && charIndex > 0) {
            charIndex--;
            setTimeout(type, 40);
        } else if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(type, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500);
        }
    };

    setTimeout(type, 600);
};

/* --- FAQ Accordion --- */
const initFAQ = () => {
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length === 0) return;

    faqItems.forEach((item) => {
        const question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            // Close all others (optional accordion behavior)
            faqItems.forEach((other) => {
                if (other !== item) other.classList.remove('open');
            });

            item.classList.toggle('open', !isOpen);
        });
    });
};

/* --- Cookie Consent --- */
const initCookieConsent = () => {
    const banner = document.getElementById('cookieBanner');
    if (!banner) return;

    const consent = localStorage.getItem('macro-cookie-consent');
    if (consent === 'accepted' || consent === 'dismissed') return;

    setTimeout(() => {
        banner.classList.add('show');
    }, 1200);

    const acceptBtn = document.getElementById('cookieAccept');
    const dismissBtn = document.getElementById('cookieDismiss');

    acceptBtn && acceptBtn.addEventListener('click', () => {
        localStorage.setItem('macro-cookie-consent', 'accepted');
        banner.classList.remove('show');
    });

    dismissBtn && dismissBtn.addEventListener('click', () => {
        localStorage.setItem('macro-cookie-consent', 'dismissed');
        banner.classList.remove('show');
    });
};

/* --- Scroll Progress Ring --- */
const initScrollProgressRing = () => {
    const ring = document.getElementById('scrollProgressRing');
    const progressCircle = document.getElementById('scrollProgressCircle');
    if (!ring || !progressCircle) return;

    const circumference = 2 * Math.PI * 22;
    progressCircle.style.strokeDasharray = circumference;
    progressCircle.style.strokeDashoffset = circumference;

    const onScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? scrollTop / docHeight : 0;

        const offset = circumference - progress * circumference;
        progressCircle.style.strokeDashoffset = offset;

        if (scrollTop > 300) {
            ring.classList.add('visible');
        } else {
            ring.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    ring.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
};

/* --- Live Chat Widget --- */
const initChatWidget = () => {
    const chatButton = document.getElementById('chatButton');
    const chatWindow = document.getElementById('chatWindow');
    const chatClose = document.getElementById('chatClose');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatBody = document.getElementById('chatBody');

    if (!chatButton || !chatWindow) return;

    const toggleChat = () => {
        const isOpen = chatWindow.classList.contains('open');
        chatWindow.classList.toggle('open', !isOpen);
        chatButton.classList.toggle('pulse', isOpen);
        if (!isOpen) {
            setTimeout(() => chatInput && chatInput.focus(), 300);
        }
    };

    chatButton.addEventListener('click', toggleChat);
    chatClose && chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('open');
        chatButton.classList.add('pulse');
    });

    const botReplies = [
        "Thanks for reaching out! How can I help you today?",
        "We offer web development, mobile apps, cybersecurity, and training through SANHUB.",
        "You can contact us at info@macrokigali.com or call +250 780 309 833.",
        "Our office is at Plot 48, KN 1 Road, Sofaru Building, Kigali-Rwanda.",
        "Would you like to schedule a consultation? Visit our Contact page!",
        "Is there anything else I can assist with?"
    ];

    const addMessage = (text, sender) => {
        if (!chatBody) return;
        const msg = document.createElement('div');
        msg.className = `chat-message ${sender}`;
        msg.textContent = text;
        chatBody.appendChild(msg);
        chatBody.scrollTop = chatBody.scrollHeight;
    };

    const sendMessage = () => {
        if (!chatInput) return;
        const text = chatInput.value.trim();
        if (!text) return;
        addMessage(text, 'user');
        chatInput.value = '';

        setTimeout(() => {
            const reply = botReplies[Math.floor(Math.random() * botReplies.length)];
            addMessage(reply, 'bot');
        }, 800 + Math.random() * 600);
    };

    chatSend && chatSend.addEventListener('click', sendMessage);
    chatInput && chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
};

/* --- Preloader --- */
const initPreloader = () => {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const visited = sessionStorage.getItem('macro-visited');
    if (visited) {
        preloader.classList.add('done');
        return;
    }

    setTimeout(() => {
        preloader.classList.add('done');
        sessionStorage.setItem('macro-visited', 'true');
    }, 1600);
};

/* --- Dynamic Year --- */
const initDynamicYear = () => {
    const yearElements = document.querySelectorAll('.year-dynamic');
    const currentYear = new Date().getFullYear();
    yearElements.forEach((el) => {
        el.textContent = currentYear;
    });
};

/* --- Newsletter --- */
const initNewsletter = () => {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    const message = document.getElementById('newsletterMessage');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value.trim();

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            if (message) {
                message.textContent = 'Please enter a valid email address.';
                message.className = 'newsletter-message error';
            }
            return;
        }

        if (message) {
            message.textContent = 'Thank you for subscribing! 🎉';
            message.className = 'newsletter-message success';
        }
        form.reset();

        setTimeout(() => {
            if (message) message.textContent = '';
        }, 4000);
    });
};

const initPasswordToggle = () => {
    const toggle = document.querySelector('[data-password-toggle]');
    const password = document.getElementById('password');
    if (!toggle || !password) return;

    toggle.addEventListener('click', () => {
        const isPassword = password.type === 'password';
        password.type = isPassword ? 'text' : 'password';
        toggle.innerHTML = isPassword ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
    });
};

const initLoginForm = () => {
    const form = document.getElementById('loginForm');
    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        localStorage.setItem('macroPeopleAccess', 'true');
        window.location.href = 'people.html';
    });
};

const getLocalPeople = () => JSON.parse(localStorage.getItem('macroPeopleRecords') || '[]');

const saveLocalPeople = (records) => {
    localStorage.setItem('macroPeopleRecords', JSON.stringify(records));
};

const renderPeopleRecords = (people) => {
    const tableBody = document.getElementById('peopleTableBody');
    const empty = document.getElementById('peopleEmpty');
    const count = document.getElementById('peopleCount');
    if (!tableBody) return;

    if (count) count.textContent = people.length.toString();
    if (empty) empty.classList.toggle('visible', people.length === 0);

    tableBody.innerHTML = people.map((person) => `
        <tr>
            <td>${person.name || '-'}</td>
            <td>${person.email || '-'}</td>
            <td>${person.phone || '-'}</td>
            <td>${person.role || '-'}</td>
            <td>${person.organization || '-'}</td>
            <td>${person.createdAt ? new Date(person.createdAt).toLocaleDateString() : '-'}</td>
        </tr>
    `).join('');
};

const loadPeopleRecords = async() => {
    const status = document.getElementById('peopleStatus');
    if (!document.getElementById('peopleTableBody')) return;

    try {
        const response = await fetch('/api/people');
        if (!response.ok) throw new Error('API unavailable');
        const data = await response.json();
        renderPeopleRecords(data.people || []);
        if (status) status.textContent = 'Records loaded from database.';
    } catch (error) {
        const localRecords = getLocalPeople();
        renderPeopleRecords(localRecords);
        if (status) status.textContent = 'Database unavailable. Showing browser records.';
    }
};

const initPeoplePage = () => {
    const form = document.getElementById('peopleForm');
    if (!form) return;

    loadPeopleRecords();

    form.addEventListener('submit', async(event) => {
        event.preventDefault();
        const status = document.getElementById('peopleStatus');
        const formData = new FormData(form);
        const person = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/api/people', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(person)
            });

            if (!response.ok) throw new Error('API unavailable');
            form.reset();
            if (status) status.textContent = 'Person saved to database.';
            await loadPeopleRecords();
        } catch (error) {
            const localRecords = [{...person, createdAt: new Date().toISOString() }, ...getLocalPeople()];
            saveLocalPeople(localRecords);
            form.reset();
            renderPeopleRecords(localRecords);
            if (status) status.textContent = 'Database unavailable. Person saved in this browser.';
        }
    });
};

// News & Trends functionality
let currentTab = 'all';
let allNews = [];

async function fetchNews() {
    const newsGrid = document.querySelector('.news-grid');
    const loader = document.querySelector('.news-loader');
    if (!newsGrid) return;

    try {
        loader.style.display = 'flex';

        // Fetch news and trends
        const [newsResponse, trendsResponse] = await Promise.all([
            fetch('/api/news'),
            fetch('/api/trends')
        ]);

        const newsData = await newsResponse.json();
        const trendsData = await trendsResponse.json();

        allNews = [...(newsData.articles || []), ...trendsData.trends.map(trend => ({
            title: trend,
            description: `Global trend in ${trendsData.category}: ${trend}`,
            source: { name: trendsData.source },
            publishedAt: trendsData.generated_at,
            url: '#',
            category: 'trend'
        }))];

        // Fallback to static news if no data
        if (allNews.length === 0 && window.staticNews) {
            allNews = window.staticNews;
        }

        window.allNews = allNews;
        renderNews(allNews);
    } catch (error) {
        console.error('Failed to load news:', error);
        // Fallback to static news on error
        if (window.staticNews) {
            allNews = window.staticNews;
            window.allNews = allNews;
            renderNews(allNews);
        } else {
            newsGrid.innerHTML = '<p class="news-error">Failed to load latest news. Please refresh.</p>';
        }
    } finally {
        loader.style.display = 'none';
    }
}

function renderNews(news) {
    const newsGrid = document.querySelector('.news-grid');
    if (!newsGrid) return;

    const filteredNews = currentTab === 'all' ? news :
        currentTab === 'news' ? news.filter(n => n.category !== 'trend') :
        news.filter(n => n.category === 'trend');

    newsGrid.innerHTML = filteredNews.slice(0, 4).map(article => `
        <article class="news-card reveal reveal-delay-${Math.floor(Math.random() * 4) + 1}">
            <div class="news-image ${article.category}">
                ${article.image ? `<img src="${article.image}" alt="${article.title}">` : ''}
                <span class="news-badge">${article.category === 'trend' ? 'Trend' : 'News'}</span>
            </div>
            <div class="news-content">
                <h3>${article.title}</h3>
                <div class="news-meta">
                    <span>${new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    <span>${article.readTime || '1 min read'}</span>
                </div>
                <a href="${article.url}" target="_blank">Read More &rarr;</a>
            </div>
        </article>
    `).join('');

    // Re-init reveal animations
    initScrollReveal();
}

function initNewsTabs() {
    const tabs = document.querySelectorAll('.news-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentTab = tab.dataset.category || tab.textContent.trim().toLowerCase();
            renderNews(allNews);
        });
    });
}

// Initialize all innovations on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    initAccountLinks();
    initDarkMode();
    initScrollReveal();
    initTypingEffect();
    initFAQ();
    initCookieConsent();
    initScrollProgressRing();
    initChatWidget();
    initPreloader();
    initDynamicYear();
    initNewsletter();
    initPasswordToggle();
    initLoginForm();
    initPeoplePage();

    // Load dynamic news & trends
    if (document.querySelector('.news-grid')) {
        initNewsTabs();
        fetchNews();

        // Auto-refresh every 5 minutes
        setInterval(fetchNews, 5 * 60 * 1000);
    }
});