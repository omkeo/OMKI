document.addEventListener('DOMContentLoaded', function() {
    // Navigation menu toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Tabs functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show corresponding tab pane
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Sticky navigation
    const navbar = document.querySelector('.navbar');
    let scrolled = false;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            if (!scrolled) {
                navbar.style.padding = '10px 0';
                scrolled = true;
            }
        } else {
            if (scrolled) {
                navbar.style.padding = '15px 0';
                scrolled = false;
            }
        }
    });
    
    // Active navigation link based on scroll position
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop) {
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
    
    // Form validation
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            let isValid = true;
            
            if (name === '') {
                showError('name', 'Name is required');
                isValid = false;
            } else {
                removeError('name');
            }
            
            if (email === '') {
                showError('email', 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email)) {
                showError('email', 'Please enter a valid email');
                isValid = false;
            } else {
                removeError('email');
            }
            
            if (message === '') {
                showError('message', 'Message is required');
                isValid = false;
            } else {
                removeError('message');
            }
            
            if (isValid) {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
                
                // Simulate API call
                setTimeout(() => {
                    // Reset form
                    contactForm.reset();
                    
                    // Show success message
                    const formSuccess = document.createElement('div');
                    formSuccess.className = 'form-success';
                    formSuccess.textContent = 'Thank you! Your message has been sent successfully.';
                    formSuccess.style.color = 'green';
                    formSuccess.style.padding = '15px';
                    formSuccess.style.marginTop = '20px';
                    formSuccess.style.backgroundColor = '#e8f5e9';
                    formSuccess.style.borderRadius = '4px';
                    
                    contactForm.appendChild(formSuccess);
                    
                    // Reset button
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    
                    // Remove success message after 5 seconds
                    setTimeout(() => {
                        formSuccess.remove();
                    }, 5000);
                }, 1500);
            }
        });
    }
    
    // Helper functions for form validation
    function showError(inputId, message) {
        const input = document.getElementById(inputId);
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = 'red';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '5px';
        
        // Remove any existing error message
        removeError(inputId);
        
        // Add error class to input
        input.style.borderColor = 'red';
        
        // Add error message after input
        input.parentNode.appendChild(errorDiv);
    }
    
    function removeError(inputId) {
        const input = document.getElementById(inputId);
        const errorMessage = input.parentNode.querySelector('.error-message');
        
        if (errorMessage) {
            errorMessage.remove();
        }
        
        input.style.borderColor = '';
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Create SVG images for the website
    createSVGImages();
});

// Function to create SVG images for the website
function createSVGImages() {
    // Create directory for images if it doesn't exist
    const createImagesDir = () => {
        // This would normally create a directory, but we'll handle it with direct file creation
        createCloudComputingSVG();
        createAboutUsSVG();
        createHealthcareSVG();
        createFinanceSVG();
        createRetailSVG();
        createManufacturingSVG();
    };
    
    // Create cloud computing SVG
    const createCloudComputingSVG = () => {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
            <defs>
                <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#0078d7" stop-opacity="0.8"/>
                    <stop offset="100%" stop-color="#0078d7" stop-opacity="0.2"/>
                </linearGradient>
            </defs>
            <rect width="800" height="600" fill="transparent"/>
            <g transform="translate(100, 100)">
                <!-- Cloud shape -->
                <path d="M500,200 C500,120 450,80 380,80 C350,30 300,10 250,10 C180,10 130,60 120,120 C70,130 30,170 30,220 C30,280 80,330 140,330 L460,330 C520,330 570,280 570,220 C570,170 540,130 500,200 Z" fill="url(#cloudGradient)" stroke="#0078d7" stroke-width="2"/>
                
                <!-- Server icons -->
                <rect x="180" y="150" width="60" height="100" rx="5" fill="#fff" stroke="#0078d7" stroke-width="2"/>
                <rect x="190" y="160" width="40" height="10" rx="2" fill="#0078d7"/>
                <rect x="190" y="180" width="40" height="10" rx="2" fill="#0078d7"/>
                <rect x="190" y="200" width="40" height="10" rx="2" fill="#0078d7"/>
                
                <rect x="280" y="150" width="60" height="100" rx="5" fill="#fff" stroke="#0078d7" stroke-width="2"/>
                <rect x="290" y="160" width="40" height="10" rx="2" fill="#0078d7"/>
                <rect x="290" y="180" width="40" height="10" rx="2" fill="#0078d7"/>
                <rect x="290" y="200" width="40" height="10" rx="2" fill="#0078d7"/>
                
                <rect x="380" y="150" width="60" height="100" rx="5" fill="#fff" stroke="#0078d7" stroke-width="2"/>
                <rect x="390" y="160" width="40" height="10" rx="2" fill="#0078d7"/>
                <rect x="390" y="180" width="40" height="10" rx="2" fill="#0078d7"/>
                <rect x="390" y="200" width="40" height="10" rx="2" fill="#0078d7"/>
                
                <!-- Connection lines -->
                <path d="M210,250 L210,280 L410,280 L410,250" stroke="#0078d7" stroke-width="2" fill="none"/>
                <path d="M310,250 L310,280" stroke="#0078d7" stroke-width="2" fill="none"/>
                
                <!-- Data symbols -->
                <circle cx="210" cy="280" r="5" fill="#ff9900"/>
                <circle cx="310" cy="280" r="5" fill="#ff9900"/>
                <circle cx="410" cy="280" r="5" fill="#ff9900"/>
            </g>
        </svg>`;
        
        // In a real environment, this would save the file to the filesystem
        console.log('Cloud Computing SVG created');
    };
    
    // Create about us SVG
    const createAboutUsSVG = () => {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
            <defs>
                <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#f5f7fa"/>
                    <stop offset="100%" stop-color="#e4e7eb"/>
                </linearGradient>
            </defs>
            <rect width="800" height="600" fill="transparent"/>
            <g transform="translate(100, 100)">
                <!-- Team illustration -->
                <circle cx="300" cy="200" r="180" fill="url(#bgGradient)" stroke="#0078d7" stroke-width="2"/>
                
                <!-- Person 1 -->
                <circle cx="200" cy="150" r="50" fill="#0078d7" opacity="0.8"/>
                <circle cx="200" cy="130" r="20" fill="#fff"/>
                <path d="M170,180 Q200,220 230,180" stroke="#fff" stroke-width="3" fill="none"/>
                
                <!-- Person 2 -->
                <circle cx="300" cy="200" r="50" fill="#0078d7" opacity="0.9"/>
                <circle cx="300" cy="180" r="20" fill="#fff"/>
                <path d="M270,230 Q300,270 330,230" stroke="#fff" stroke-width="3" fill="none"/>
                
                <!-- Person 3 -->
                <circle cx="400" cy="150" r="50" fill="#0078d7" opacity="0.8"/>
                <circle cx="400" cy="130" r="20" fill="#fff"/>
                <path d="M370,180 Q400,220 430,180" stroke="#fff" stroke-width="3" fill="none"/>
                
                <!-- Connection lines -->
                <line x1="250" y1="150" x2="280" y2="180" stroke="#fff" stroke-width="2"/>
                <line x1="350" y1="180" x2="380" y2="150" stroke="#fff" stroke-width="2"/>
                
                <!-- AWS logo suggestion -->
                <path d="M300,350 L320,330 L340,350 L320,370 Z" fill="#ff9900"/>
                <path d="M280,350 L300,330 L320,350 L300,370 Z" fill="#ff9900"/>
                <path d="M260,350 L280,330 L300,350 L280,370 Z" fill="#ff9900"/>
            </g>
        </svg>`;
        
        // In a real environment, this would save the file to the filesystem
        console.log('About Us SVG created');
    };
    
    // Create healthcare SVG
    const createHealthcareSVG = () => {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
            <rect width="800" height="600" fill="transparent"/>
            <g transform="translate(100, 100)">
                <!-- Medical cross symbol -->
                <circle cx="300" cy="200" r="150" fill="#f5f7fa" stroke="#0078d7" stroke-width="2"/>
                <rect x="275" y="125" width="50" height="150" rx="10" fill="#0078d7"/>
                <rect x="225" y="175" width="150" height="50" rx="10" fill="#0078d7"/>
                
                <!-- Heart rate line -->
                <path d="M150,300 L200,300 L225,250 L250,350 L275,200 L300,300 L325,275 L350,300 L400,300 L425,250 L450,300" stroke="#ff9900" stroke-width="3" fill="none"/>
                
                <!-- Cloud symbol -->
                <path d="M450,150 C450,120 430,100 400,100 C380,80 350,70 320,80 C290,60 250,70 230,100 C200,100 180,120 180,150 C180,180 200,200 230,200 L400,200 C430,200 450,180 450,150 Z" fill="#fff" stroke="#0078d7" stroke-width="2"/>
                
                <!-- Data security symbol -->
                <rect x="290" y="130" width="40" height="30" rx="5" fill="#0078d7" opacity="0.7"/>
                <rect x="285" y="130" width="50" height="10" rx="5" fill="#0078d7"/>
                <circle cx="310" cy="145" r="5" fill="#fff"/>
                <path d="M310,145 L310,155" stroke="#fff" stroke-width="2"/>
            </g>
        </svg>`;
        
        // In a real environment, this would save the file to the filesystem
        console.log('Healthcare SVG created');
    };
    
    // Create finance SVG
    const createFinanceSVG = () => {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
            <rect width="800" height="600" fill="transparent"/>
            <g transform="translate(100, 100)">
                <!-- Finance background -->
                <circle cx="300" cy="200" r="150" fill="#f5f7fa" stroke="#0078d7" stroke-width="2"/>
                
                <!-- Bar chart -->
                <rect x="200" y="250" width="30" height="50" fill="#0078d7"/>
                <rect x="240" y="200" width="30" height="100" fill="#0078d7"/>
                <rect x="280" y="150" width="30" height="150" fill="#0078d7"/>
                <rect x="320" y="180" width="30" height="120" fill="#0078d7"/>
                <rect x="360" y="220" width="30" height="80" fill="#0078d7"/>
                
                <!-- Line chart overlay -->
                <path d="M200,230 L240,180 L280,120 L320,150 L360,200" stroke="#ff9900" stroke-width="3" fill="none"/>
                <circle cx="200" cy="230" r="5" fill="#ff9900"/>
                <circle cx="240" cy="180" r="5" fill="#ff9900"/>
                <circle cx="280" cy="120" r="5" fill="#ff9900"/>
                <circle cx="320" cy="150" r="5" fill="#ff9900"/>
                <circle cx="360" cy="200" r="5" fill="#ff9900"/>
                
                <!-- Dollar symbol -->
                <circle cx="300" cy="80" r="30" fill="#0078d7"/>
                <path d="M300,65 L300,95" stroke="#fff" stroke-width="3"/>
                <path d="M290,70 Q300,60 310,70 Q320,80 310,90 Q300,100 290,90" stroke="#fff" stroke-width="3" fill="none"/>
                
                <!-- Cloud security -->
                <path d="M400,120 C400,100 385,85 365,85 C355,70 335,65 320,70 C300,60 275,65 265,85 C245,85 230,100 230,120 C230,140 245,155 265,155 L365,155 C385,155 400,140 400,120 Z" fill="#fff" stroke="#0078d7" stroke-width="2" opacity="0.7"/>
                <rect x="295" y="100" width="40" height="30" rx="5" fill="#0078d7" opacity="0.7"/>
                <rect x="290" y="100" width="50" height="10" rx="5" fill="#0078d7"/>
                <circle cx="315" cy="115" r="5" fill="#fff"/>
                <path d="M315,115 L315,125" stroke="#fff" stroke-width="2"/>
            </g>
        </svg>`;
        
        // In a real environment, this would save the file to the filesystem
        console.log('Finance SVG created');
    };
    
    // Create retail SVG
    const createRetailSVG = () => {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
            <rect width="800" height="600" fill="transparent"/>
            <g transform="translate(100, 100)">
                <!-- Retail background -->
                <circle cx="300" cy="200" r="150" fill="#f5f7fa" stroke="#0078d7" stroke-width="2"/>
                
                <!-- Shopping cart -->
                <circle cx="250" cy="280" r="15" fill="#0078d7"/>
                <circle cx="350" cy="280" r="15" fill="#0078d7"/>
                <path d="M200,200 L220,200 L240,260 L360,260 L380,160 L230,160" stroke="#0078d7" stroke-width="3" fill="none"/>
                <path d="M240,260 L360,260 L380,160 L260,160" fill="#0078d7" opacity="0.2"/>
                
                <!-- Store icon -->
                <path d="M250,100 L350,100 L350,180 L250,180 Z" fill="#fff" stroke="#0078d7" stroke-width="2"/>
                <path d="M240,100 L360,100 L350,80 L250,80 Z" fill="#0078d7"/>
                <rect x="280" y="180" width="40" height="40" fill="#fff" stroke="#0078d7" stroke-width="2"/>
                
                <!-- Cloud connection -->
                <path d="M400,120 C400,100 385,85 365,85 C355,70 335,65 320,70 C300,60 275,65 265,85 C245,85 230,100 230,120 C230,140 245,155 265,155 L365,155 C385,155 400,140 400,120 Z" fill="#fff" stroke="#0078d7" stroke-width="2" opacity="0.7"/>
                
                <!-- Data flow -->
                <path d="M300,180 L300,220 Q300,240 320,240 L400,240" stroke="#ff9900" stroke-width="2" stroke-dasharray="5,5" fill="none"/>
                <path d="M400,240 L420,230 L400,220 Z" fill="#ff9900"/>
            </g>
        </svg>`;
        
        // In a real environment, this would save the file to the filesystem
        console.log('Retail SVG created');
    };
    
    // Create manufacturing SVG
    const createManufacturingSVG = () => {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
            <rect width="800" height="600" fill="transparent"/>
            <g transform="translate(100, 100)">
                <!-- Manufacturing background -->
                <circle cx="300" cy="200" r="150" fill="#f5f7fa" stroke="#0078d7" stroke-width="2"/>
                
                <!-- Factory icon -->
                <path d="M200,150 L200,300 L400,300 L400,150 L350,150 L350,200 L300,150 L300,200 L250,150 Z" fill="#fff" stroke="#0078d7" stroke-width="2"/>
                <rect x="220" y="250" width="30" height="50" fill="#0078d7" opacity="0.3"/>
                <rect x="270" y="250" width="30" height="50" fill="#0078d7" opacity="0.3"/>
                <rect x="320" y="250" width="30" height="50" fill="#0078d7" opacity="0.3"/>
                <rect x="370" y="250" width="30" height="50" fill="#0078d7" opacity="0.3"/>
                <rect x="220" y="200" width="160" height="30" fill="#0078d7" opacity="0.3"/>
                
                <!-- Gears -->
                <circle cx="230" cy="130" r="25" fill="#0078d7" opacity="0.8"/>
                <circle cx="230" cy="130" r="15" fill="#fff"/>
                <path d="M230,105 L230,95 M245,115 L255,105 M245,145 L255,155 M230,155 L230,165 M215,145 L205,155 M215,115 L205,105" stroke="#0078d7" stroke-width="5" stroke-linecap="round"/>
                
                <circle cx="370" cy="130" r="25" fill="#0078d7" opacity="0.8"/>
                <circle cx="370" cy="130" r="15" fill="#fff"/>
                <path d="M370,105 L370,95 M385,115 L395,105 M385,145 L395,155 M370,155 L370,165 M355,145 L345,155 M355,115 L345,105" stroke="#0078d7" stroke-width="5" stroke-linecap="round"/>
                
                <!-- Cloud connection -->
                <path d="M400,120 C400,100 385,85 365,85 C355,70 335,65 320,70 C300,60 275,65 265,85 C245,85 230,100 230,120 C230,140 245,155 265,155 L365,155 C385,155 400,140 400,120 Z" fill="#fff" stroke="#0078d7" stroke-width="2" opacity="0.7"/>
                
                <!-- IoT connection -->
                <path d="M300,200 Q350,180 400,200 Q350,220 300,200" stroke="#ff9900" stroke-width="2" fill="#ff9900" fill-opacity="0.2"/>
                <circle cx="300" cy="200" r="5" fill="#ff9900"/>
                <circle cx="400" cy="200" r="5" fill="#ff9900"/>
            </g>
        </svg>`;
        
        // In a real environment, this would save the file to the filesystem
        console.log('Manufacturing SVG created');
    };
    
    // Start creating images
    createImagesDir();
}