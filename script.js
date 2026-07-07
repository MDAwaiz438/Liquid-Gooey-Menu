document.addEventListener('DOMContentLoaded', () => {
    // --- Loader Logic ---
    const loader = document.getElementById('loader');
    const glassContainer = document.querySelector('.glass-container');

    // Keep loader on screen for 2.5 seconds for dramatic effect
    setTimeout(() => {
        // Fade out loader
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        
        // Show login form with a slight delay and slide-up animation
        setTimeout(() => {
            glassContainer.classList.add('show');
        }, 400); // Wait for loader to mostly fade out before showing the form
    }, 2500);


    // --- Form Submission Logic ---
    const form = document.getElementById('loginForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = form.querySelector('.btn');
        const originalText = btn.textContent;
        
        btn.textContent = 'Authenticating...';
        btn.style.opacity = '0.8';
        
        // Simulate login process
        setTimeout(() => {
            btn.textContent = 'Success!';
            btn.style.background = 'linear-gradient(135deg, #10b981, #34d399)';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = 'linear-gradient(135deg, #8b5cf6, #ec4899)';
                btn.style.opacity = '1';
                form.reset();
            }, 2000);
        }, 1500);
    });
});
