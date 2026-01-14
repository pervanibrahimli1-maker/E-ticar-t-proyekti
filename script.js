// Səbət sayğacı funksiyası
let count = 0;
const cartCountElement = document.getElementById('cart-count');

function addToCart() {
    count++;
    cartCountElement.innerText = count;
    
    // Vizual effekt üçün alert (istəyə bağlı)
    alert("Məhsul səbətə əlavə edildi!");
}

// Naviqasiya Paneli Skroll Effekti
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 8%';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.padding = '20px 8%';
        navbar.style.background = 'rgba(255, 255, 255, 0.8)';
    }
});

// Mobil Menyu Açılması (Sadə versiya)
const mobileMenuBtn = document.getElementById('mobile-menu');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    // Burada mobil menyu üçün animasiya və ya açılış kodu yazıla bilər
    alert("Mobil menyu klikləndi! (Burada yan menyu açıla bilər)");
});

// Məhsul kartlarına hover zamanı kiçik animasiya (JS ilə əlavə dəstək)
const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.borderColor = '#6366f1';
    });
    card.addEventListener('mouseleave', () => {
        card.style.borderColor = 'transparent';
    });
});