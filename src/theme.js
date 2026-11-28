// Theme toggling script for JiraFlow UI
// Attach to .theme-toggle button. Toggles 'data-theme' attribute on <html>.

(function(){
    const toggleBtn = document.querySelector('.theme-toggle');
    if (!toggleBtn) return;
    const saved = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    toggleBtn.textContent = saved === 'dark' ? 'Light Mode' : 'Dark Mode';
    toggleBtn.addEventListener('click', () => {
        const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        toggleBtn.textContent = newTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
    });
})();
