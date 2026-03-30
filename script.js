// Product Data
const products = [
    { id: 1, name: "Minimalist Cotton Tee", price: "$45.00", image: "#f1f1f1" },
    { id: 2, name: "Ceramic Coffee Mug", price: "$28.00", image: "#e9e9e9" },
    { id: 3, name: "Linen Tote Bag", price: "$35.00", image: "#dfdfdf" },
    { id: 4, name: "Leather Card Holder", price: "$60.00", image: "#d4d4d4" },
];

// State
let cartCount = 0;

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartCountDisplay = document.querySelector('.cart-count');
const toast = document.getElementById('toast');

// Initialize Products
function initProducts() {
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img" style="background-color: ${product.image}">
                <div class="add-to-cart-overlay" onclick="addToCart()">Add to Cart</div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">${product.price}</p>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Add to Cart Logic
function addToCart() {
    cartCount++;
    updateCartUI();
    showToast();
}

function updateCartUI() {
    cartCountDisplay.textContent = cartCount;
    // Simple pulse animation
    cartCountDisplay.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartCountDisplay.style.transform = 'scale(1)';
    }, 200);
}

// Toast Notification
function showToast() {
    toast.style.display = 'block';
    setTimeout(() => {
        toast.style.display = 'none';
    }, 2000);
}

// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Run init
document.addEventListener('DOMContentLoaded', initProducts);