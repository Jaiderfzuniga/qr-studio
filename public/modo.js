// Aplica el modo claro antes de pintar la página, para que no parpadee.
try { if (localStorage.getItem('qr-modo') === 'claro') document.documentElement.classList.add('claro'); } catch (e) {}
