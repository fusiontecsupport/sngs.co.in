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
console.log('🔧 Starting dropdown debug...');

// Wait for DOM and then setup
function initializeDropdown() {
  console.log('🔍 Initializing dropdown...');
  
  // Multiple ways to find the dropdown trigger
  let trigger = document.querySelector('.nav-item.dropdown .nav-link');
  if (!trigger) {
    // Try alternative selectors
    trigger = document.querySelector('a[href="#"]:contains("Our Activities")');
    if (!trigger) {
      // Find by text content
      const allLinks = document.querySelectorAll('.nav-link');
      for (let link of allLinks) {
        if (link.textContent.includes('Our Activities')) {
          trigger = link;
          break;
        }
      }
    }
  }
  
  const menu = document.querySelector('.nav-item.dropdown .dropdown-menu');
  
  console.log('🎯 Elements found:', {
    trigger: !!trigger,
    menu: !!menu,
    triggerText: trigger ? trigger.textContent.trim() : 'not found'
  });
  
  if (!trigger || !menu) {
    console.error('❌ Dropdown elements not found!');
    return;
  }
  
  // Add visual indicator that JS is working
  trigger.style.position = 'relative';
  
  let isToggling = false;
  
  trigger.addEventListener('click', function(e) {
    console.log('🖱️ Click detected on dropdown trigger!');
    
    // Prevent rapid toggling
    if (isToggling) {
      console.log('⏳ Ignoring rapid click...');
      return;
    }
    
    isToggling = true;
    
    // Prevent default behavior
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    
    // Toggle dropdown
    const isOpen = menu.classList.contains('show');
    console.log('📊 Current state:', isOpen ? 'OPEN' : 'CLOSED');
    
    if (isOpen) {
      menu.classList.remove('show');
      trigger.setAttribute('aria-expanded', 'false');
      console.log('✅ Dropdown CLOSED');
    } else {
      menu.classList.add('show');
      trigger.setAttribute('aria-expanded', 'true');
      console.log('✅ Dropdown OPENED');
    }
    
    // Reset toggle flag after a short delay
    setTimeout(() => {
      isToggling = false;
    }, 200);
    
    return false;
  }, { passive: false });
  
  // Set ARIA attributes
  trigger.setAttribute('aria-haspopup', 'true');
  trigger.setAttribute('aria-expanded', 'false');
  
  // Close on outside click
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.nav-item.dropdown') && menu.classList.contains('show')) {
      menu.classList.remove('show');
      trigger.setAttribute('aria-expanded', 'false');
      console.log('🚪 Dropdown closed by outside click');
    }
  });
  
  // Handle submenu clicks
  const submenuLinks = menu.querySelectorAll('a');
  submenuLinks.forEach(link => {
    link.addEventListener('click', function() {
      menu.classList.remove('show');
      trigger.setAttribute('aria-expanded', 'false');
      console.log('📋 Dropdown closed by submenu selection');
      
      // Close mobile menu
      const hamburger = document.querySelector('.hamburger');
      const navMenu = document.querySelector('.nav-menu');
      if (hamburger && navMenu && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  });
  
  console.log('🎉 Dropdown initialization COMPLETE!');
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
