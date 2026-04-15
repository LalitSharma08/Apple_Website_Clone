// Shopping Cart functionality
let cart = [];
let cartCount = 0;

// Mobile menu functionality
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    
    if (navLinks && mobileToggle) {
        navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active');
        
        // Update ARIA attribute
        const isExpanded = navLinks.classList.contains('active');
        mobileToggle.setAttribute('aria-expanded', isExpanded);
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isExpanded ? 'hidden' : '';
    }
}

// Initialize cart from localStorage
function initCart() {
    const savedCart = localStorage.getItem('appleCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Add product to cart
function addToCart(product, price, image) {
    const existingItem = cart.find(item => item.name === product);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: product,
            price: price,
            image: image,
            quantity: 1
        });
    }
    
    updateCartCount();
    saveCart();
    showNotification(`${product} added to cart!`);
    updateCartDisplay();
}

// Update cart count display
function updateCartCount() {
    cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        cartCountElement.style.display = cartCount > 0 ? 'flex' : 'none';
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('appleCart', JSON.stringify(cart));
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.querySelector('.cart-sidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('open');
        updateCartDisplay();
    }
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total span:last-child');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        if (cartTotal) cartTotal.textContent = '$0';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price} x ${item.quantity}</p>
                </div>
                <div class="cart-item-actions">
                    <button onclick="updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${index}, 1)">+</button>
                    <button onclick="removeFromCart(${index})" style="background: #ff4757;">Remove</button>
                </div>
            </div>
        `;
    });
    
    cartItems.innerHTML = html;
    if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Update item quantity
function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        updateCartCount();
        saveCart();
        updateCartDisplay();
    }
}

// Remove item from cart
function removeFromCart(index) {
    const item = cart[index];
    cart.splice(index, 1);
    updateCartCount();
    saveCart();
    updateCartDisplay();
    showNotification(`${item.name} removed from cart`);
}

// Close cart
function closeCart() {
    const cartSidebar = document.querySelector('.cart-sidebar');
    if (cartSidebar) {
        cartSidebar.classList.remove('open');
    }
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'polite');
    
    // Set color based on type
    const bgColor = type === 'error' ? 'linear-gradient(135deg, #ff4757 0%, #ff6b7a 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Enhanced buy function
function buy(product) {
    // Find product details based on the name
    const products = {
        // iPhone Products
        'iPhone 15 Pro': { price: 999, image: 'https://picsum.photos/seed/iphone15pro/300/200.jpg' },
        'iPhone 15 Pro Max': { price: 1199, image: 'https://picsum.photos/seed/iphone15promax/300/200.jpg' },
        'iPhone 15': { price: 799, image: 'https://picsum.photos/seed/iphone15/300/200.jpg' },
        'iPhone 15 Plus': { price: 899, image: 'https://picsum.photos/seed/iphone15plus/300/200.jpg' },
        'iPhone 14': { price: 699, image: 'https://picsum.photos/seed/iphone14/300/200.jpg' },
        'iPhone 14 Pro': { price: 999, image: 'https://picsum.photos/seed/iphone14pro/300/200.jpg' },
        'iPhone 13': { price: 599, image: 'https://picsum.photos/seed/iphone13/300/200.jpg' },
        'iPhone 13 mini': { price: 599, image: 'https://picsum.photos/seed/iphone13mini/300/200.jpg' },
        
        // Mac Products
        'MacBook Pro 16': { price: 2499, image: 'https://picsum.photos/seed/macbookpro16/300/200.jpg' },
        'MacBook Pro 14': { price: 1999, image: 'https://picsum.photos/seed/macbookpro14/300/200.jpg' },
        'MacBook Air 15': { price: 1299, image: 'https://picsum.photos/seed/macbookair15/300/200.jpg' },
        'MacBook Air 13': { price: 999, image: 'https://picsum.photos/seed/macbookair13/300/200.jpg' },
        'Mac Studio': { price: 1999, image: 'https://picsum.photos/seed/macstudio/300/200.jpg' },
        'iMac 24': { price: 1299, image: 'https://picsum.photos/seed/imac24/300/200.jpg' },
        'Mac Pro': { price: 6999, image: 'https://picsum.photos/seed/macpro/300/200.jpg' },
        'Mac mini': { price: 599, image: 'https://picsum.photos/seed/macmini/300/200.jpg' },
        
        // iPad Products
        'iPad Pro 12.9"': { price: 1099, image: 'https://picsum.photos/seed/ipadpro129/300/200.jpg' },
        'iPad Pro 11"': { price: 799, image: 'https://picsum.photos/seed/ipadpro11/300/200.jpg' },
        'iPad Air': { price: 599, image: 'https://picsum.photos/seed/ipadair/300/200.jpg' },
        'iPad Air 5th Gen': { price: 599, image: 'https://picsum.photos/seed/ipadair5/300/200.jpg' },
        'iPad 10th Gen': { price: 449, image: 'https://picsum.photos/seed/ipad10/300/200.jpg' },
        'iPad mini': { price: 499, image: 'https://picsum.photos/seed/ipadmini/300/200.jpg' },
        
        // Apple Watch Products
        'Apple Watch Ultra': { price: 799, image: 'https://picsum.photos/seed/watchultra/300/200.jpg' },
        'Apple Watch Ultra 2': { price: 799, image: 'https://picsum.photos/seed/watchultra2/300/200.jpg' },
        'Apple Watch Series 9': { price: 399, image: 'https://picsum.photos/seed/watchseries9/300/200.jpg' },
        'Apple Watch Series 9 45mm': { price: 429, image: 'https://picsum.photos/seed/watchseries945/300/200.jpg' },
        'Apple Watch SE': { price: 249, image: 'https://picsum.photos/seed/watchse/300/200.jpg' },
        'Apple Watch SE 44mm': { price: 279, image: 'https://picsum.photos/seed/watchse44/300/200.jpg' }
    };
    
    const productDetails = products[product];
    if (productDetails) {
        addToCart(product, productDetails.price, productDetails.image);
    } else {
        showNotification('Product not found', 'error');
    }
}

// Enhanced contact form
function sendMessage() {
    try {
        const form = document.querySelector('#contactForm');
        if (!form) {
            showNotification('Form not found', 'error');
            return;
        }
        
        const name = form.querySelector('input[type="text"]')?.value?.trim();
        const email = form.querySelector('input[type="email"]')?.value?.trim();
        const message = form.querySelector('textarea')?.value?.trim();
        
        if (!name || !email || !message) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        if (name.length < 2) {
            showNotification('Name must be at least 2 characters long', 'error');
            return;
        }
        
        if (message.length < 10) {
            showNotification('Message must be at least 10 characters long', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
        }
        
        // Simulate sending message
        setTimeout(() => {
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            form.reset();
            
            // Reset button state
            if (submitBtn) {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
            }
        }, 1500);
        
    } catch (error) {
        console.error('Error sending message:', error);
        showNotification('An error occurred. Please try again.', 'error');
    }
}

// Email validation
function validateEmail(email) {
    if (!email || typeof email !== 'string') return false;
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Smooth scroll for anchor links
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Intersection Observer for animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.card, .feature-card').forEach(el => {
        observer.observe(el);
    });
}

// Filter functionality
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter products
            productCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Search functionality
function setupSearch() {
    const searchInput = document.querySelector('.search-input');
    const productCards = document.querySelectorAll('.card');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            productCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        initCart();
        handleNavbarScroll();
        smoothScroll();
        setupScrollAnimations();
        setupFilters();
        setupSearch();
        
        // Add scroll event listener
        window.addEventListener('scroll', handleNavbarScroll);
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            const navLinks = document.querySelector('.nav-links');
            const mobileToggle = document.querySelector('.mobile-menu-toggle');
            
            if (navLinks && mobileToggle && 
                navLinks.classList.contains('active') && 
                !navLinks.contains(e.target) && 
                !mobileToggle.contains(e.target)) {
                toggleMobileMenu();
            }
        });
        
        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const navLinks = document.querySelector('.nav-links');
                if (navLinks && navLinks.classList.contains('active')) {
                    toggleMobileMenu();
                }
                closeCart();
            }
        });
        
        // Add CSS for animations
        const style = document.createElement('style');
        style.textContent = `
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
            
            .cart-item-actions {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .cart-item-actions button {
                padding: 5px 10px;
                font-size: 14px;
            }
            
            .cart-item-info h4 {
                margin: 0 0 5px 0;
                color: var(--text-primary);
            }
            
            .cart-item-info p {
                margin: 0;
                color: var(--text-secondary);
                font-size: 14px;
            }
        `;
        document.head.appendChild(style);
        
    } catch (error) {
        console.error('Error initializing app:', error);
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    try {
        // Ctrl/Cmd + K to open search (if implemented)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Ctrl/Cmd + B to toggle cart
        if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
            e.preventDefault();
            toggleCart();
        }
        
        // Escape to close cart and mobile menu
        if (e.key === 'Escape') {
            closeCart();
            const navLinks = document.querySelector('.nav-links');
            if (navLinks && navLinks.classList.contains('active')) {
                toggleMobileMenu();
            }
        }
    } catch (error) {
        console.error('Error handling keyboard shortcuts:', error);
    }
});

// Performance optimization - debounce scroll events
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

// Apply debounce to scroll handler
window.addEventListener('scroll', debounce(handleNavbarScroll, 10));

// Error handling for unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    showNotification('An unexpected error occurred', 'error');
});

// Error handling for global errors
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // Don't show notification for every error to avoid spam
});

// Advanced Filtering System
let currentFilters = {
    category: 'all',
    minPrice: 0,
    maxPrice: 1200,
    storage: [],
    screen: [],
    search: ''
};

// Initialize price sliders
function initializePriceSliders() {
    const minSlider = document.getElementById('minPrice');
    const maxSlider = document.getElementById('maxPrice');
    const minValue = document.getElementById('minPriceValue');
    const maxValue = document.getElementById('maxPriceValue');
    
    if (minSlider && maxSlider && minValue && maxValue) {
        minSlider.addEventListener('input', function() {
            minValue.textContent = this.value;
            if (parseInt(this.value) > parseInt(maxSlider.value)) {
                maxSlider.value = this.value;
                maxValue.textContent = this.value;
            }
        });
        
        maxSlider.addEventListener('input', function() {
            maxValue.textContent = this.value;
            if (parseInt(this.value) < parseInt(minSlider.value)) {
                minSlider.value = this.value;
                minValue.textContent = this.value;
            }
        });
    }
}

// Apply filters to products
function applyFilters() {
    const cards = document.querySelectorAll('.card');
    let visibleCount = 0;
    
    // Update current filter values
    currentFilters.minPrice = parseInt(document.getElementById('minPrice').value);
    currentFilters.maxPrice = parseInt(document.getElementById('maxPrice').value);
    currentFilters.search = document.getElementById('searchInput').value.toLowerCase();
    
    // Get storage filters
    currentFilters.storage = [];
    document.querySelectorAll('.storage-filter:checked').forEach(checkbox => {
        currentFilters.storage.push(checkbox.value);
    });
    
    // Get screen size filters
    currentFilters.screen = [];
    document.querySelectorAll('.screen-filter:checked').forEach(checkbox => {
        currentFilters.screen.push(checkbox.value);
    });
    
    // Filter products
    cards.forEach(card => {
        const shouldShow = shouldShowProduct(card);
        card.style.display = shouldShow ? 'block' : 'none';
        if (shouldShow) visibleCount++;
    });
    
    // Show results message
    showFilterResults(visibleCount, cards.length);
}

// Check if product should be shown based on filters
function shouldShowProduct(card) {
    const price = parseInt(card.dataset.price);
    const category = card.dataset.category;
    const storage = card.dataset.storage ? card.dataset.storage.split(',') : [];
    const screen = card.dataset.screen ? card.dataset.screen.toString() : '';
    const title = card.querySelector('h3').textContent.toLowerCase();
    const description = card.querySelector('p').textContent.toLowerCase();
    
    // Category filter
    if (currentFilters.category !== 'all' && category !== currentFilters.category) {
        return false;
    }
    
    // Price filter
    if (price < currentFilters.minPrice || price > currentFilters.maxPrice) {
        return false;
    }
    
    // Storage filter
    if (currentFilters.storage.length > 0) {
        const hasMatchingStorage = currentFilters.storage.some(filter => 
            storage.includes(filter)
        );
        if (!hasMatchingStorage) return false;
    }
    
    // Screen size filter
    if (currentFilters.screen.length > 0 && !currentFilters.screen.includes(screen)) {
        return false;
    }
    
    // Search filter
    if (currentFilters.search && !title.includes(currentFilters.search) && 
        !description.includes(currentFilters.search)) {
        return false;
    }
    
    return true;
}

// Show filter results message
function showFilterResults(visible, total) {
    let message = document.querySelector('.filter-results');
    if (!message) {
        message = document.createElement('div');
        message.className = 'filter-results';
        document.querySelector('.products').before(message);
    }
    
    if (visible === 0) {
        message.textContent = `No products found matching your filters. Try adjusting your criteria.`;
        message.style.color = 'var(--accent-color)';
    } else {
        message.textContent = `Showing ${visible} of ${total} products`;
        message.style.color = 'var(--text-secondary)';
    }
}

// Clear all filters
function clearFilters() {
    // Reset category buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === 'all') {
            btn.classList.add('active');
        }
    });
    currentFilters.category = 'all';
    
    // Reset price sliders
    document.getElementById('minPrice').value = 0;
    document.getElementById('maxPrice').value = 1200;
    document.getElementById('minPriceValue').textContent = '0';
    document.getElementById('maxPriceValue').textContent = '1200';
    currentFilters.minPrice = 0;
    currentFilters.maxPrice = 1200;
    
    // Clear checkboxes
    document.querySelectorAll('.storage-filter, .screen-filter').forEach(checkbox => {
        checkbox.checked = false;
    });
    currentFilters.storage = [];
    currentFilters.screen = [];
    
    // Clear search
    document.getElementById('searchInput').value = '';
    currentFilters.search = '';
    
    // Apply cleared filters
    applyFilters();
}

// Category filter buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');
        currentFilters.category = e.target.dataset.filter;
        applyFilters();
    }
});

// Real-time search
document.addEventListener('input', function(e) {
    if (e.target.id === 'searchInput') {
        applyFilters();
    }
});

// Product Comparison System
let comparisonProducts = [];

// Add product to comparison
function addToCompare(name, price, category, screen, storage) {
    const existingIndex = comparisonProducts.findIndex(p => p.name === name);
    
    if (existingIndex > -1) {
        removeFromComparison(name);
        return;
    }
    
    if (comparisonProducts.length >= 4) {
        showNotification('You can compare up to 4 products at a time', 'warning');
        return;
    }
    
    comparisonProducts.push({
        name: name,
        price: price,
        category: category,
        screen: screen,
        storage: storage
    });
    
    updateComparisonUI();
    showNotification(`${name} added to comparison`, 'success');
}

// Remove product from comparison
function removeFromComparison(name) {
    comparisonProducts = comparisonProducts.filter(p => p.name !== name);
    updateComparisonUI();
}

// Clear all comparisons
function clearComparison() {
    comparisonProducts = [];
    updateComparisonUI();
    closeComparison();
}

// Update comparison UI
function updateComparisonUI() {
    const comparisonBar = document.getElementById('comparisonBar');
    const comparisonItems = document.getElementById('comparisonItems');
    const compareBarBtn = document.getElementById('compareBarBtn');
    const compareBtn = document.getElementById('compareBtn');
    
    // Update comparison bar
    if (comparisonProducts.length > 0) {
        comparisonBar.classList.add('active');
        compareBarBtn.disabled = false;
        compareBtn.disabled = false;
        
        let itemsHTML = '<span class="comparison-text">Compare products:</span>';
        comparisonProducts.forEach(product => {
            itemsHTML += `
                <div class="comparison-item">
                    <span class="comparison-item-name">${product.name}</span>
                    <button class="comparison-item-remove" onclick="removeFromComparison('${product.name}')">×</button>
                </div>
            `;
        });
        comparisonItems.innerHTML = itemsHTML;
    } else {
        comparisonBar.classList.remove('active');
        compareBarBtn.disabled = true;
        compareBtn.disabled = true;
        comparisonItems.innerHTML = '<span class="comparison-text">Compare products</span>';
    }
    
    // Update compare buttons on cards
    document.querySelectorAll('.btn-compare').forEach(btn => {
        const productName = btn.getAttribute('onclick').match(/'([^']+)'/)[1];
        if (comparisonProducts.some(p => p.name === productName)) {
            btn.classList.add('added');
            btn.textContent = 'Remove';
        } else {
            btn.classList.remove('added');
            btn.textContent = 'Compare';
        }
    });
}

// Open comparison modal
function openComparison() {
    if (comparisonProducts.length < 2) {
        showNotification('Select at least 2 products to compare', 'warning');
        return;
    }
    
    const modal = document.getElementById('comparisonModal');
    const content = document.getElementById('comparisonContent');
    
    // Generate comparison table
    let tableHTML = `
        <table class="comparison-table">
            <thead>
                <tr>
                    <th>Feature</th>
    `;
    
    comparisonProducts.forEach(product => {
        tableHTML += `<th>${product.name}</th>`;
    });
    
    tableHTML += `
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>Price</strong></td>
    `;
    
    comparisonProducts.forEach(product => {
        tableHTML += `<td class="price">$${product.price}</td>`;
    });
    
    tableHTML += `
                </tr>
                <tr>
                    <td><strong>Category</strong></td>
    `;
    
    comparisonProducts.forEach(product => {
        tableHTML += `<td>${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</td>`;
    });
    
    tableHTML += `
                </tr>
                <tr>
                    <td><strong>Screen Size</strong></td>
    `;
    
    comparisonProducts.forEach(product => {
        tableHTML += `<td>${product.screen}"</td>`;
    });
    
    tableHTML += `
                </tr>
                <tr>
                    <td><strong>Storage Options</strong></td>
    `;
    
    comparisonProducts.forEach(product => {
        tableHTML += `<td>${product.storage.split(',').map(s => s + 'GB').join(', ')}</td>`;
    });
    
    tableHTML += `
                </tr>
                <tr>
                    <td><strong>Actions</strong></td>
    `;
    
    comparisonProducts.forEach(product => {
        tableHTML += `
            <td class="comparison-product">
                <button onclick="buy('${product.name}')" class="btn-primary">Add to Cart</button>
            </td>
        `;
    });
    
    tableHTML += `
            </tbody>
        </table>
    `;
    
    content.innerHTML = tableHTML;
    modal.classList.add('active');
}

// Close comparison modal
function closeComparison() {
    const modal = document.getElementById('comparisonModal');
    modal.classList.remove('active');
}

// Compare products (alias for openComparison)
function compareProducts() {
    openComparison();
}

// Image Zoom System
let currentZoom = 1;
let isDragging = false;
let startX, startY, scrollLeft, scrollTop;

// Open image zoom modal
function openImageZoom(imageSrc, title) {
    const modal = document.getElementById('zoomModal');
    const zoomImage = document.getElementById('zoomImage');
    const zoomTitle = document.getElementById('zoomTitle');
    
    zoomImage.src = imageSrc;
    zoomTitle.textContent = title;
    modal.classList.add('active');
    resetZoom();
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', handleZoomKeyboard);
}

// Close image zoom modal
function closeImageZoom() {
    const modal = document.getElementById('zoomModal');
    modal.classList.remove('active');
    document.removeEventListener('keydown', handleZoomKeyboard);
    resetZoom();
}

// Zoom in
function zoomIn() {
    currentZoom = Math.min(currentZoom + 0.2, 3);
    updateZoom();
}

// Zoom out
function zoomOut() {
    currentZoom = Math.max(currentZoom - 0.2, 0.5);
    updateZoom();
}

// Reset zoom
function resetZoom() {
    currentZoom = 1;
    updateZoom();
}

// Update zoom transform
function updateZoom() {
    const zoomImage = document.getElementById('zoomImage');
    zoomImage.style.transform = `scale(${currentZoom})`;
}

// Handle keyboard shortcuts for zoom
function handleZoomKeyboard(e) {
    if (e.key === 'Escape') {
        closeImageZoom();
    } else if (e.key === '+' || e.key === '=') {
        zoomIn();
    } else if (e.key === '-' || e.key === '_') {
        zoomOut();
    } else if (e.key === '0') {
        resetZoom();
    }
}

// Initialize drag functionality for zoomed image
function initializeImageDrag() {
    const zoomImage = document.getElementById('zoomImage');
    const zoomBody = document.querySelector('.zoom-body');
    
    if (!zoomImage || !zoomBody) return;
    
    zoomImage.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.pageX - zoomBody.offsetLeft;
        startY = e.pageY - zoomBody.offsetTop;
        scrollLeft = zoomBody.scrollLeft;
        scrollTop = zoomBody.scrollTop;
        zoomImage.style.cursor = 'grabbing';
    });
    
    zoomImage.addEventListener('mouseleave', () => {
        isDragging = false;
        zoomImage.style.cursor = 'grab';
    });
    
    zoomImage.addEventListener('mouseup', () => {
        isDragging = false;
        zoomImage.style.cursor = 'grab';
    });
    
    zoomImage.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - zoomBody.offsetLeft;
        const y = e.pageY - zoomBody.offsetTop;
        const walkX = (x - startX) * 1.5;
        const walkY = (y - startY) * 1.5;
        zoomBody.scrollLeft = scrollLeft - walkX;
        zoomBody.scrollTop = scrollTop - walkY;
    });
    
    // Mouse wheel zoom
    zoomImage.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (e.deltaY < 0) {
            zoomIn();
        } else {
            zoomOut();
        }
    });
}

// Initialize filtering system when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializePriceSliders();
    initializeImageDrag();
    
    // Add CSS for filter results
    const style = document.createElement('style');
    style.textContent = `
        .filter-results {
            text-align: center;
            padding: 1rem;
            margin: 1rem 0;
            font-size: 1.1rem;
            font-weight: 500;
        }
    `;
    document.head.appendChild(style);
});
