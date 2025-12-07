// DOM Elements
const loader = document.querySelector('.loader');
const header = document.querySelector('.sticky-header');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-link');
const animateElements = document.querySelectorAll('.animate-on-scroll');
const contactForm = document.getElementById('contactForm');
const viewDetailButtons = document.querySelectorAll('.view-details');

// Loading Animation
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 1000);
});

// Typing Effect
const typingText = document.getElementById('typing');
const texts = [
  "Responsive Web Applications",
  "Modern UI/UX Designs",
  "Full Stack Solutions",
  "Clean & Efficient Code",
  "Java Spring Applications"
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
  const currentText = texts[textIndex];
  
  if (isDeleting) {
    typingText.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    typingText.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }
  
  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    typingSpeed = 1500;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    typingSpeed = 500;
  }
  
  setTimeout(typeEffect, typingSpeed);
}

// Initialize typing effect
setTimeout(typeEffect, 1000);

// Sticky Header
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  // Update active nav link
  const sections = document.querySelectorAll('section');
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (scrollY >= (sectionTop - 200)) {
      current = section.getAttribute('id');
    }
  });
  
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === `#${current}`) {
      item.classList.add('active');
    }
  });
});

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  menuToggle.innerHTML = navLinks.classList.contains('active') 
    ? '<i class="fas fa-times"></i>' 
    : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking a link
navItems.forEach(item => {
  item.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Animate on Scroll
function checkScroll() {
  animateElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementTop < windowHeight - 100) {
      element.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);

// Animate skill bars on scroll
function animateSkillBars() {
  const skillItems = document.querySelectorAll('.skill-item');
  
  skillItems.forEach(item => {
    const level = item.getAttribute('data-level');
    const progressBar = item.querySelector('.skill-progress');
    
    if (item.closest('.skill-category').classList.contains('visible')) {
      setTimeout(() => {
        progressBar.style.width = `${level}%`;
      }, 300);
    }
  });
}

// Intersection Observer for skill bars
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateSkillBars();
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-category').forEach(category => {
  skillObserver.observe(category);
});

// Project Details Modal
viewDetailButtons.forEach(button => {
  button.addEventListener('click', function() {
    const projectCard = this.closest('.project-card');
    const projectTitle = projectCard.querySelector('.project-title').textContent;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal-content">
        <button class="modal-close">&times;</button>
        <h3>${projectTitle}</h3>
        <div class="modal-body">
          ${getProjectDetails(projectTitle)}
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal
    modal.querySelector('.modal-close').addEventListener('click', () => {
      modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  });
});

function getProjectDetails(title) {
  const details = {
    "E-Commerce Website": `
      <p><strong>Project Type:</strong> College Event Project</p>
      <p><strong>Duration:</strong> 2 Weeks</p>
      <p><strong>Team Size:</strong> 3 Members</p>
      <p><strong>Key Features:</strong></p>
      <ul>
        <li>Product catalog with search functionality</li>
        <li>User authentication system</li>
        <li>Shopping cart and checkout process</li>
        <li>Responsive design for all devices</li>
        <li>Admin dashboard for product management</li>
      </ul>
      <p><strong>Technologies Used:</strong> HTML5, CSS3, JavaScript, PHP, MySQL</p>
      <p><strong>Outcome:</strong> Received positive feedback for design and functionality during college tech fest.</p>
    `
  };
  
  return details[title] || '<p>Project details coming soon...</p>';
}

// Form Submission
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;
    
    // Simple validation
    if (!name || !email || !message) {
      showNotification('Please fill in all fields', 'error');
      return;
    }
    
    // Show success message
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    submitBtn.style.background = 'linear-gradient(135deg, #2575fc 0%, #00d2ff 100%)';
    
    // Reset form
    this.reset();
    
    // Show success notification
    showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
    
    // Reset button after 3 seconds
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.style.background = '';
    }, 3000);
  });
}

function showNotification(message, type) {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    padding: 15px 25px;
    background: ${type === 'success' ? '#2575fc' : '#ff4757'};
    color: white;
    border-radius: 8px;
    z-index: 9999;
    animation: slideIn 0.3s ease;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Add modal styles dynamically
const modalStyles = document.createElement('style');
modalStyles.textContent = `
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    backdrop-filter: blur(5px);
    animation: fadeIn 0.3s ease;
  }
  
  .modal-content {
    background: white;
    padding: 30px;
    border-radius: 15px;
    max-width: 500px;
    width: 90%;
    border: 2px solid #2575fc;
    position: relative;
    animation: slideUp 0.3s ease;
    box-shadow: 0 20px 50px rgba(0,0,0,0.3);
  }
  
  .modal-close {
    position: absolute;
    top: 15px;
    right: 15px;
    background: transparent;
    border: none;
    color: #2575fc;
    font-size: 1.5rem;
    cursor: pointer;
    transition: transform 0.3s ease;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
  }
  
  .modal-close:hover {
    transform: rotate(90deg);
    background: rgba(37, 117, 252, 0.1);
  }
  
  .modal-content h3 {
    color: #2575fc;
    margin-bottom: 20px;
    font-size: 1.5rem;
    text-align: center;
  }
  
  .modal-body {
    color: #333;
    font-size: 0.95rem;
    line-height: 1.6;
  }
  
  .modal-body p {
    margin-bottom: 10px;
  }
  
  .modal-body ul {
    margin: 10px 0 20px 20px;
  }
  
  .modal-body li {
    margin-bottom: 8px;
    position: relative;
  }
  
  .modal-body li::before {
    content: '✓';
    position: absolute;
    left: -20px;
    color: #2575fc;
    font-weight: bold;
  }
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(50px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;

document.head.appendChild(modalStyles);