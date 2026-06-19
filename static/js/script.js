/* ===================================================
   LUXE E-Commerce — script.js
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ================================================
     1. NAVBAR — Scroll shadow + Active link highlight
     ================================================ */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });


  /* ================================================
     2. HAMBURGER — Mobile menu toggle
     ================================================ */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);

    // Animate hamburger to X
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close mobile menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });


  /* ================================================
     3. PRODUCT FILTER TABS
     ================================================ */
  const tabs = document.querySelectorAll('.tab');
  const productCards = document.querySelectorAll('.product-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      productCards.forEach((card, i) => {
        const tag = card.dataset.tag;
        const shouldShow = filter === 'all' || tag === filter;

        if (shouldShow) {
          card.classList.remove('hidden');
          // Staggered reveal animation
          card.style.animationDelay = `${i * 0.07}s`;
          card.style.animation = 'none';
          // Force reflow
          void card.offsetWidth;
          card.style.animation = '';
          card.style.animationDelay = `${i * 0.07}s`;
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });


  /* ================================================
     4. ADD TO CART — Toast notification + Counter
     ================================================ */
  const toast = document.getElementById('toast');
  const cartCount = document.querySelector('.cart-count');
  let cartItems = parseInt(cartCount.textContent) || 0;
  let toastTimeout;

  function showToast(message = 'Item added to cart!') {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      cartItems++;
      cartCount.textContent = cartItems;

      // Pulse animation on cart icon
      cartCount.style.transform = 'scale(1.5)';
      setTimeout(() => { cartCount.style.transform = ''; }, 200);

      // Get product name from card
      const card = btn.closest('.product-card');
      const productName = card?.querySelector('.product-name')?.textContent || 'Item';

      showToast(`"${productName}" added to cart!`);
    });
  });


  /* ================================================
     5. WISHLIST TOGGLE
     ================================================ */
  document.querySelectorAll('.p-action-btn[title="Wishlist"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isWishlisted = btn.textContent === '♥';
      btn.textContent = isWishlisted ? '♡' : '♥';
      btn.style.color = isWishlisted ? '' : '#e04040';
      showToast(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
    });
  });


  /* ================================================
     6. NEWSLETTER FORM
     ================================================ */
  const nlEmail = document.getElementById('nlEmail');
  const nlBtn = document.getElementById('nlBtn');
  const nlNote = document.getElementById('nlNote');

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  nlBtn.addEventListener('click', () => {
    const email = nlEmail.value.trim();

    if (!email) {
      nlNote.textContent = 'Please enter your email address.';
      nlNote.style.color = '#b04040';
      return;
    }

    if (!isValidEmail(email)) {
      nlNote.textContent = 'Please enter a valid email address.';
      nlNote.style.color = '#b04040';
      return;
    }

    // Simulate successful subscription
    nlBtn.textContent = 'Subscribed ✓';
    nlBtn.style.background = '#3a6e52';
    nlBtn.disabled = true;
    nlEmail.disabled = true;
    nlNote.textContent = 'Welcome aboard! Check your inbox for a welcome gift. 🎁';
    nlNote.style.color = 'var(--clr-accent)';
  });

  // Clear error on input
  nlEmail.addEventListener('input', () => {
    if (nlNote.style.color === 'rgb(176, 64, 64)') {
      nlNote.textContent = '';
    }
  });

  // Allow Enter key to subscribe
  nlEmail.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') nlBtn.click();
  });


  /* ================================================
     7. SCROLL REVEAL — Intersection Observer
     ================================================ */
  const revealTargets = document.querySelectorAll(
    '.cat-card, .product-card, .section-header, .promo-inner, .newsletter-inner'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealTargets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.55s ease ${i * 0.06}s, transform 0.55s ease ${i * 0.06}s`;
    observer.observe(el);
  });


  /* ================================================
     8. SMOOTH SCROLL for anchor links
     ================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });


  /* ================================================
     9. QUICK VIEW placeholder
     ================================================ */
  document.querySelectorAll('.p-action-btn[title="Quick View"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.product-card');
      const name = card?.querySelector('.product-name')?.textContent || 'Product';
      // Extend this to open a modal for quick view
      showToast(`Quick view: ${name}`);
    });
  });

});