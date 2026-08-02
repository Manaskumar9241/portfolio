document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       1. Ambient Background Particle Canvas
       ========================================================================== */
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = Math.min(width / 20, 60);

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.size = Math.random() * 2 + 1;
                this.color = Math.random() > 0.5 ? 'rgba(0, 242, 254, 0.4)' : 'rgba(127, 0, 255, 0.4)';
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);

            // Connect nearby particles
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 140) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 242, 254, ${0.12 - dist / 1400})`;
                        ctx.lineWidth = 0.6;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            requestAnimationFrame(animateCanvas);
        }

        animateCanvas();

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });
    }

    /* ==========================================================================
       2. Dynamic Typing Text Effect
       ========================================================================== */
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const roles = [
            'Full-Stack Software Engineer',
            'UI/UX & Frontend Architect',
            'Node.js & React Developer',
            'AI Solutions & SaaS Creator'
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function typeEffect() {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40;
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                typeSpeed = 2200; // Pause at full text
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = 400;
            }

            setTimeout(typeEffect, typeSpeed);
        }

        typeEffect();
    }

    /* ==========================================================================
       3. Navbar Scroll Effect & Mobile Navigation
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }

        // Active link highlighting based on scroll
        const sections = document.querySelectorAll('section');
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars-staggered');
                icon.classList.toggle('fa-xmark');
            }
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars-staggered');
                    icon.classList.remove('fa-xmark');
                }
            });
        });
    }

    /* ==========================================================================
       4. Animated Stat Counters
       ========================================================================== */
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;

    function checkStatsScroll() {
        const statsSection = document.querySelector('.stats-bar');
        if (!statsSection || animatedStats) return;

        const rect = statsSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight - 80) {
            animatedStats = true;
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target') || '0', 10);
                const duration = 1500; // ms
                const increment = Math.ceil(target / (duration / 20));
                let current = 0;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = stat.textContent.includes('%') ? `${current}%` : `${current}+`;
                }, 20);
            });
        }
    }

    window.addEventListener('scroll', checkStatsScroll);
    checkStatsScroll();

    /* ==========================================================================
       5. Project Category Filtering
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category')?.split(' ') || [];
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* ==========================================================================
       6. Project Detail Modal
       ========================================================================== */
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body');
    const openModalBtns = document.querySelectorAll('.open-modal');

    const projectData = {
        'project-1': {
            title: 'NexAI Analytics Suite',
            category: 'AI / SaaS Platform',
            image: 'assets/project_ai_dashboard.jpg',
            description: 'A cutting-edge data visualization platform designed for modern tech enterprises. Features real-time AI model output monitoring, interactive metric charts, role-based access control, and customizable dashboard widgets.',
            tags: ['React', 'Node.js', 'Chart.js', 'Express', 'Tailwind', 'REST API'],
            githubUrl: 'https://github.com/Manaskumar9241'
        },
        'project-2': {
            title: 'LuxeCraft Shopping Experience',
            category: 'Full Stack E-Commerce',
            image: 'assets/project_ecom_app.jpg',
            description: 'A modern, high-conversion e-commerce platform built with end-to-end full stack architecture. Includes product filtering, real-time inventory updates, Stripe payment gateway, and order tracking dashboard.',
            tags: ['JavaScript', 'Express', 'MongoDB', 'Stripe API', 'HTML5/CSS3'],
            githubUrl: 'https://github.com/Manaskumar9241'
        },
        'project-3': {
            title: 'Synapse Flow Workspace',
            category: 'SaaS Workflow & Collaboration',
            image: 'assets/project_saas_platform.jpg',
            description: 'An interactive productivity workspace for distributed remote teams. Provides drag-and-drop Kanban task boards, real-time collaborative document editing, activity feeds, and dark-mode UI aesthetics.',
            tags: ['Vanilla JS', 'WebSockets', 'CSS Grid', 'Glassmorphism', 'Node.js'],
            githubUrl: 'https://github.com/Manaskumar9241'
        }
    };

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            const data = projectData[projectId];
            if (data && modalBody && modal) {
                modalBody.innerHTML = `
                    <img src="${data.image}" alt="${data.title}" style="width:100%; border-radius:12px; margin-bottom:1.5rem; aspect-ratio:16/9; object-fit:cover;">
                    <span style="color:var(--accent-cyan); font-size:0.85rem; font-weight:600; text-transform:uppercase;">${data.category}</span>
                    <h2 style="font-size:1.8rem; margin:0.4rem 0 1rem 0;">${data.title}</h2>
                    <p style="color:var(--text-muted); font-size:1rem; margin-bottom:1.5rem; line-height:1.6;">${data.description}</p>
                    <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:2rem;">
                        ${data.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <div style="display:flex; gap:1rem;">
                        <a href="${data.githubUrl}" target="_blank" class="btn btn-primary btn-sm">
                            <i class="fa-brands fa-github"></i> View GitHub Repository
                        </a>
                    </div>
                `;
                modal.classList.add('active');
            }
        });
    });

    if (modalClose && modal) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    /* ==========================================================================
       7. Contact Form Handling
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
                    submitBtn.style.background = '#00ff88';
                    submitBtn.style.color = '#000';
                    contactForm.reset();

                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.style.background = '';
                        submitBtn.style.color = '';
                        submitBtn.disabled = false;
                    }, 4000);
                }, 1200);
            }
        });
    }
});
