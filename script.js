document.addEventListener("DOMContentLoaded", () => {
    // 1. localStorage
    const info = {
        os: navigator.platform,
        browser: navigator.userAgent
    };
    localStorage.setItem('systemInfo', JSON.stringify(info));

    const footerData = document.getElementById('storage-data');
    const stored = JSON.parse(localStorage.getItem('systemInfo'));
    if(footerData) footerData.textContent = `${stored.os} | ${stored.browser}`;

    // 2. API (Варіант 19)
    const commentsContainer = document.getElementById('comments-container');
    fetch('https://jsonplaceholder.typicode.com/posts/19/comments')
        .then(res => res.json())
        .then(data => {
            if(commentsContainer) {
                commentsContainer.innerHTML = '';
                data.forEach(c => {
                    const div = document.createElement('div');
                    div.className = 'comment-item';
                    div.innerHTML = `<p><strong>${c.email}</strong></p><p>${c.body}</p>`;
                    commentsContainer.appendChild(div);
                });
            }
        });

    // 3. Модальне вікно (60 сек)
    const modal = document.getElementById('feedback-modal');
    const closeBtn = document.querySelector('.close-button');

    setTimeout(() => {
        if(modal) modal.style.display = 'flex';
    }, 60000);

    if(closeBtn) closeBtn.onclick = () => modal.style.display = 'none';

    // 4. Перемикач теми
    const themeToggle = document.getElementById('theme-toggle');
    function applyAutoTheme() {
        const hour = new Date().getHours();
        // Денна тема: з 7:00 до 21:00 (видаляємо темну тему за замовчуванням)
        if (hour >= 7 && hour < 21) {
            document.body.classList.add('light-mode');
        } else {
            document.body.classList.remove('light-mode');
        }
    }

    if(themeToggle) {
        themeToggle.onclick = () => document.body.classList.toggle('light-mode');
    }
    
    applyAutoTheme();
});