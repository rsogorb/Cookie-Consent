const banner = document.getElementById('cookie-banner');
const acceptBtn = document.getElementById('accept-cookies');
const closeBtn = document.getElementById('close-cookie');

window.onload = () => {
    const hasAccepted = localStorage.getItem('cookiesAccepted');

    if (!hasAccepted) {
        banner.style.display = 'block';
    }
};

acceptBtn.addEventListener('click', () => {
    localStorage.setItem('cookiesAccepted', 'true');
    banner.style.display = 'none';
});

closeBtn.addEventListener('click', () => {
    banner.style.display = 'none';
});