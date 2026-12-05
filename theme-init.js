// Applies the stored theme before the first paint. Classic script: the CSP allows 'self' scripts, not inline ones.
(function () {
  try {
    const theme = localStorage.getItem('vado.theme') ?? localStorage.getItem('curbline.theme');
    if (theme === 'light' || theme === 'dark') {
      document.documentElement.dataset.theme = theme;
    }
  } catch {
    // Storage can be blocked; the theme then follows the operating system.
  }
})();
