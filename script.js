// Плавный скролл к верху
const scrollBtn = document.getElementById('scrollTopBtn');

scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Клик по иконкам контактов меняет цвет
const contactIcons = document.querySelectorAll('.contacts-icons img');

contactIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        icon.style.filter = 'hue-rotate(90deg)';
    });
});
