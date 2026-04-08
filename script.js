let currentLang = 'zh'; // Default to Chinese

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    updateLanguage();
}

function updateLanguage() {
    const elements = document.querySelectorAll('[data-en]');
    
    // Rainbow Flash Effect on switch
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0'; overlay.style.left = '0';
    overlay.style.width = '100%'; overlay.style.height = '100%';
    overlay.style.background = 'linear-gradient(45deg, #FF006E, #2EC4B6, #FFBF00)';
    overlay.style.opacity = '0.3';
    overlay.style.zIndex = '99999';
    overlay.style.pointerEvents = 'none';
    overlay.style.transition = 'opacity 0.5s ease-out';
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        elements.forEach(el => {
            el.innerHTML = el.getAttribute(`data-${currentLang}`);
        });
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 500);
    }, 100);
}

function scrollToRegister() {
    const registerSection = document.getElementById('register-section');
    if (registerSection) {
        registerSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Custom Cursor Logic
const dot = document.getElementById('cursor-dot');
const outline = document.getElementById('cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    dot.style.transform = `translate(${posX}px, ${posY}px)`;
    outline.style.transform = `translate(${posX - 20}px, ${posY - 20}px)`;
});

// Scroll Effects
window.addEventListener('scroll', () => {
    // Progress Bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("progress-churro").style.width = scrolled + "%";

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    const slayBtn = document.getElementById('slay-to-top');

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 500) {
        slayBtn.classList.add('visible');
    } else {
        slayBtn.classList.remove('visible');
    }
});

// Enhanced Confetti with Sassy Memes
function createConfetti() {
    const memes = ['imege/1.jpg', 'imege/2.jpg', 'imege/3.jpg', 'imege/4.jpg'];
    const emojis = ['✨', '💖', '👑', '💅', '🍩'];

    for (let i = 0; i < 40; i++) {
        const item = document.createElement('div');
        const isMeme = Math.random() > 0.8;
        
        if (isMeme) {
            item.style.width = '50px';
            item.style.height = '50px';
            item.style.backgroundImage = `url('${memes[Math.floor(Math.random() * memes.length)]}')`;
            item.style.backgroundSize = 'cover';
            item.style.borderRadius = '50%';
            item.style.border = '2px solid white';
        } else {
            item.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            item.style.fontSize = Math.random() * 20 + 20 + 'px';
        }

        item.style.position = 'fixed';
        item.style.left = Math.random() * 100 + 'vw';
        item.style.top = '-50px';
        item.style.zIndex = '10000';
        item.style.pointerEvents = 'none';
        item.style.transition = `transform ${Math.random() * 2 + 1}s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 2s`;
        
        document.body.appendChild(item);
        
        setTimeout(() => {
            item.style.transform = `translateY(110vh) rotate(${Math.random() * 720}deg)`;
            item.style.opacity = '0';
        }, 10);
        
        setTimeout(() => { item.remove(); }, 3000);
    }
}

// Fireworks Effect
function createFireworks(x, y) {
    const colors = ['#FF006E', '#FFBF00', '#2EC4B6', '#FFFFFF'];
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.style.position = 'fixed';
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        p.style.width = '8px';
        p.style.height = '8px';
        p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        p.style.borderRadius = '50%';
        p.style.zIndex = '100000';
        p.style.pointerEvents = 'none';
        p.style.boxShadow = `0 0 10px ${p.style.backgroundColor}`;
        
        document.body.appendChild(p);
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 10 + 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let op = 1;
        let px = x;
        let py = y;
        
        const animateP = () => {
            px += vx;
            py += vy;
            op -= 0.02;
            p.style.transform = `translate(${px - x}px, ${py - y}px)`;
            p.style.opacity = op;
            
            if (op > 0) {
                requestAnimationFrame(animateP);
            } else {
                p.remove();
            }
        };
        requestAnimationFrame(animateP);
    }
}

// Text Pop Animation
function spawnTextPop(x, y) {
    const texts = ['SLAY!', 'YASSS!', 'GLOW!', 'PURE DIVA', 'CHURRO!'];
    const pop = document.createElement('div');
    pop.className = 'text-pop';
    pop.innerText = texts[Math.floor(Math.random() * texts.length)];
    pop.style.left = x + 'px';
    pop.style.top = y + 'px';
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 1000);
}

// Reveal Observer
document.addEventListener('DOMContentLoaded', () => {
    updateLanguage(); // Initial language apply

    // Preloader finish
    setTimeout(() => {
        document.body.classList.add('loaded');
        document.body.classList.remove('loading');
    }, 1500);

    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                entry.target.classList.remove('active');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.reveal-text, .reveal-sass, .about-card, .timeline-item, .content, .faq-item, .testimonial-card');
    animatedElements.forEach(el => observer.observe(el));

    // --- Bubble Physics System ---
    const stickers = document.querySelectorAll('.sticker');
    const bubbles = [];
    const gravity = 0.05;
    const friction = 0.99;

    stickers.forEach((el, i) => {
        const b = {
            el: el,
            radius: 80,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            bounces: 0,
            state: 'drift', // 'drift', 'billiard', 'exit'
            mass: 1
        };
        
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            if (b.state === 'drift' || b.state === 'billiard') {
                b.state = 'billiard';
                b.vx = (Math.random() - 0.5) * 40; // High speed on kick
                b.vy = (Math.random() - 0.5) * 40;
                spawnTextPop(e.clientX, e.clientY);
                createConfetti();
            }
        });
        
        bubbles.push(b);
    });

    function updateBubbles() {
        bubbles.forEach((b, i) => {
            // Apply velocities
            b.x += b.vx;
            b.y += b.vy;

            // Wall Collisions
            if (b.x - b.radius < 0) {
                b.x = b.radius; b.vx *= -0.8; handleBounce(b);
            } else if (b.x + b.radius > window.innerWidth) {
                b.x = window.innerWidth - b.radius; b.vx *= -0.8; handleBounce(b);
            }
            if (b.y - b.radius < 0) {
                b.y = b.radius; b.vy *= -0.8; handleBounce(b);
            } else if (b.y + b.radius > window.innerHeight) {
                b.y = window.innerHeight - b.radius; b.vy *= -0.8; handleBounce(b);
            }

            // Bubble-Bubble Collisions
            for (let j = i + 1; j < bubbles.length; j++) {
                const b2 = bubbles[j];
                const dx = b2.x - b.x;
                const dy = b2.y - b.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const minDistance = b.radius + b2.radius;

                if (distance < minDistance) {
                    // Resolve overlap
                    const overlap = minDistance - distance;
                    const nx = dx / distance;
                    const ny = dy / distance;
                    b.x -= nx * overlap / 2;
                    b.y -= ny * overlap / 2;
                    b2.x += nx * overlap / 2;
                    b2.y += ny * overlap / 2;

                    // Elastic collision
                    const v1n = b.vx * nx + b.vy * ny;
                    const v2n = b2.vx * nx + b2.vy * ny;
                    const impulse = (v1n - v2n);
                    b.vx -= impulse * nx;
                    b.vy -= impulse * ny;
                    b2.vx += impulse * nx;
                    b2.vy += impulse * ny;
                }
            }

            // Drifting dynamics
            if (b.state === 'drift') {
                b.vx *= 0.995;
                b.vy *= 0.995;
                if (Math.abs(b.vx) < 0.2) b.vx = (Math.random() - 0.5) * 2;
                if (Math.abs(b.vy) < 0.2) b.vy = (Math.random() - 0.5) * 2;
            }

            // Exit logic
            if (b.state === 'exit') {
                b.el.style.opacity = parseFloat(b.el.style.opacity || 1) - 0.05;
                if (b.el.style.opacity <= 0) resetBubble(b);
            }

            // Apply to DOM
            b.el.style.left = `${b.x - b.radius}px`;
            b.el.style.top = `${b.y - b.radius}px`;
        });
        requestAnimationFrame(updateBubbles);
    }

    function handleBounce(b) {
        if (b.state === 'billiard') {
            b.bounces++;
            if (b.bounces >= 3) {
                b.state = 'exit';
                // Accelerate out
                b.vx *= 2.5;
                b.vy *= 2.5;
            }
        }
    }

    function resetBubble(b) {
        b.state = 'drift';
        b.bounces = 0;
        b.el.style.opacity = 1;
        b.x = Math.random() * window.innerWidth;
        b.y = Math.random() * window.innerHeight;
        b.vx = (Math.random() - 0.5) * 2;
        b.vy = (Math.random() - 0.5) * 2;
    }

    updateBubbles();

    // FAQ Toggle
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });

    // Lipstick Podium Toggle
    const podiumTiers = document.querySelectorAll('.podium-tier');
    podiumTiers.forEach(tier => {
        tier.addEventListener('click', (e) => {
            if (!tier.classList.contains('active')) {
                tier.classList.add('active');
                createFireworks(e.clientX, e.clientY);
                spawnTextPop(e.clientX, e.clientY);
            }
        });
    });

    // Primary CTA hook
    const ctaBtns = document.querySelectorAll('.primary-cta');
    ctaBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            createConfetti();
            spawnTextPop(e.clientX, e.clientY);
        });
    });

    // Slay to Top Action
    const slayBtn = document.getElementById('slay-to-top');
    slayBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
