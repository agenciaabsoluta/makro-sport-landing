// MAKRO SPORT - APPLE STYLE INTERACTIONS

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Makro Sport Apple Style loaded');

    // Smooth scroll animation
    observeElements();

    // Track interactions
    trackClicks();
});

/**
 * Observe elements entering viewport for animations
 */
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all team members and sections
    document.querySelectorAll('.team-member, .section').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

/**
 * Track user interactions
 */
function trackClicks() {
    // Track WhatsApp clicks
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', function() {
            const name = this.closest('.team-member')?.querySelector('h3')?.textContent || 'Unknown';
            console.log(`📱 WhatsApp clicked: ${name}`);
        });
    });

    // Track social clicks
    document.querySelectorAll('.social-icon').forEach(link => {
        link.addEventListener('click', function() {
            const platform = this.title || 'Social';
            console.log(`📱 ${platform} clicked`);
        });
    });

    // Track location clicks
    document.querySelector('a[href*="maps.google"]')?.addEventListener('click', function() {
        console.log('📍 Maps clicked');
    });
}

/**
 * Debug function (optional)
 */
window.debugMakro = function() {
    console.log('🔍 Makro Sport Debug Info');
    console.log('✅ Team members:', document.querySelectorAll('.team-member').length);
    console.log('✅ WhatsApp links:', document.querySelectorAll('a[href*="wa.me"]').length);
    console.log('✅ Social icons:', document.querySelectorAll('.social-icon').length);
};

console.log('💡 Type debugMakro() in console for debug info');
