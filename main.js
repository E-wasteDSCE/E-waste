// main.js - Interactivity and animations

// Preloader
window.addEventListener('load', function () {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 1000);
  }
});

// Animated Counters
function animateCounter(id, endValue, duration = 1500) {
  let startValue = 0;
  endValue = parseInt(endValue, 10) || 0; // Ensure numeric
  let startTime = null;
  
  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = timestamp - startTime;
    const value = Math.min(Math.floor(progress / duration * endValue), endValue);
    const elem = document.getElementById(id);
    if (elem) elem.textContent = value;
    
    if (progress < duration) {
      window.requestAnimationFrame(step);
    } else if (elem) {
      elem.textContent = endValue; // Ensure it ends at exact value
    }
  };
  window.requestAnimationFrame(step);
}

// Trigger when visible
document.addEventListener('DOMContentLoaded', () => {
  const stats = document.querySelector('.stats');
  
  if (stats) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        // Get current user data
        const currentUser = localStorage.getItem('currentUser');
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        
        // Calculate stats
        let totalUsers = Object.keys(users).length || 500;
        let userValue = 0;
        let globalTotal = 0;
        
        if (currentUser && users[currentUser]) {
          userValue = users[currentUser].totalValue || 0;
        }
        
        // Calculate global total from all users
        for (const user in users) {
          globalTotal += users[user].totalValue || 0;
        }
        
        // Animate counters
        animateCounter('counter1', totalUsers);
        animateCounter('counter2', globalTotal);
        animateCounter('userValue', userValue);
        
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    
    observer.observe(stats);
  }
});

// Global stats loader function
function loadGlobalStats() {
  const currentUser = localStorage.getItem('currentUser');
  const users = JSON.parse(localStorage.getItem('users') || '{}');
  
  let globalTotal = 0;
  let userValue = 0;
  
  // Calculate global total
  for (const user in users) {
    globalTotal += users[user].totalValue || 0;
  }
  
  // Get current user value
  if (currentUser && users[currentUser]) {
    userValue = users[currentUser].totalValue || 0;
  }
  
  // Update elements if they exist
  const globalElem = document.getElementById("globalDisplay");
  const userElem = document.getElementById("userDisplay");
  
  if (globalElem) globalElem.textContent = globalTotal;
  if (userElem) userElem.textContent = userValue;
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

// Form validation helper
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Mobile menu toggle (if you add a hamburger menu later)
function toggleMobileMenu() {
  const nav = document.querySelector('nav ul');
  if (nav) {
    nav.classList.toggle('mobile-active');
  }
}
