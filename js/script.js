// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active link highlighting on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Dark Mode Toggle (Innovative)
const toggleSwitch = document.querySelector('#darkmode-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    toggleSwitch.checked = true;
}

toggleSwitch?.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
    }
});

// Typed.js effect (manual implementation for simplicity)
const typedTextElement = document.querySelector('.typed-text');
const roles = ['Developer', 'Designer', 'Problem Solver', 'AI Enthusiast'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typedTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedTextElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1500);
        return;
    }
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }
    setTimeout(typeEffect, isDeleting ? 50 : 150);
}
typeEffect();

// AI-generated Tips (Simulated - but you can replace with real OpenAI API)
const tips = [
    "Use the Pomodoro technique: 25 min work, 5 min break",
    "Write meaningful commit messages: start with a verb",
    "Automate repetitive tasks with bash scripts",
    "Learn to debug with breakpoints, not console.log",
    "Review your code as if it was written by a stranger"
];

function updateTip() {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    document.getElementById('aiTipContent').textContent = randomTip;
}
document.getElementById('refreshTip')?.addEventListener('click', updateTip);
updateTip(); // initial tip

// Contact Form Validation & Submission
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const feedbackDiv = document.getElementById('formFeedback');
    
    if (!name || !email || !message) {
        feedbackDiv.innerHTML = '<span style="color: red;">All fields are required</span>';
        return;
    }
    if (!email.includes('@') || !email.includes('.')) {
        feedbackDiv.innerHTML = '<span style="color: red;">Enter a valid email</span>';
        return;
    }
    
    // Simulate send (replace with actual fetch to a form service like Formspree)
    feedbackDiv.innerHTML = '<span style="color: green;">Message sent! (Demo mode)</span>';
    contactForm.reset();
    setTimeout(() => feedbackDiv.innerHTML = '', 3000);
});

// Smooth reveal for skill progress bars on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width = entry.target.getAttribute('data-width') || entry.target.style.width;
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.progress').forEach(bar => {
    bar.setAttribute('data-width', bar.style.width);
    bar.style.width = '0%';
    observer.observe(bar);
    setTimeout(() => bar.style.width = bar.getAttribute('data-width'), 300);
});