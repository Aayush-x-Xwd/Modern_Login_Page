document.addEventListener('DOMContentLoaded', function() {
    // Create animated particles
    const particleBg = document.getElementById('particleBg');
    for (let i = 0; i < 100; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 3 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const opacity = Math.random() * 0.5 + 0.1;
        const duration = Math.random() * 30 + 20;
        const delay = Math.random() * 10;
        const moveX = (Math.random() - 0.5) * 200;
        const moveY = (Math.random() - 0.5) * 200;
        
        // Apply styles
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.opacity = opacity;
        particle.style.animation = `particleMove ${duration}s linear ${delay}s infinite alternate`;
        particle.style.setProperty('--move-x', `${moveX}px`);
        particle.style.setProperty('--move-y', `${moveY}px`);
        
        particleBg.appendChild(particle);
    }

    // Form switching with 3D flip
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
    
    showSignup.addEventListener('click', function(e) {
        e.preventDefault();
        loginForm.style.animation = 'flipOut 0.6s forwards';
        setTimeout(() => {
            loginForm.classList.remove('active');
            signupForm.style.animation = 'flipIn 0.6s forwards';
            signupForm.classList.add('active');
        }, 300);
    });
    
    showLogin.addEventListener('click', function(e) {
        e.preventDefault();
        signupForm.style.animation = 'flipOut 0.6s forwards';
        setTimeout(() => {
            signupForm.classList.remove('active');
            loginForm.style.animation = 'flipIn 0.6s forwards';
            loginForm.classList.add('active');
        }, 300);
    });

    // Add flip animations to style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes flipIn {
            0% { transform: rotateY(90deg); opacity: 0; }
            100% { transform: rotateY(0); opacity: 1; }
        }
        
        @keyframes flipOut {
            0% { transform: rotateY(0); opacity: 1; }
            100% { transform: rotateY(90deg); opacity: 0; }
        }
        
        .particle {
            position: absolute;
            background: white;
            border-radius: 50%;
            pointer-events: none;
        }
        
        .btn-wave {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, #00dbde, #fc00ff);
            z-index: 1;
            transition: all 0.4s;
        }
    `;
    document.head.appendChild(style);

    // Button wave effect
    const buttons = document.querySelectorAll('.btn-login, .btn-signup, .social-btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            ripple.style.left = (e.clientX - e.target.getBoundingClientRect().left) + 'px';
            ripple.style.top = (e.clientY - e.target.getBoundingClientRect().top) + 'px';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Form specific animations
            if (this.classList.contains('btn-login')) {
                loginForm.querySelector('.form-animation').style.animation = 'none';
                setTimeout(() => {
                    loginForm.querySelector('.form-animation').style.animation = 'fadeIn 0.6s';
                }, 10);
            } else if (this.classList.contains('btn-signup')) {
                signupForm.querySelector('.form-animation').style.animation = 'none';
                setTimeout(() => {
                    signupForm.querySelector('.form-animation').style.animation = 'fadeIn 0.6s';
                }, 10);
            }
        });
    });
    
    // Input validation
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.parentElement.classList.add('error');
            } else {
                this.parentElement.classList.remove('error');
            }
        });
    });
});