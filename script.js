const root = document.documentElement;
const toggle = document.getElementById('theme-toggle');

function applyTheme(light) {
    root.classList.toggle('light', light);
    toggle.setAttribute('aria-pressed', String(light));
}

applyTheme(root.classList.contains('light'));

document.getElementById('switch').addEventListener('click', () => {
    const light = !root.classList.contains('light');
    applyTheme(light);
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
});
