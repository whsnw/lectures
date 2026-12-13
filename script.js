// Ждем, пока страница загрузится
document.addEventListener("DOMContentLoaded", function() {

    // === 1. СОЗДАЕМ ИНДИКАТОР ПРОГРЕССА ===
    const progressContainer = document.createElement('div');
    progressContainer.className = 'progress-container';
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.id = 'myBar';
    progressContainer.appendChild(progressBar);
    document.body.appendChild(progressContainer);

    // === 2. СОЗДАЕМ КНОПКУ "НАВЕРХ" ===
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'backToTopBtn';
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.title = 'Наверх';
    document.body.appendChild(backToTopBtn);

    // === 3. ЛОГИКА СКРОЛЛА (Прогресс + Кнопка) ===
    window.onscroll = function() {
        // Прогресс-бар
        let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let scrolled = (winScroll / height) * 100;
        document.getElementById("myBar").style.width = scrolled + "%";

        // Кнопка наверх
        if (winScroll > 400) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    };

    // Клик по кнопке "Наверх"
    backToTopBtn.addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // === 4. ПЛАВНОЕ ПОЯВЛЕНИЕ БЛОКОВ ===
    // Выбираем все абзацы, заголовки, картинки и карточки на странице
    const faders = document.querySelectorAll('.lecture-article p, .lecture-article h2, .lecture-article h3, .lecture-article img, .module-card, .lecture-card');
    
    const appearOptions = { threshold: 0.1 };
    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            appearOnScroll.unobserve(entry.target); // Перестаем следить после появления
        });
    }, appearOptions);

    faders.forEach(fader => {
        fader.classList.add('fade-in');
        appearOnScroll.observe(fader);
    });

});