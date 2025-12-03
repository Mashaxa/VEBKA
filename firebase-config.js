// firebase-config.js
const firebaseConfig = {
  apiKey: "AIzaSyBWzy53pwETdZJEyB2_Shw5U2wt3H4wnoQ",
  authDomain: "mcs-store-2abd3.firebaseapp.com",
  projectId: "mcs-store-2abd3",
  storageBucket: "mcs-store-2abd3.firebasestorage.app",
  messagingSenderId: "993672765401",
  appId: "1:993672765401:web:abfd7e503c87b34cba43c8",
  measurementId: "G-C6499NVTVR"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();

console.log('🔥 Firebase loaded');

// Простая функция для навигации
function updateNavigation(user) {
    const authLink = document.getElementById('auth-link');
    if (user) {
        authLink.textContent = 'Профиль';
        authLink.href = 'profile.html';
    } else {
        authLink.textContent = 'Регистрация';
        authLink.href = 'registration.html';
    }
    updateCartCounter();
}

// СУПЕР ПРОСТАЯ КОРЗИНА В LOCALSTORAGE
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Создаем УНИКАЛЬНЫЙ ID для каждого товара
    const productId = product.id + '-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    
    // Проверяем, есть ли уже такой товар (по имени и цене)
    const existingItem = cart.find(item => 
        item.name === product.name && 
        item.price === product.price
    );
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            id: productId, // Используем уникальный ID
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`"${product.name}" добавлен в корзину!`);
    updateCartCounter();
}

// Счетчик товаров в корзине
function updateCartCounter() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const basketLink = document.querySelector('a[href="basket.html"]');
    if (basketLink && totalItems > 0) {
        basketLink.innerHTML = `Корзина (${totalItems})`;
    } else if (basketLink) {
        basketLink.innerHTML = 'Корзина';
    }
}

// Получить корзину
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Удалить товар из корзины
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounter();
}

// Обновить количество
function updateQuantity(productId, change) {
    let cart = getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
        }
    }
    updateCartCounter();
}

// Очистить корзину
function clearCart() {
    localStorage.removeItem('cart');
    updateCartCounter();
}

// Следим за авторизацией
auth.onAuthStateChanged((user) => {
    updateNavigation(user);
    updateCartCounter();
});

// Выход
function logout() {
    auth.signOut();
    alert('Вы вышли');
    window.location.href = 'index.html';
}