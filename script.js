// E&T Skincare E-commerce Functionality

// Product data
const products = [
  {
    id: 1,
    name: "Vitamin C Serum",
    price: 48.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4J4UFCSDDZRADvAYalxAwqgiao9YHdRYsViD5KELqzc8c13DokSLCkCSL1t5DBl5sdYIIFppED2ZWRewnGyb0xgwdK3xsggf2SJjeKbUHFz2ZcwLzQoc1jf8zw35qx02BZ3MVVgKEKlj_QrPo_88SKyFt21i6CIRnKdilJ6PwS2QQGUl5pvmOX9PDkNvb1YQnjbCRUYlso4adBWHRzFW-Zi6lH1ME25chySp8npdp1nTZXb5sBe77eRO5Ahpc9mDbDGkiPWhvhAM",
    description: "Brighten and hydrate your skin with our potent Vitamin C Serum. Formulated to reduce pigmentation and enhance radiance."
  },
  {
    id: 2,
    name: "Hydrating Serum",
    price: 45.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6i2GHJHFODNX40EifI5BTEd9RPIoZqdoDOCoA_ZCCFwK64Q3oXCPqpQbPk2csR2sH4XX7KnyCj2zJV_yLE_mDj5gRz_IPYQRubu9VcxeooVN1gHYyNXnVoIGGuVs-10OYjPdnIaQjh7UJsVla8LbUQOLhAysvh58YgDu88hOlbAFp44i5SJneo__5mUdZScxMdaO2uvrm4ACy0jn6QH5uK24xvc-jMDZC29PdZ5OKDnZaOR4kJlkPVawyxLAd1nWxZZgzZ65kZc8",
    description: "Intense hydration for a supple, dewy complexion."
  },
  {
    id: 3,
    name: "Gentle Cleanser",
    price: 35.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA61cER3sTHvAYJBjBDOb8XSbPOr8-f_mB5jI0spcyEyVoJ3N7_uRo86-X9DT93KCfP5MD6uq4Td9Z6gIeFtuD9C3ChZjwd357WqoL4-v87GPIZS9_pcq3NQmE6dvEYF_l5alhwmrxJAr7Vm-NDJdc0mnT6CpJ7YwDjjUb6YpnoRPUPkdvAGki7tj4lux75Hunwa561j-v5rt4bhoXhV5-MgEgZdOyaVNyk1VFn3sEzwW9fKVSVKo1OZcxZgeYwdgGRWFEpeVpyOD0",
    description: "Deep cleansing mask for a clear, balanced skin."
  },
  {
    id: 4,
    name: "Moisturizing Cream",
    price: 60.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxsMDKJrlox3MEljKf9oOoE51z72YjD94O3NMhJ6_CTopF9tFyLrAtiMHSyyW4zrAn35efQP85Dpi8kkGrodGc5pCwArQIQ7EzNBy53dqs-Kxgg0jLo52b5Ed92QND_AxqsJ9AD9jYKnHWo1Hk925pWAIRtjD-AR2qrMGtRNcgnre_XbIRNvQ-R5Y4Etm7bB1zAFz9ioL4jNwc9pzU0qNNdy9PiaMktTZv4M4z5cJlyXP_lnUbNSzHXvQ-2I14G5yfl6k9pSv9Z0Y",
    description: "Rich, restorative cream for overnight rejuvenation."
  }
];

// Cart management
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('cart')) || [];
    this.updateCartCount();
  }

  addItem(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = this.items.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }

    this.saveCart();
    this.updateCartCount();
    this.showNotification(`${product.name} added to cart!`);
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.saveCart();
    this.updateCartCount();
    this.renderCart();
  }

  updateQuantity(productId, quantity) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(0, quantity);
      if (item.quantity === 0) {
        this.removeItem(productId);
      } else {
        this.saveCart();
        this.renderCart();
      }
    }
  }

  getTotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }

  updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
      const count = this.getItemCount();
      cartCount.textContent = count;
      cartCount.style.display = count > 0 ? 'block' : 'none';
    }
  }

  renderCart() {
    const cartContainer = document.querySelector('.cart-items');
    if (!cartContainer) return;

    cartContainer.innerHTML = '';

    if (this.items.length === 0) {
      cartContainer.innerHTML = '<p class="text-center text-gray-500 py-8">Your cart is empty</p>';
      this.updateTotals();
      return;
    }

    this.items.forEach(item => {
      const itemElement = document.createElement('div');
      itemElement.className = 'p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6';
      itemElement.innerHTML = `
        <div class="flex items-center gap-4">
          <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-md size-20 flex-shrink-0" style="background-image: url('${item.image}')"></div>
          <div>
            <p class="text-secondary-800 text-lg font-medium">${item.name}</p>
            <p class="text-primary-600 text-base font-semibold mt-1">$${item.price.toFixed(2)}</p>
          </div>
        </div>
        <div class="flex items-center justify-between w-full sm:w-auto gap-4">
          <div class="flex items-center gap-2">
            <button class="flex h-8 w-8 items-center justify-center rounded-full bg-secondary-100 hover:bg-secondary-200 text-secondary-600 cursor-pointer transition-colors quantity-decrease" data-product-id="${item.id}">-</button>
            <input class="text-base font-medium w-10 p-0 text-center bg-transparent focus:outline-none focus:ring-0 border-none quantity-input" type="number" value="${item.quantity}" min="1" data-product-id="${item.id}"/>
            <button class="flex h-8 w-8 items-center justify-center rounded-full bg-secondary-100 hover:bg-secondary-200 text-secondary-600 cursor-pointer transition-colors quantity-increase" data-product-id="${item.id}">+</button>
          </div>
          <button class="text-secondary-500 hover:text-red-500 transition-colors remove-item" data-product-id="${item.id}">
            <span class="material-symbols-outlined">delete</span>
          </button>
        </div>
      `;
      cartContainer.appendChild(itemElement);
    });

    this.updateTotals();
    this.attachCartEventListeners();
  }

  updateTotals() {
    const subtotalElement = document.querySelector('.cart-subtotal');
    if (subtotalElement) {
      subtotalElement.textContent = `$${this.getTotal().toFixed(2)}`;
    }
  }

  attachCartEventListeners() {
    // Quantity decrease buttons
    document.querySelectorAll('.quantity-decrease').forEach(button => {
      button.addEventListener('click', (e) => {
        const productId = parseInt(e.target.dataset.productId);
        const item = this.items.find(item => item.id === productId);
        if (item) {
          this.updateQuantity(productId, item.quantity - 1);
        }
      });
    });

    // Quantity increase buttons
    document.querySelectorAll('.quantity-increase').forEach(button => {
      button.addEventListener('click', (e) => {
        const productId = parseInt(e.target.dataset.productId);
        const item = this.items.find(item => item.id === productId);
        if (item) {
          this.updateQuantity(productId, item.quantity + 1);
        }
      });
    });

    // Quantity input changes
    document.querySelectorAll('.quantity-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const productId = parseInt(e.target.dataset.productId);
        const quantity = parseInt(e.target.value);
        this.updateQuantity(productId, quantity);
      });
    });

    // Remove item buttons
    document.querySelectorAll('.remove-item').forEach(button => {
      button.addEventListener('click', (e) => {
        const productId = parseInt(e.target.dataset.productId);
        this.removeItem(productId);
      });
    });
  }

  showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.textContent = message;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);

    // Animate out and remove
    setTimeout(() => {
      notification.classList.add('translate-x-full');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  clearCart() {
    this.items = [];
    this.saveCart();
    this.updateCartCount();
    this.renderCart();
  }
}

// Form validation
class FormValidator {
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static validatePhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  }

  static validateRequired(value) {
    return value.trim().length > 0;
  }

  static showError(input, message) {
    const errorElement = input.parentElement.querySelector('.error-message');
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.classList.remove('hidden');
    }
    input.classList.add('border-red-500');
  }

  static hideError(input) {
    const errorElement = input.parentElement.querySelector('.error-message');
    if (errorElement) {
      errorElement.classList.add('hidden');
    }
    input.classList.remove('border-red-500');
  }
}

// Initialize cart
const cart = new Cart();

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize cart on cart page
  if (document.querySelector('.cart-items')) {
    cart.renderCart();
  }

  // Add to cart functionality
  document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const productId = parseInt(button.dataset.productId) || 1; // Default to Vitamin C Serum
      cart.addItem(productId);
    });
  });

  // Contact form validation
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.querySelector('#contact-name');
      const email = document.querySelector('#contact-email');
      const message = document.querySelector('#contact-message');

      let isValid = true;

      // Validate name
      if (!FormValidator.validateRequired(name.value)) {
        FormValidator.showError(name, 'Name is required');
        isValid = false;
      } else {
        FormValidator.hideError(name);
      }

      // Validate email
      if (!FormValidator.validateEmail(email.value)) {
        FormValidator.showError(email, 'Please enter a valid email address');
        isValid = false;
      } else {
        FormValidator.hideError(email);
      }

      // Validate message
      if (!FormValidator.validateRequired(message.value)) {
        FormValidator.showError(message, 'Message is required');
        isValid = false;
      } else {
        FormValidator.hideError(message);
      }

      if (isValid) {
        // Simulate form submission
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
      }
    });
  }

  // Checkout form validation
  const checkoutForm = document.querySelector('#checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
      e.preventDefault();

      if (cart.items.length === 0) {
        alert('Your cart is empty. Please add some items before checkout.');
        return;
      }

      const email = document.querySelector('#checkout-email');
      const firstName = document.querySelector('#checkout-first-name');
      const lastName = document.querySelector('#checkout-last-name');
      const address = document.querySelector('#checkout-address');
      const city = document.querySelector('#checkout-city');
      const zipCode = document.querySelector('#checkout-zip');

      let isValid = true;

      // Validate email
      if (!FormValidator.validateEmail(email.value)) {
        FormValidator.showError(email, 'Please enter a valid email address');
        isValid = false;
      } else {
        FormValidator.hideError(email);
      }

      // Validate required fields
      [firstName, lastName, address, city, zipCode].forEach(field => {
        if (!FormValidator.validateRequired(field.value)) {
          FormValidator.showError(field, 'This field is required');
          isValid = false;
        } else {
          FormValidator.hideError(field);
        }
      });

      if (isValid) {
        // Simulate successful order
        alert('Order placed successfully! Thank you for shopping with E&T Skincare.');
        cart.clearCart();
        window.location.href = 'index.html';
      }
    });
  }

  // Navigation functionality
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Add cart count badge to header
  const cartButton = document.querySelector('.cart-button');
  if (cartButton) {
    const badge = document.createElement('span');
    badge.className = 'cart-count absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center';
    badge.style.display = cart.getItemCount() > 0 ? 'flex' : 'none';
    cartButton.style.position = 'relative';
    cartButton.appendChild(badge);
    cart.updateCartCount();
  }

  // Product page size selection
  document.querySelectorAll('input[name="size"]').forEach(radio => {
    radio.addEventListener('change', function() {
      // Update price based on size if needed
      const addToCartBtn = document.querySelector('.add-to-cart-btn');
      if (addToCartBtn) {
        const basePrice = 48.00; // Vitamin C Serum base price
        const sizeMultiplier = this.value === '2 oz' ? 1.5 : 1;
        const newPrice = basePrice * sizeMultiplier;
        addToCartBtn.textContent = `Add to Cart - $${newPrice.toFixed(2)}`;
      }
    });
  });
});

// Utility functions
function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
