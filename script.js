// Sample product data
const products = [
    {
        id: 1,
        name: "Classic White T-Shirt",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop&q=60",
        category: "men"
    },
    {
        id: 2,
        name: "Summer Dress",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=60",
        category: "women"
    },
    {
        id: 3,
        name: "Leather Watch",
        price: 99.99,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&auto=format&fit=crop&q=60",
        category: "accessories"
    },
    {
        id: 4,
        name: "Denim Jacket",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=60",
        category: "men"
    },
    {
        id: 5,
        name: "Floral Blouse",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&auto=format&fit=crop&q=60",
        category: "women"
    },
    {
        id: 6,
        name: "Designer Sunglasses",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&auto=format&fit=crop&q=60",
        category: "accessories"
    },
    {
        id: 7,
        name: "Slim Fit Jeans",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&auto=format&fit=crop&q=60",
        category: "men"
    },
    {
        id: 8,
        name: "Knit Sweater",
        price: 45.99,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=60",
        category: "women"
    },
    {
        id: 9,
        name: "Leather Belt",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=60",
        category: "accessories"
    },
    {
        id: 10,
        name: "Casual Hoodie",
        price: 54.99,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format&fit=crop&q=60",
        category: "men"
    },
    {
        id: 11,
        name: "Pleated Skirt",
        price: 42.99,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&auto=format&fit=crop&q=60",
        category: "women"
    },
    {
        id: 12,
        name: "Silver Necklace",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=60",
        category: "accessories"
    },
    {
        id: 13,
        name: "Formal Shirt",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=60",
        category: "men"
    },
    {
        id: 14,
        name: "Winter Coat",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&auto=format&fit=crop&q=60",
        category: "women"
    },
    {
        id: 15,
        name: "Leather Wallet",
        price: 44.99,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&auto=format&fit=crop&q=60",
        category: "accessories"
    }
];

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
});

// Dynamic Product Loading
function createProductCard(product) {
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">$${product.price}</p>
            <button class="cta-button add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
    `;
}

function loadProducts() {
    const productGrid = document.querySelector('.product-grid');
    productGrid.innerHTML = products.map(product => createProductCard(product)).join('');
}

// Cart functionality
let cart = [];

function addToCart(product) {
    cart.push(product);
    updateCartDisplay();
    showNotification('Item added to cart!');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
    showNotification('Item removed from cart!');
}

function updateCartDisplay() {
    const cartItems = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total');
    const cartIcon = document.querySelector('.cart-icon');
    
    // Update cart count
    cartIcon.setAttribute('data-count', cart.length);
    
    // Clear current items
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotal.textContent = 'Total: $0.00';
        return;
    }
    
    // Add items to cart
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})">
                <i class="fas fa-times"></i>
            </button>
        `;
        cartItems.appendChild(cartItem);
    });
    
    // Update total
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        // Here you would typically send the form data to a server
        showNotification('Message sent successfully!');
        this.reset();
    });
}

// Login Form Functionality
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        
        // Here you would typically send the login data to a server
        console.log('Login attempt:', { email, password });
        
        // Show success notification
        showNotification('Login successful!');
        
        // Redirect to home page after successful login
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

// Social Login Buttons
document.querySelectorAll('.social-button').forEach(button => {
    button.addEventListener('click', function() {
        const platform = this.classList.contains('google') ? 'Google' : 'Facebook';
        showNotification(`${platform} login clicked`);
    });
});

// Add click event listeners to "Add to Cart" buttons
document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            const product = {
                name: productCard.querySelector('h3').textContent,
                price: parseFloat(productCard.querySelector('.price').textContent.replace('$', '')),
                image: productCard.querySelector('img').src
            };
            addToCart(product);
        });
    });
    
    // Initialize cart display
    updateCartDisplay();
    
    // Add checkout functionality
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('Your cart is empty!', 'error');
                return;
            }
            showNotification('Proceeding to checkout...');
            // Here you would typically redirect to a checkout page
            // window.location.href = 'checkout.html';
        });
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();

    // Add notification styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background-color: #1a1a1a;
            color: #e0e0e0;
            padding: 1rem 2rem;
            border-radius: 5px;
            animation: slideIn 0.3s ease-out;
            z-index: 1000;
            border: 2px solid #9b4dca;
            box-shadow: 0 2px 10px rgba(155, 77, 202, 0.2);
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

        .fa-shopping-cart[data-count]:after {
            content: attr(data-count);
            position: absolute;
            top: -8px;
            right: -8px;
            background-color: #9b4dca;
            color: #e0e0e0;
            border-radius: 50%;
            padding: 2px 6px;
            font-size: 12px;
            border: 2px solid #1a1a1a;
        }
    `;
    document.head.appendChild(style);
}); 