// Main JavaScript file for portfolio functionality
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

function initializePortfolio() {
    showLoader();
    setupSmoothScrolling();
    setupNavigationHighlight();
    setupMobileMenu();
    setupCTAButton();
    setupAdvancedScrollAnimations();
    setupInteractiveEffects();
    
    // Initialize typing effect and hide loader after delay
    setTimeout(() => {
        hideLoader();
        initializeAdvancedTypingEffect();
        loadDynamicContent();
        initializeHeroAnimations();
    }, PORTFOLIO_CONFIG.UI_SETTINGS.loaderDuration);
}

// Enhanced loader with smooth transitions
function showLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.display = 'flex';
        loader.style.opacity = '1';
        loader.style.transform = 'scale(1)';
    }
}

function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.opacity = '0';
        loader.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            loader.style.display = 'none';
        }, 800);
    }
}

// Initialize hero section animations
function initializeHeroAnimations() {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.classList.add('animate-in');
        }, 500);
    }
}

// Advanced typing effect with realistic behavior
function initializeAdvancedTypingEffect() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;
    const texts = PORTFOLIO_CONFIG.TYPING_TEXTS;

    function typeText() {
        if (isPaused) {
            setTimeout(typeText, 100);
            return;
        }

        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        // Variable typing speed for more realistic effect
        let typeSpeed = isDeleting ? 50 : Math.random() * 100 + 50;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500; // Pause before next text
        }

        setTimeout(typeText, typeSpeed);
    }

    // Add typing sound effect simulation
    typingElement.addEventListener('DOMSubtreeModified', function() {
        // Visual feedback for typing
        const cursor = document.querySelector('.typing-cursor');
        if (cursor) {
            cursor.style.animation = 'none';
            cursor.offsetHeight; // Trigger reflow
            cursor.style.animation = 'typingBlink 1s infinite, typingGlow 2s ease-in-out infinite';
        }
    });

    typeText();
}

// Enhanced smooth scrolling with easing
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - PORTFOLIO_CONFIG.UI_SETTINGS.scrollOffset;
                
                // Add smooth scrolling with custom easing
                smoothScrollTo(offsetTop, 1000);
                
                // Add visual feedback
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            }
        });
    });
}

// Custom smooth scroll function with easing
function smoothScrollTo(targetPosition, duration) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function easeInOutCubic(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t * t + b;
        t -= 2;
        return c / 2 * (t * t * t + 2) + b;
    }

    requestAnimationFrame(animation);
}

// Enhanced navigation highlighting with smooth transitions
function setupNavigationHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    // Create intersection observer for better performance
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-20% 0px -20% 0px'
    };
    
    const navObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                        
                        // Add pulse effect to active nav item
                        link.style.animation = 'none';
                        link.offsetHeight; // Trigger reflow
                        link.style.animation = 'navPulse 0.6s ease-out';
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        navObserver.observe(section);
    });
}

// Advanced scroll animations with intersection observer
function setupAdvancedScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -10% 0px'
    };
    
    const animationObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Trigger specific animations based on section
                const sectionClass = entry.target.className;
                
                if (sectionClass.includes('projects')) {
                    animateProjectCardsSequentially();
                } else if (sectionClass.includes('skills')) {
                    animateSkillsWithDelay();
                } else if (sectionClass.includes('experience')) {
                    animateTimelineItems();
                } else if (sectionClass.includes('contact')) {
                    animateContactItems();
                }
            }
        });
    }, observerOptions);
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        animationObserver.observe(section);
    });
}

// Sequential project card animations
function animateProjectCardsSequentially() {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) scale(0.9)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        }, index * 200);
    });
}

// Skills animation with progress bars
function animateSkillsWithDelay() {
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach((category, categoryIndex) => {
        setTimeout(() => {
            category.style.opacity = '1';
            category.style.transform = 'translateY(0)';
            
            // Animate skill items within category
            const skillItems = category.querySelectorAll('.skill-item');
            skillItems.forEach((item, itemIndex) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                    
                    // Animate progress bar
                    const progressBar = item.querySelector('.skill-progress');
                    if (progressBar) {
                        setTimeout(() => {
                            progressBar.style.width = progressBar.getAttribute('data-width') || progressBar.style.width;
                        }, 300);
                    }
                }, itemIndex * 100);
            });
        }, categoryIndex * 300);
    });
}

// Timeline animation
function animateTimelineItems() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
            
            // Add bounce effect
            setTimeout(() => {
                item.style.transform = 'translateY(-5px)';
                setTimeout(() => {
                    item.style.transform = 'translateY(0)';
                }, 200);
            }, 400);
        }, index * 300);
    });
}

// Contact items animation
function animateContactItems() {
    const contactItems = document.querySelectorAll('.contact-item');
    const socialLinks = document.querySelectorAll('.social-link');
    
    contactItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0) scale(1)';
        }, index * 200);
    });
    
    // Animate social links with stagger
    setTimeout(() => {
        socialLinks.forEach((link, index) => {
            setTimeout(() => {
                link.style.opacity = '1';
                link.style.transform = 'scale(1)';
            }, index * 100);
        });
    }, 600);
}

// Interactive effects and micro-animations
function setupInteractiveEffects() {
    // Add hover sound effect simulation
    const interactiveElements = document.querySelectorAll('.project-card, .skill-item, .contact-item, .social-link, .resume-btn, .cta-button');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
    // Add click ripple effect
    const clickableElements = document.querySelectorAll('button, .project-link, .social-link, .resume-btn');
    
    clickableElements.forEach(element => {
        element.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Create ripple effect on click
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(139, 92, 246, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Load all dynamic content with enhanced animations
function loadDynamicContent() {
    generateProjectCards();
    generateExperienceTimeline();
    generateSkillsSection();
    generateContactInfo();
    generateSocialLinks();
    console.log('All dynamic content loaded with enhanced animations!');
}

// Enhanced project card generation
function generateProjectCards() {
    const projectGrid = document.querySelector('.project-grid');
    if (!projectGrid) return;

    projectGrid.innerHTML = '';

    PORTFOLIO_CONFIG.PROJECTS.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.style.opacity = '0';
        projectCard.style.transform = 'translateY(50px) scale(0.9)';

        const techTags = project.technologies.map(tech => 
            `<span class="tech-tag">${tech}</span>`
        ).join('');

        const projectLinks = Object.entries(project.links).map(([key, url]) => {
            if (url === '#') return '';
            const icons = {
                live: 'fas fa-external-link-alt',
                github: 'fab fa-github',
                demo: 'fas fa-play'
            };
            return `<a href="${url}" class="project-link" target="_blank">
                        <i class="${icons[key] || 'fas fa-link'}"></i>
                        ${key.charAt(0).toUpperCase() + key.slice(1)}
                    </a>`;
        }).filter(link => link !== '').join('');

        projectCard.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${techTags}
                </div>
                <div class="project-links">
                    ${projectLinks || `<a href="#" class="project-link"><i class="fas fa-external-link-alt"></i>View Project</a>`}
                </div>
            </div>
        `;

        projectGrid.appendChild(projectCard);
    });
}

// Enhanced experience timeline generation
function generateExperienceTimeline() {
    const timeline = document.querySelector('.timeline');
    if (!timeline) return;

    timeline.innerHTML = '';

    PORTFOLIO_CONFIG.EXPERIENCE.forEach((experience, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.style.opacity = '0';
        timelineItem.style.transform = 'translateY(50px)';

        const period = experience.period.current 
            ? `${experience.period.start} - Present`
            : `${experience.period.start} - ${experience.period.end}`;

        const highlights = experience.highlights 
            ? `<ul class="experience-highlights">
                ${experience.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
               </ul>`
            : '';

        timelineItem.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-header">
                    <i class="${experience.icon}" style="color: ${THEME_COLORS.primary}; margin-right: 10px;"></i>
                    <h3>${experience.title}</h3>
                </div>
                <h4>${experience.organization} • ${period}</h4>
                <p class="timeline-location">${experience.location}</p>
                <p>${experience.description}</p>
                ${highlights}
            </div>
        `;

        timeline.appendChild(timelineItem);
    });
}

// Enhanced skills section generation
function generateSkillsSection() {
    const skillsGrid = document.querySelector('.skills-grid');
    if (!skillsGrid) return;

    skillsGrid.innerHTML = '';

    PORTFOLIO_CONFIG.SKILLS.forEach((skillCategory, categoryIndex) => {
        const skillCategoryDiv = document.createElement('div');
        skillCategoryDiv.className = 'skill-category';
        skillCategoryDiv.style.opacity = '0';
        skillCategoryDiv.style.transform = 'translateY(50px)';

        const skillItems = skillCategory.items.map((skill, skillIndex) => `
            <div class="skill-item" style="opacity: 0; transform: translateY(20px);">
                <i class="${skill.icon}" style="color: ${skill.color}"></i>
                <span>${skill.name}</span>
                <div class="skill-level">
                    <div class="skill-progress" style="width: 0%; background: ${skill.color}" data-width="${skill.level}%"></div>
                </div>
            </div>
        `).join('');

        skillCategoryDiv.innerHTML = `
            <h3>${skillCategory.category}</h3>
            <div class="skill-items">
                ${skillItems}
            </div>
        `;

        skillsGrid.appendChild(skillCategoryDiv);
    });
}

// Enhanced contact info generation
function generateContactInfo() {
    const contactInfo = document.querySelector('.contact-info');
    if (!contactInfo) return;

    contactInfo.innerHTML = '';

    PORTFOLIO_CONFIG.CONTACT_INFO.forEach((contact, index) => {
        const contactItem = document.createElement('div');
        contactItem.className = 'contact-item';
        contactItem.style.opacity = '0';
        contactItem.style.transform = 'translateY(30px) scale(0.9)';

        contactItem.innerHTML = `
            <i class="${contact.icon}" style="color: ${contact.color}"></i>
            <div class="contact-details">
                <h3>${contact.label}</h3>
                <a href="${contact.link}">${contact.value}</a>
            </div>
        `;

        contactInfo.appendChild(contactItem);
    });
}

// Enhanced social links generation
function generateSocialLinks() {
    const socialLinks = document.querySelector('.social-links');
    if (!socialLinks) return;

    socialLinks.innerHTML = '';

    PORTFOLIO_CONFIG.SOCIAL_LINKS.forEach((social, index) => {
        const socialLink = document.createElement('a');
        socialLink.href = social.url;
        socialLink.target = '_blank';
        socialLink.className = 'social-link';
        socialLink.title = social.name;
        socialLink.style.opacity = '0';
        socialLink.style.transform = 'scale(0.5)';

        socialLink.innerHTML = `<i class="${social.icon}"></i>`;

        socialLinks.appendChild(socialLink);
    });
}

// Mobile menu functionality
function setupMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    
    window.addEventListener('resize', function() {
        if (window.innerWidth <= BREAKPOINTS.tablet) {
            console.log('Mobile view active');
        }
    });
}

// CTA Button functionality
function setupCTAButton() {
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            const projectsSection = document.querySelector('#projects');
            if (projectsSection) {
                const offsetTop = projectsSection.offsetTop - PORTFOLIO_CONFIG.UI_SETTINGS.scrollOffset;
                smoothScrollTo(offsetTop, 1000);
            }
        });
    }
}

// Enhanced scroll effects for header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    const scrolled = window.scrollY;
    
    if (scrolled > 100) {
        header.style.background = 'rgba(26, 15, 63, 0.95)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.transform = 'translateY(0)';
    } else {
        header.style.background = 'rgba(26, 15, 63, 0.9)';
        header.style.backdropFilter = 'blur(20px)';
    }
});

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    @keyframes navPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Initialize when page is fully loaded
window.addEventListener('load', function() {
    console.log('Portfolio fully loaded with enhanced animations!');
    
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});
