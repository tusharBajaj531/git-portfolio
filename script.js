// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile hamburger menu
document.querySelector('.hamburger').addEventListener('click', function() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks && !hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
    }
});

// Active navigation link on scroll
document.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop - 100) {
            current = sectionId;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Navbar background on scroll
document.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Terminal cursor blink effect
const cursor = document.querySelector('.cursor-blink');
if (cursor) {
    cursor.style.animation = 'cursor-blink 1s step-end infinite';
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .about-card, .skill-category, .timeline-item, .project-card, .certification-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add animation class styles dynamically
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }

    .nav-links.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(15, 23, 42, 0.98);
        backdrop-filter: blur(20px);
        padding: 2rem;
        gap: 1.5rem;
    }

    .hamburger {
        display: none;
    }

    @media (max-width: 768px) {
        .hamburger {
            display: block;
            cursor: pointer;
        }
        .hamburger .bar {
            display: block;
            width: 25px;
            height: 3px;
            margin: 5px auto;
            transition: all 0.3s ease;
        }
    }
`;
document.head.appendChild(style);

// Animate terminal typing effect
const terminalLines = document.querySelectorAll('.terminal-body p:not(.cursor-blink)');
if (terminalLines.length > 0) {
    let lineIndex = 0;
    let charIndex = 0;
    const currentLine = terminalLines[0];
    let isTyping = false;

    function typeLine() {
        if (lineIndex >= terminalLines.length) return;

        if (!isTyping) {
            isTyping = true;
            currentLine.style.display = 'block';
            currentLine.style.opacity = '0';
            currentLine.style.transition = 'opacity 0.3s ease';
            currentLine.style.opacity = '1';
        }

        if (charIndex < currentLine.textContent.length) {
            currentLine.textContent = currentLine.textContent.substring(0, charIndex + 1);
            charIndex++;
            setTimeout(typeLine, 30);
        } else {
            lineIndex++;
            charIndex = 0;
            if (lineIndex < terminalLines.length) {
                setTimeout(typeLine, 500);
            }
        }
    }

    // Start typing after page load
    setTimeout(typeLine, 1000);
}

console.log('Portfolio loaded successfully! 🚀');
