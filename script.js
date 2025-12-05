document.addEventListener('DOMContentLoaded', function() {
    
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', handleSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
    
    function handleSearch() {
        if (searchInput.value.trim() === '') {
            alert('Please enter a restaurant, cuisine, or dish to search for.');
            searchInput.focus();
            searchInput.style.border = '2px solid #ff4e5b';
            
            setTimeout(() => {
                searchInput.style.border = 'none';
            }, 2000);
        } else {
            const searchTerm = searchInput.value;
            alert(`Searching for: "${searchTerm}" in Mumbai\n\nThis is a demo. In a real app, this would show search results.`);
            
            console.log(`Search performed: ${searchTerm}`);
            
            searchInput.value = '';
        }
    }
    
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.tagName === 'A' || e.target.tagName === 'I') {
                return;
            }
            
            const featureName = this.getAttribute('data-feature');
            const featureTitle = this.querySelector('.feature-title').textContent;
            
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.2)';
            
            console.log(`Selected: ${featureTitle} (${featureName})`);
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.boxShadow = '';
            }, 300);
            
            alert(`You selected: ${featureTitle}\n\nThis would navigate to the ${featureName} section.`);
        });
    });
    
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    const logo = document.querySelector('.logo');
    
    if (logo) {
        logo.addEventListener('click', function() {
            alert('Welcome to Zomato Clone!\n\nClicking the logo would usually navigate to the homepage.');
            
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    }
    
    const signupBtn = document.querySelector('.signup-btn');
    
    if (signupBtn) {
        signupBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const userType = confirm('Choose account type:\n\nClick OK for Customer Account\nClick Cancel for Restaurant Account');
            
            if (userType === true) {
                alert('Redirecting to Customer Sign Up form...');
            } else {
                alert('Redirecting to Restaurant Sign Up form...');
            }
        });
    }
    
    const locationSelector = document.querySelector('.location');
    
    if (locationSelector) {
        locationSelector.addEventListener('click', function() {
            const newCity = prompt('Enter your city:', 'Mumbai');
            
            if (newCity && newCity.trim() !== '') {
                const locationSpan = this.querySelector('span');
                locationSpan.textContent = newCity;
                alert(`Location changed to ${newCity}!`);
                
                this.style.backgroundColor = '#e8f5e9';
                setTimeout(() => {
                    this.style.backgroundColor = '';
                }, 1000);
            }
        });
    }
    
    const footerLinks = document.querySelectorAll('footer a');
    
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkText = this.textContent;
            console.log(`Footer link clicked: ${linkText}`);
            
            alert(`"${linkText}" link clicked.\n\nThis feature is not implemented in this demo.`);
        });
    });
    
    console.log('Zomato Clone initialized successfully!');
    console.log('Try clicking on different elements to see interactive features.');
});