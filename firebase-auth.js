// firebase-auth.js
console.log('✅ firebase-auth.js загружен');

// Функция выхода из аккаунта
function logoutUser() {
    if (confirm('Вы уверены, что хотите выйти из аккаунта?')) {
        // Выход из Firebase
        firebase.auth().signOut()
            .then(() => {
                // Очищаем локальные данные
                localStorage.removeItem('cart');
                
                // Показываем сообщение
                alert('Вы успешно вышли из аккаунта');
                
                // Перенаправляем на главную
                window.location.href = 'index.html';
            })
            .catch((error) => {
                console.error('Ошибка при выходе:', error);
                alert('Ошибка при выходе: ' + error.message);
            });
    }
}

// Автоматическое обновление навигации
firebase.auth().onAuthStateChanged((user) => {
    console.log('Статус авторизации:', user ? 'Вошёл' : 'Не вошёл');
    
    const authLink = document.getElementById('auth-link');
    if (authLink) {
        if (user) {
            authLink.textContent = 'Профиль';
            authLink.href = 'profile.html';
        } else {
            authLink.textContent = 'Регистрация';
            authLink.href = 'registration.html';
        }
    }
});