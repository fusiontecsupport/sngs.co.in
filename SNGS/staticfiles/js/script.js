// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', (e) => {
  // If this link is the dropdown trigger, don't close the mobile menu; let the submenu toggle instead
  if (n.closest('.nav-item.dropdown')) {
    return;
  }
  if (hamburger && navMenu) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  }
}));

// Active navigation link highlighting across pages (Django paths)
(function highlightActive() {
  const path = location.pathname; // e.g. '/about/'
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    // Mark active if current path starts with the link href
    if (path === href || (href !== '/' && path.startsWith(href))) {
      link.classList.add('active');
    }
  });
})();

// Header background change on scroll
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (!header) return;
  if (window.scrollY > 100) {
    header.style.background = 'rgba(26, 54, 93, 0.95)';
    header.style.backdropFilter = 'blur(10px)';
  } else {
    // fall back solid color close to --dark-blue
    header.style.background = 'var(--primary-grey)';
    header.style.backdropFilter = 'none';
  }
});

// Loading animation
window.addEventListener('load', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    document.body.style.opacity = '1';
  }
});

// BULLETPROOF DROPDOWN SOLUTION
function initializeDropdown() {
  console.log('🔧 Starting dropdown initialization...');
  
  // Find all dropdown items
  const dropdownItems = document.querySelectorAll('.nav-item.dropdown');
  console.log('Found dropdown items:', dropdownItems.length);
  
  dropdownItems.forEach((dropdownItem, index) => {
    const trigger = dropdownItem.querySelector('.nav-link');
    const menu = dropdownItem.querySelector('.dropdown-menu');
    
    if (!trigger || !menu) {
      console.error(`Dropdown ${index + 1} missing elements`);
      return;
    }
    
    console.log(`Setting up dropdown ${index + 1}:`, trigger.textContent.trim());
    
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      console.log('Dropdown clicked:', trigger.textContent.trim());
      
      // Close all other dropdowns first
      dropdownItems.forEach(otherItem => {
        if (otherItem !== dropdownItem) {
          const otherMenu = otherItem.querySelector('.dropdown-menu');
          if (otherMenu && otherMenu.classList.contains('show')) {
            otherMenu.classList.remove('show');
          }
        }
      });
      
      // Toggle current dropdown
      const isOpen = menu.classList.contains('show');
      if (isOpen) {
        menu.classList.remove('show');
        console.log('Closed dropdown');
      } else {
        menu.classList.add('show');
        console.log('Opened dropdown');
      }
    });
    
    // Handle submenu clicks
    const submenuLinks = menu.querySelectorAll('a');
    submenuLinks.forEach(link => {
      link.addEventListener('click', function() {
        menu.classList.remove('show');
        console.log('Closed dropdown via submenu click');
        
        // Close mobile menu if open
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        if (hamburger && navMenu && navMenu.classList.contains('active')) {
          hamburger.classList.remove('active');
          navMenu.classList.remove('active');
        }
      });
    });
  });
  
  // Close dropdowns when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.nav-item.dropdown')) {
      document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
        menu.classList.remove('show');
      });
    }
  });
  
  console.log('✅ Dropdown initialization complete');
}

// Multiple initialization attempts
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeDropdown);
} else {
  initializeDropdown();
}

// Backup initialization after a delay
setTimeout(initializeDropdown, 1000);

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Set initial body opacity for loading effect (if allowed)
  if (!reduceMotion) {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    // Show page after a brief delay
    setTimeout(() => {
      document.body.style.opacity = '1';
    }, 100);
  }

  // Add click effects to buttons (only on devices that support hover & fine pointer, and if motion not reduced)
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (supportsHover && !reduceMotion) {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
      button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}px;
          top: ${y}px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s linear;
          pointer-events: none;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
      });
    });
    // Add ripple animation CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
      @keyframes ripple {
        to { transform: scale(4); opacity: 0; }
      }
    `;
    document.head.appendChild(rippleStyle);
  }
});
