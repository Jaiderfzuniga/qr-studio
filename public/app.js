/* QR Studio — generador de QR con temas */
(() => {
'use strict';

const $ = (id) => document.getElementById(id);
const W = 1200, H = 1500;
const CARD = { x: 170, y: 250, w: 860, h: 860 };
const QR_PAD = 60;

const FONTS = {
  'Montserrat': '900',
  'Press Start 2P': '400',
  'Orbitron': '900',
  'M PLUS Rounded 1c': '800',
  'Bangers': '400',
  'Inter': '600',
  'Playfair Display': 'italic 700',
  'Righteous': '400',
  'Poppins': '800',
  'Pacifico': '400',
  'Permanent Marker': '400',
  'Space Mono': '700',
  'Fredoka': '700',
  'Cinzel': '900',
  'Creepster': '400',
  'Audiowide': '400',
  'Cormorant Garamond': 'italic 600',
  'Great Vibes': '400',
  'Poiret One': '400',
};

const DOT_TYPES = [
  ['square', 'Cuadrado'], ['rounded', 'Redondeado'], ['dots', 'Puntos'],
  ['classy', 'Clásico'], ['classy-rounded', 'Clásico suave'], ['extra-rounded', 'Burbuja'],
];
const CORNER_TYPES = [['square', 'Cuadrada'], ['extra-rounded', 'Redonda'], ['dot', 'Círculo'], ['rounded', 'Suave']];

const MARCA = 'Mi marca';
const THEMES = [
  // ── Identidad «Escudo Digital» (papel, tinta, panel diagonal) ──
  { id: 'escudo', brand: 'escudo', name: 'Escudo Digital', tag: MARCA, font: 'Montserrat', title: 'Cuida tu negocio', sub: 'Escanea y conoce más', ghost: 'ESCUDO', stamp: ['SCAN', 'ME'],
    dots1: '#14131a', dots2: '#0b2a1e', grad: false, corner: '#0b7640', cornerDot: '#14131a', card: '#f6f4fb',
    dotType: 'rounded', cornerType: 'extra-rounded', bg1: '#0a0a0f', bg2: '#f6f4fb', textColor: '#ff5a1f', accent: '#14b866' },
  { id: 'papel', brand: 'papel', name: 'Papel', tag: MARCA, font: 'Montserrat', title: 'Escanéame', sub: 'Cuida lo que has construido', ghost: 'QR',
    dots1: '#0a0a0d', dots2: '#0a0a0d', grad: false, corner: '#0a0a0d', cornerDot: '#ff5a1f', card: '#ffffff',
    dotType: 'square', cornerType: 'extra-rounded', bg1: '#efedf4', bg2: '#0a0a0d', textColor: '#0a0a0d', accent: '#ff5a1f' },
  { id: 'diagonal', brand: 'diagonal', name: 'Panel diagonal', tag: MARCA, font: 'Montserrat', title: 'Escanea aquí', sub: 'Tu negocio, a un toque', ghost: 'SCAN', stamp: ['QR', '→'],
    dots1: '#14131a', dots2: '#14131a', grad: false, corner: '#c63d0c', cornerDot: '#14131a', card: '#ffffff',
    dotType: 'classy-rounded', cornerType: 'extra-rounded', bg1: '#0a0a0f', bg2: '#f6f4fb', textColor: '#f6f4fb', accent: '#ff5a1f' },
  { id: 'identificar', brand: 'funcion', name: 'Identificar', tag: MARCA, font: 'Montserrat', title: 'Identificar', sub: 'Conoce tus riesgos', ghost: 'IDENTIFICAR', stamp: ['SCAN', 'ME'],
    dots1: '#0b3d24', dots2: '#0b3d24', grad: false, corner: '#0b7640', cornerDot: '#0b3d24', card: '#f6f4fb',
    dotType: 'rounded', cornerType: 'extra-rounded', bg1: '#0a0a0f', bg2: '#14b866', textColor: '#3fe09a', accent: '#14b866' },
  { id: 'proteger', brand: 'funcion', name: 'Proteger', tag: MARCA, font: 'Montserrat', title: 'Proteger', sub: 'Cuida tus datos', ghost: 'PROTEGER', stamp: ['SCAN', 'ME'],
    dots1: '#0b2a6b', dots2: '#0b2a6b', grad: false, corner: '#1f5fd6', cornerDot: '#0b2a6b', card: '#f6f4fb',
    dotType: 'rounded', cornerType: 'extra-rounded', bg1: '#0a0a0f', bg2: '#1f6bf0', textColor: '#7ab6ff', accent: '#1f6bf0' },
  { id: 'recuperar', brand: 'funcion', name: 'Recuperar', tag: MARCA, font: 'Montserrat', title: 'Recuperar', sub: 'Vuelve a funcionar', ghost: 'RECUPERAR', stamp: ['SCAN', 'ME'],
    dots1: '#4a1505', dots2: '#4a1505', grad: false, corner: '#bd3a0b', cornerDot: '#4a1505', card: '#f6f4fb',
    dotType: 'rounded', cornerType: 'extra-rounded', bg1: '#0a0a0f', bg2: '#ff5a1f', textColor: '#ff9a6e', accent: '#ff5a1f' },
  { id: 'holo', brand: 'holo', name: 'Holograma', tag: MARCA, font: 'Montserrat', title: 'Escaneo seguro', sub: 'Verificado ✓', ghost: '',
    dots1: '#062a33', dots2: '#062a33', grad: false, corner: '#0891b2', cornerDot: '#062a33', card: '#e9fbff',
    dotType: 'square', cornerType: 'square', bg1: '#05070d', bg2: '#22d3ee', textColor: '#22d3ee', accent: '#22d3ee' },
  // ── Elegantes ──
  { id: 'marmol', eleg: 'marmol', name: 'Mármol y oro', tag: 'Elegante', font: 'Cormorant Garamond', title: 'Bienvenidos', sub: 'ESCANEA PARA VER EL MENÚ',
    dots1: '#1d1d1f', dots2: '#3a3226', grad: true, corner: '#94712c', cornerDot: '#1d1d1f', card: '#ffffff',
    dotType: 'classy-rounded', cornerType: 'extra-rounded', bg1: '#f7f5f2', bg2: '#e9e5df', textColor: '#9a7630', accent: '#c9a45c' },
  { id: 'noir', eleg: 'noir', name: 'Noir de lujo', tag: 'Elegante', font: 'Poiret One', title: 'GRAN GALA', sub: 'INVITACIÓN EXCLUSIVA',
    dots1: '#111111', dots2: '#3d2f12', grad: true, corner: '#8f6d16', cornerDot: '#111111', card: '#fbf8f1',
    dotType: 'rounded', cornerType: 'extra-rounded', bg1: '#08080a', bg2: '#1d1c22', textColor: '#e2c272', accent: '#c9a24c' },
  { id: 'rosegold', eleg: 'rose', name: 'Oro rosa', tag: 'Elegante', font: 'Great Vibes', title: 'Nuestra Boda', sub: 'CONFIRMA TU ASISTENCIA',
    dots1: '#4a2a2e', dots2: '#7a3e48', grad: true, corner: '#a35b66', cornerDot: '#4a2a2e', card: '#fffaf8',
    dotType: 'dots', cornerType: 'extra-rounded', bg1: '#fbeee9', bg2: '#efd2ca', textColor: '#b06a74', accent: '#d4a59a' },
  { id: 'esmeralda', eleg: 'esmeralda', name: 'Esmeralda', tag: 'Elegante', font: 'Playfair Display', title: 'Reserva Privada', sub: 'ESCANEA PARA RESERVAR',
    dots1: '#0b2a20', dots2: '#14523e', grad: true, corner: '#8a6a22', cornerDot: '#0b2a20', card: '#f7f3e8',
    dotType: 'classy-rounded', cornerType: 'extra-rounded', bg1: '#062019', bg2: '#0f4a39', textColor: '#e3c574', accent: '#c9a24c' },
  { id: 'botanico', eleg: 'botanico', name: 'Botánico', tag: 'Elegante', font: 'Cormorant Garamond', title: 'Save the Date', sub: 'ESCANEA LOS DETALLES',
    dots1: '#2f3a2a', dots2: '#4b5a3e', grad: true, corner: '#5f6e4e', cornerDot: '#2f3a2a', card: '#ffffff',
    dotType: 'rounded', cornerType: 'extra-rounded', bg1: '#f6f1e7', bg2: '#ece4d3', textColor: '#56654a', accent: '#93a07f' },
  { id: 'artdeco', eleg: 'deco', name: 'Art Déco', tag: 'Elegante', font: 'Poiret One', title: 'NOCHE DE GALA', sub: 'ESCANEA TU ENTRADA',
    dots1: '#0f1b33', dots2: '#0f1b33', grad: false, corner: '#8f6d1e', cornerDot: '#0f1b33', card: '#fdfaf2',
    dotType: 'square', cornerType: 'square', bg1: '#0f1b33', bg2: '#172a4d', textColor: '#e0bf6a', accent: '#c9a24c' },
  // ── Temas libres ──
  { id: 'neon', name: 'Gamer Neon', tag: 'Juego', font: 'Press Start 2P', title: 'PLAYER 1', sub: 'ESCANEA PARA JUGAR',
    dots1: '#2b0a6b', dots2: '#0a5bd6', grad: true, corner: '#d4138f', cornerDot: '#0a5bd6', card: '#ffffff',
    dotType: 'square', cornerType: 'square', bg1: '#0b0614', bg2: '#25093f', textColor: '#00f0ff', accent: '#ff2ec4' },
  { id: 'pixel', name: '8-Bit Retro', tag: 'Juego', font: 'Press Start 2P', title: 'LEVEL UP!', sub: 'INSERT COIN',
    dots1: '#0f380f', dots2: '#306230', grad: false, corner: '#0f380f', cornerDot: '#0f380f', card: '#e0f8cf',
    dotType: 'square', cornerType: 'square', bg1: '#8bac0f', bg2: '#9bbc0f', textColor: '#0f380f', accent: '#306230' },
  { id: 'sakura', name: 'Anime Sakura', tag: 'Anime', font: 'M PLUS Rounded 1c', title: '¡Escanéame!', sub: 'よろしくね ♡',
    dots1: '#ff3d8b', dots2: '#7b3dff', grad: true, corner: '#ff3d8b', cornerDot: '#7b3dff', card: '#ffffff',
    dotType: 'dots', cornerType: 'extra-rounded', bg1: '#ffe1ef', bg2: '#e3d9ff', textColor: '#ff3d8b', accent: '#7b3dff' },
  { id: 'manga', name: 'Manga Shonen', tag: 'Anime', font: 'Bangers', title: '¡ESCANEA YA!', sub: 'CAPÍTULO 01',
    dots1: '#111111', dots2: '#111111', grad: false, corner: '#111111', cornerDot: '#e60012', card: '#ffffff',
    dotType: 'classy', cornerType: 'square', bg1: '#ffffff', bg2: '#ffffff', textColor: '#111111', accent: '#e60012' },
  { id: 'minimal', name: 'Minimalista', tag: 'Minimal', font: 'Inter', title: 'scan me', sub: '{enlace}',
    dots1: '#141414', dots2: '#141414', grad: false, corner: '#141414', cornerDot: '#141414', card: '#ffffff',
    dotType: 'rounded', cornerType: 'extra-rounded', bg1: '#f3f2ee', bg2: '#f3f2ee', textColor: '#141414', accent: '#9a978e' },
  { id: 'cyber', name: 'Cyberpunk', tag: 'Futurista', font: 'Orbitron', title: 'SCAN_ME', sub: '// ACCESO CONCEDIDO',
    dots1: '#0a0a0a', dots2: '#0a0a0a', grad: false, corner: '#0a0a0a', cornerDot: '#ff003c', card: '#ffffff',
    dotType: 'square', cornerType: 'square', bg1: '#fcee0a', bg2: '#fcee0a', textColor: '#0a0a0a', accent: '#00d7e8' },
  { id: 'gold', name: 'Dorado clásico', tag: 'Elegante', font: 'Playfair Display', title: 'Bienvenidos', sub: 'ESCANEA LA INVITACIÓN',
    dots1: '#1c1405', dots2: '#5a4210', grad: true, corner: '#8f6d16', cornerDot: '#1c1405', card: '#fbf6ea',
    dotType: 'classy-rounded', cornerType: 'extra-rounded', bg1: '#0c0b09', bg2: '#231d13', textColor: '#d8b45a', accent: '#d8b45a' },
  { id: 'vapor', name: 'Vaporwave', tag: 'Retro', font: 'Righteous', title: 'AESTHETIC', sub: 'ＳＣＡＮ　ＭＥ',
    dots1: '#3b0a6e', dots2: '#c2187a', grad: true, corner: '#c2187a', cornerDot: '#3b0a6e', card: '#ffffff',
    dotType: 'rounded', cornerType: 'extra-rounded', bg1: '#1b0b3a', bg2: '#ff6ec7', textColor: '#ffffff', accent: '#00f0ff' },
  { id: 'kawaii', name: 'Kawaii Pastel', tag: 'Anime', font: 'Fredoka', title: 'Kawaii~', sub: '(◕‿◕) escanéame',
    dots1: '#5b4bd1', dots2: '#ff5fa8', grad: true, corner: '#5b4bd1', cornerDot: '#ff5fa8', card: '#ffffff',
    dotType: 'extra-rounded', cornerType: 'extra-rounded', bg1: '#c9ecff', bg2: '#ffe2f2', textColor: '#5b4bd1', accent: '#ff5fa8' },
  { id: 'rpg', name: 'Fantasía RPG', tag: 'Juego', font: 'Cinzel', title: 'NUEVA MISIÓN', sub: '✦ Escanea para comenzar ✦',
    dots1: '#3b2412', dots2: '#6b3e1f', grad: true, corner: '#3b2412', cornerDot: '#8b1e1e', card: '#f6ecd2',
    dotType: 'classy', cornerType: 'rounded', bg1: '#e9d8a6', bg2: '#b98c4f', textColor: '#4a230a', accent: '#8b1e1e' },
  { id: 'terror', name: 'Terror', tag: 'Halloween', font: 'Creepster', title: 'NO ME ESCANEES', sub: '...si te atreves',
    dots1: '#120303', dots2: '#4a0808', grad: true, corner: '#6e0000', cornerDot: '#120303', card: '#f1ece2',
    dotType: 'classy-rounded', cornerType: 'extra-rounded', bg1: '#070707', bg2: '#2a0505', textColor: '#d40d0d', accent: '#ff7a00' },
  { id: 'graffiti', name: 'Graffiti', tag: 'Urbano', font: 'Permanent Marker', title: 'ESCANÉAME', sub: 'STREET CODE',
    dots1: '#111111', dots2: '#111111', grad: false, corner: '#111111', cornerDot: '#ff2d95', card: '#ffffff',
    dotType: 'rounded', cornerType: 'rounded', bg1: '#8c3b2a', bg2: '#5e2418', textColor: '#ffe600', accent: '#00e1ff' },
  { id: 'galaxy', name: 'Galaxia', tag: 'Espacio', font: 'Audiowide', title: 'GALAXIA', sub: 'ESCANEA Y DESPEGA',
    dots1: '#1a0b4a', dots2: '#2f5bff', grad: true, corner: '#6a2cff', cornerDot: '#1a0b4a', card: '#ffffff',
    dotType: 'dots', cornerType: 'dot', bg1: '#04021a', bg2: '#1b0c50', textColor: '#ffffff', accent: '#8ff0ff' },
  { id: 'matrix', name: 'Hacker', tag: 'Código', font: 'Space Mono', title: 'WAKE UP_', sub: '> escanea el código',
    dots1: '#002b0e', dots2: '#002b0e', grad: false, corner: '#00852e', cornerDot: '#002b0e', card: '#eafff0',
    dotType: 'square', cornerType: 'square', bg1: '#000000', bg2: '#001a07', textColor: '#00ff66', accent: '#00ff66' },
];

const COLOR_KEYS = ['dots1', 'dots2', 'corner', 'cornerDot', 'card', 'bg1', 'bg2', 'textColor', 'accent'];

const state = {
  tab: 'link', theme: THEMES[0], fileUrl: '', logo: null, logoImg: null,
  dotType: 'square', cornerType: 'square',
};

// ---------- utilidades ----------
function rng(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function lum(h) {
  return hexToRgb(h).map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; })
    .reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
}
function contrast(a, b) { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); }
function rgba(h, a) { const [r, g, b] = hexToRgb(h); return `rgba(${r},${g},${b},${a})`; }
function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function fontStr(family, size) { return `${FONTS[family] || '700'} ${size}px "${family}"`; }
function fitFont(ctx, text, family, size, maxW, spacing = 0) {
  let s = size;
  for (;;) {
    ctx.font = fontStr(family, s);
    const w = ctx.measureText(text).width + spacing * text.length;
    if (w <= maxW || s <= 14) return s;
    s -= 2;
  }
}
function setSpacing(ctx, px) { if ('letterSpacing' in ctx) ctx.letterSpacing = px + 'px'; }
function domainOf(s) { try { return new URL(s).hostname.replace(/^www\./, ''); } catch { return ''; } }

// ---------- datos del QR ----------
function buildData() {
  switch (state.tab) {
    case 'link': {
      let v = $('link').value.trim();
      if (v && !/^[a-z][a-z0-9+.-]*:/i.test(v) && v.includes('.')) v = 'https://' + v;
      return v;
    }
    case 'text': return $('text').value;
    case 'file': return state.fileUrl;
    case 'wifi': {
      const esc = (s) => s.replace(/([\\;,:"])/g, '\\$1');
      const ssid = $('ssid').value; if (!ssid) return '';
      const sec = $('wsec').value;
      return `WIFI:T:${sec};S:${esc(ssid)};${sec === 'nopass' ? '' : `P:${esc($('wpass').value)};`};`;
    }
    case 'wa': {
      const n = $('waNum').value.replace(/\D/g, ''); if (!n) return '';
      const m = $('waMsg').value.trim();
      return `https://wa.me/${n}${m ? '?text=' + encodeURIComponent(m) : ''}`;
    }
    case 'vcard': {
      // vCard 3.0: el teléfono ofrece guardar el contacto
      const v = (id) => $(id).value.trim();
      const esc = (s) => s.replace(/([\\;,])/g, '\\$1').replace(/\r?\n/g, '\\n');
      const nom = v('vcNom'), ape = v('vcApe'), org = v('vcOrg');
      if (!nom && !ape && !org) return '';
      let web = v('vcWeb'); if (web && !/^[a-z][a-z0-9+.-]*:/i.test(web)) web = 'https://' + web;
      const L = ['BEGIN:VCARD', 'VERSION:3.0', `N:${esc(ape)};${esc(nom)};;;`, `FN:${esc([nom, ape].filter(Boolean).join(' ') || org)}`];
      if (org) L.push('ORG:' + esc(org));
      if (v('vcCargo')) L.push('TITLE:' + esc(v('vcCargo')));
      if (v('vcTel')) L.push('TEL;TYPE=CELL:' + v('vcTel').replace(/[^\d+]/g, ''));
      if (v('vcMail')) L.push('EMAIL:' + esc(v('vcMail')));
      if (web) L.push('URL:' + esc(web));
      if (v('vcDir')) L.push('ADR;TYPE=WORK:;;' + esc(v('vcDir')) + ';;;;');
      L.push('END:VCARD');
      return L.join('\n');
    }
    case 'mail': {
      const to = $('mlTo').value.trim(); if (!to) return '';
      const q = [['subject', $('mlSub').value.trim()], ['body', $('mlBody').value.trim()]]
        .filter(([, x]) => x).map(([k, x]) => k + '=' + encodeURIComponent(x)).join('&');
      return `mailto:${to}${q ? '?' + q : ''}`;
    }
    case 'sms': {
      const n = $('smsNum').value.replace(/[^\d+]/g, ''); if (!n) return '';
      return `SMSTO:${n}:${$('smsMsg').value.trim()}`;
    }
    case 'geo': {
      const q = $('geoQ').value.trim(); if (!q) return '';
      return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
    }
    case 'event': {
      const nom = $('evNom').value.trim(), ini = $('evIni').value; if (!nom || !ini) return '';
      // hora local "flotante" (sin zona): el calendario la toma tal cual en el teléfono
      const fmt = (d) => d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + 'T' +
        String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0') + '00';
      const a = new Date(ini), fin = $('evFin').value ? new Date($('evFin').value) : null;
      const b = fin && fin > a ? fin : new Date(a.getTime() + 3600e3);
      const esc = (s) => s.replace(/([\\;,])/g, '\\$1');
      const L = ['BEGIN:VEVENT', 'SUMMARY:' + esc(nom), 'DTSTART:' + fmt(a), 'DTEND:' + fmt(b)];
      if ($('evLugar').value.trim()) L.push('LOCATION:' + esc($('evLugar').value.trim()));
      L.push('END:VEVENT');
      return L.join('\n');
    }
  }
  return '';
}
// texto corto para «{enlace}» en el subtítulo (nunca la contraseña del WiFi ni el vCard crudo)
function dataLabel(data, placeholder) {
  if (!placeholder) {
    const t = {
      vcard: () => [$('vcNom').value, $('vcApe').value].join(' ').trim() || $('vcOrg').value.trim(),
      mail: () => $('mlTo').value.trim(), sms: () => $('smsNum').value.trim(), geo: () => $('geoQ').value.trim(),
      event: () => $('evNom').value.trim(), wifi: () => 'WiFi ' + $('ssid').value,
    }[state.tab];
    if (t) return t().slice(0, 40);
  }
  return domainOf(data) || data.slice(0, 40);
}

function opts() {
  const o = {};
  COLOR_KEYS.forEach((k) => (o[k] = $(k).value));
  o.grad = $('grad').checked; o.frame = $('frame').checked; o.deco = $('deco').checked;
  o.font = $('font').value; o.scale = +$('textScale').value;
  o.title = $('title').value; o.sub = $('sub').value;
  o.dotType = state.dotType; o.cornerType = state.cornerType;
  return o;
}

async function makeQR(data, o, size, type = 'canvas') {
  const cornerDot = { 'square': 'square', 'extra-rounded': 'dot', 'dot': 'dot', 'rounded': 'square' }[o.cornerType];
  const qr = new QRCodeStyling({
    width: size, height: size, type, data, margin: 0,
    // con logo hace falta la máxima corrección; con mucho contenido (p. ej. un contacto) se baja un nivel
    // para que los cuadritos salgan más grandes y se lea mejor
    qrOptions: { errorCorrectionLevel: state.logo ? 'H' : data.length > 120 ? 'M' : 'Q' },
    dotsOptions: o.grad
      ? { type: o.dotType, gradient: { type: 'linear', rotation: Math.PI / 4, colorStops: [{ offset: 0, color: o.dots1 }, { offset: 1, color: o.dots2 }] } }
      : { type: o.dotType, color: o.dots1 },
    cornersSquareOptions: { type: o.cornerType, color: o.corner },
    cornersDotOptions: { type: cornerDot, color: o.cornerDot },
    backgroundOptions: { color: o.card },
    image: state.logo || undefined,
    imageOptions: { hideBackgroundDots: true, imageSize: +$('logoSize').value, margin: 8, crossOrigin: 'anonymous' },
  });
  return qr;
}

// ---------- decoraciones por tema ----------
const DECO = {
  neon(ctx, o) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.bg1); g.addColorStop(1, o.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (!o.deco) return;
    // piso de rejilla
    ctx.save(); ctx.strokeStyle = rgba(o.accent, .35); ctx.lineWidth = 2;
    const hz = 1180;
    for (let i = 0; i < 14; i++) { const y = hz + (i * i) * 2.2; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (let i = -12; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * 30, hz); ctx.lineTo(W / 2 + i * 200, H); ctx.stroke(); }
    ctx.restore();
    // HUD
    ctx.font = fontStr('Press Start 2P', 22); ctx.fillStyle = o.accent; ctx.textAlign = 'left'; ctx.fillText('1UP  004200', 50, 64);
    ctx.textAlign = 'right'; ctx.fillStyle = o.textColor; ctx.fillText('HI-SCORE 999999', W - 50, 64);
    // mando
    const cy = 1400;
    ctx.fillStyle = o.textColor; ctx.shadowColor = o.textColor; ctx.shadowBlur = 18;
    ctx.fillRect(110, cy - 14, 90, 28); ctx.fillRect(141, cy - 45, 28, 90);
    ctx.fillStyle = o.accent; ctx.shadowColor = o.accent;
    ctx.beginPath(); ctx.arc(W - 190, cy + 12, 22, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(W - 130, cy - 18, 22, 0, 7); ctx.fill();
    ctx.shadowBlur = 0;
  },
  neonFront(ctx, o) {
    const { x, y, w, h } = CARD;
    ctx.save();
    ctx.shadowColor = o.textColor; ctx.shadowBlur = 40; ctx.strokeStyle = o.textColor; ctx.lineWidth = 6;
    ctx.strokeRect(x - 14, y - 14, w + 28, h + 28);
    ctx.shadowColor = o.accent; ctx.strokeStyle = o.accent; ctx.lineWidth = 4;
    const L = 70, d = 36;
    [[x - d, y - d, 1, 1], [x + w + d, y - d, -1, 1], [x - d, y + h + d, 1, -1], [x + w + d, y + h + d, -1, -1]].forEach(([cx, cy, sx, sy]) => {
      ctx.beginPath(); ctx.moveTo(cx + sx * L, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + sy * L); ctx.stroke();
    });
    ctx.restore();
    if (o.deco) { ctx.fillStyle = 'rgba(255,255,255,0.035)'; for (let yy = 0; yy < H; yy += 6) ctx.fillRect(0, yy, W, 2); }
  },
  neonText(ctx, o, t, s) {
    textBlock(ctx, o, t, 150, 64, { fill: o.textColor, glow: o.textColor });
    textBlock(ctx, o, s ? '▶ ' + s : '', 1230, 28, { fill: o.accent, glow: o.accent, font: o.font });
  },

  pixel(ctx, o) {
    ctx.fillStyle = o.bg2; ctx.fillRect(0, 0, W, H);
    if (o.deco) { ctx.fillStyle = rgba(o.bg1, .9); for (let yy = 0; yy < H; yy += 40) for (let xx = (yy / 40 % 2) * 20; xx < W; xx += 40) ctx.fillRect(xx, yy, 20, 20); }
    const { x, y, w, h } = CARD;
    pixelRect(ctx, x - 36, y - 36, w + 72, h + 72, 18, o.textColor);
    pixelRect(ctx, x - 18, y - 18, w + 36, h + 36, 18, o.accent);
  },
  pixelFront(ctx, o) {
    if (!o.deco) return;
    const heart = ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'];
    const px = 12, hw = 7 * px, gap = 34, n = 3, total = n * hw + (n - 1) * gap;
    for (let k = 0; k < n; k++) {
      const ox = (W - total) / 2 + k * (hw + gap), oy = 1350;
      heart.forEach((row, r) => [...row].forEach((c, ci) => { if (c === '1') { ctx.fillStyle = k < 2 ? o.textColor : o.accent; ctx.fillRect(ox + ci * px, oy + r * px, px, px); } }));
    }
  },
  pixelText(ctx, o, t, s) {
    textBlock(ctx, o, t, 150, 60, { fill: o.textColor, hard: [6, 6, o.accent] });
    textBlock(ctx, o, s, 1240, 30, { fill: o.textColor });
  },

  sakura(ctx, o) {
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, o.bg1); g.addColorStop(1, o.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (!o.deco) return;
    const r = rng(7);
    for (let i = 0; i < 14; i++) { ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(r() * W, r() * H, 20 + r() * 70, 0, 7); ctx.fill(); }
    for (let i = 0; i < 34; i++) petal(ctx, r() * W, r() * H, 18 + r() * 22, r() * 6.3, i % 3 ? rgba(o.textColor, .45 + r() * .4) : '#ffc4dc');
  },
  sakuraCard(ctx, o) {
    const { x, y, w, h } = CARD;
    ctx.save(); ctx.shadowColor = rgba(o.textColor, .3); ctx.shadowBlur = 50; ctx.shadowOffsetY = 22;
    rr(ctx, x - 20, y - 20, w + 40, h + 40, 56); ctx.fillStyle = o.card; ctx.fill(); ctx.restore();
    ctx.save(); ctx.setLineDash([18, 14]); ctx.lineWidth = 5; ctx.strokeStyle = rgba(o.accent, .55);
    rr(ctx, x - 6, y - 6, w + 12, h + 12, 44); ctx.stroke(); ctx.restore();
  },
  sakuraFront(ctx, o) {
    if (!o.deco) return;
    const r = rng(3);
    [[CARD.x - 40, CARD.y - 30, 34], [CARD.x + CARD.w + 30, CARD.y + 80, 24], [CARD.x + CARD.w + 10, CARD.y + CARD.h + 20, 40], [CARD.x - 30, CARD.y + CARD.h - 60, 22], [120, 1380, 26], [W - 140, 1340, 30]]
      .forEach(([sx, sy, s], i) => sparkle(ctx, sx, sy, s, i % 2 ? '#ffffff' : o.accent));
    for (let i = 0; i < 6; i++) petal(ctx, 80 + r() * (W - 160), 1300 + r() * 160, 22, r() * 6, rgba(o.textColor, .7));
  },
  sakuraText(ctx, o, t, s) {
    textBlock(ctx, o, t, 150, 92, { fill: o.textColor, stroke: ['#ffffff', 18], soft: rgba(o.accent, .35) });
    if (s) {
      ctx.font = fontStr(o.font, 40 * o.scale); const tw = ctx.measureText(s).width;
      rr(ctx, (W - tw) / 2 - 34, 1196, tw + 68, 76, 38); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill();
      textBlock(ctx, o, s, 1236, 40, { fill: o.accent });
    }
  },

  manga(ctx, o) {
    ctx.fillStyle = o.bg1; ctx.fillRect(0, 0, W, H);
    if (!o.deco) return;
    const r = rng(11), cx = W / 2, cy = CARD.y + CARD.h / 2;
    ctx.fillStyle = '#111';
    for (let i = 0; i < 150; i++) {
      const a = r() * Math.PI * 2, wdt = .004 + r() * .012, r0 = 560 + r() * 160;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a - wdt) * 1400, cy + Math.sin(a - wdt) * 1400);
      ctx.lineTo(cx + Math.cos(a + wdt) * 1400, cy + Math.sin(a + wdt) * 1400); ctx.fill();
    }
    // tramado
    for (const [ox, oy] of [[0, H], [W, 0]]) {
      for (let yy = 0; yy < H; yy += 22) for (let xx = 0; xx < W; xx += 22) {
        const d = Math.hypot(xx - ox, yy - oy), rad = Math.max(0, 9 - d / 45);
        if (rad > .5) { ctx.fillStyle = o.accent; ctx.beginPath(); ctx.arc(xx, yy, rad, 0, 7); ctx.fill(); }
      }
    }
  },
  mangaCard(ctx, o) {
    const { x, y, w, h } = CARD, b = 24;
    ctx.fillStyle = '#111'; ctx.fillRect(x - b + 20, y - b + 20, w + b * 2, h + b * 2);
    ctx.fillStyle = '#111'; ctx.fillRect(x - b, y - b, w + b * 2, h + b * 2);
    ctx.fillStyle = o.card; ctx.fillRect(x - b + 10, y - b + 10, w + b * 2 - 20, h + b * 2 - 20);
  },
  mangaFront(ctx, o) {
    if (!o.deco) return;
    ctx.save(); ctx.translate(W - 170, 1370); ctx.rotate(-.18);
    ctx.font = fontStr('M PLUS Rounded 1c', 110); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 16; ctx.strokeStyle = '#fff'; ctx.lineJoin = 'round'; ctx.strokeText('ドン', 0, 0);
    ctx.fillStyle = o.accent; ctx.fillText('ドン', 0, 0); ctx.restore();
  },
  mangaText(ctx, o, t, s) {
    if (t) { burst(ctx, W / 2, 150, 470, 112, 26); }
    textBlock(ctx, o, t, 154, 100, { fill: o.textColor, spacing: 4 });
    if (s) {
      ctx.font = fontStr(o.font, 46 * o.scale); setSpacing(ctx, 3); const tw = ctx.measureText(s).width; setSpacing(ctx, 0);
      ctx.fillStyle = '#111'; ctx.fillRect(130, 1196, tw + 60, 80);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; setSpacing(ctx, 3); ctx.fillText(s, 160, 1238); setSpacing(ctx, 0);
    }
  },

  minimal(ctx, o) {
    ctx.fillStyle = o.bg1; ctx.fillRect(0, 0, W, H);
  },
  minimalCard(ctx, o) {
    const { x, y, w, h } = CARD;
    rr(ctx, x - 24, y - 24, w + 48, h + 48, 36); ctx.fillStyle = o.card; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(0,0,0,.08)'; ctx.stroke();
  },
  minimalFront(ctx, o) {
    if (!o.deco) return;
    ctx.fillStyle = o.accent; ctx.fillRect(W / 2 - 30, 1360, 60, 3);
  },
  minimalText(ctx, o, t, s) {
    textBlock(ctx, o, t, 150, 60, { fill: o.textColor, spacing: 8 });
    textBlock(ctx, o, s, 1240, 32, { fill: o.accent, spacing: 2 });
  },

  cyber(ctx, o) {
    ctx.fillStyle = o.bg1; ctx.fillRect(0, 0, W, H);
    if (!o.deco) return;
    ctx.save(); ctx.fillStyle = '#0a0a0a';
    for (const yy of [0, H - 46]) { ctx.save(); ctx.beginPath(); ctx.rect(0, yy, W, 46); ctx.clip();
      for (let xx = -60; xx < W + 60; xx += 60) { ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 30, yy); ctx.lineTo(xx - 16, yy + 46); ctx.lineTo(xx - 46, yy + 46); ctx.fill(); }
      ctx.restore(); }
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.font = '700 20px "Space Mono"';
    for (let yy = 120; yy < H - 60; yy += 70) for (let xx = 40; xx < W; xx += 70) ctx.fillText('+', xx, yy);
    ctx.fillStyle = '#0a0a0a'; ctx.font = fontStr('Orbitron', 18); ctx.textAlign = 'left';
    ctx.fillText('ID:0x7F3A // NET.RUN', 50, 84); ctx.textAlign = 'right'; ctx.fillText('v2.077 ▮▮▮▯', W - 50, 84);
    ctx.textAlign = 'left'; ctx.fillText('SECTOR 09', 50, H - 70); ctx.textAlign = 'right'; ctx.fillText('[ OK ]', W - 50, H - 70);
    ctx.restore();
  },
  cyberCard(ctx, o) {
    const { x, y, w, h } = CARD, b = 30, c = 60;
    const shape = (dx, dy, pad) => { const X = x - pad + dx, Y = y - pad + dy, Wd = w + pad * 2, Hd = h + pad * 2;
      ctx.beginPath(); ctx.moveTo(X + c, Y); ctx.lineTo(X + Wd, Y); ctx.lineTo(X + Wd, Y + Hd - c); ctx.lineTo(X + Wd - c, Y + Hd); ctx.lineTo(X, Y + Hd); ctx.lineTo(X, Y + c); ctx.closePath(); };
    shape(-18, 18, b); ctx.fillStyle = o.accent; ctx.fill();
    shape(0, 0, b); ctx.fillStyle = '#0a0a0a'; ctx.fill();
    shape(0, 0, b - 10); ctx.fillStyle = o.card; ctx.fill();
  },
  cyberText(ctx, o, t, s) {
    textBlock(ctx, o, t, 158, 84, { fill: o.textColor, glitch: [o.accent, o.cornerDot], spacing: 4 });
    if (s) {
      ctx.font = fontStr(o.font, 30 * o.scale); const tw = ctx.measureText(s).width;
      ctx.fillStyle = '#0a0a0a'; ctx.fillRect((W - tw) / 2 - 30, 1206, tw + 60, 64);
      textBlock(ctx, o, s, 1239, 30, { fill: o.bg1 });
    }
  },

  gold(ctx, o) {
    const g = ctx.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 900); g.addColorStop(0, o.bg2); g.addColorStop(1, o.bg1);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  },
  goldCard(ctx, o) {
    const { x, y, w, h } = CARD;
    rr(ctx, x - 26, y - 26, w + 52, h + 52, 16); ctx.fillStyle = o.card; ctx.fill();
    const gg = ctx.createLinearGradient(x, y, x + w, y + h); gg.addColorStop(0, '#f3dc8e'); gg.addColorStop(.5, o.accent); gg.addColorStop(1, '#8a6515');
    ctx.strokeStyle = gg; ctx.lineWidth = 6; rr(ctx, x - 12, y - 12, w + 24, h + 24, 10); ctx.stroke();
    ctx.lineWidth = 2; rr(ctx, x - 52, y - 52, w + 104, h + 104, 22); ctx.stroke();
  },
  goldFront(ctx, o) {
    if (!o.deco) return;
    const { x, y, w, h } = CARD, d = 52;
    ctx.fillStyle = o.accent;
    [[x - d, y - d], [x + w + d, y - d], [x - d, y + h + d], [x + w + d, y + h + d]].forEach(([cx, cy]) => diamond(ctx, cx, cy, 14));
    ctx.strokeStyle = o.accent; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 220, 1340); ctx.lineTo(W / 2 - 24, 1340); ctx.moveTo(W / 2 + 24, 1340); ctx.lineTo(W / 2 + 220, 1340); ctx.stroke();
    diamond(ctx, W / 2, 1340, 10);
  },
  goldText(ctx, o, t, s) {
    const gg = ctx.createLinearGradient(0, 90, 0, 210); gg.addColorStop(0, '#f6e3a1'); gg.addColorStop(1, o.textColor);
    textBlock(ctx, o, t, 140, 96, { fill: gg });
    textBlock(ctx, o, s, 1250, 28, { fill: o.accent, spacing: 8, font: 'Inter' });
  },

  vapor(ctx, o) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.bg1); g.addColorStop(.55, '#8a2be2'); g.addColorStop(1, o.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (!o.deco) return;
    const sy = 690, sr = 560;
    const sg = ctx.createLinearGradient(0, sy - sr, 0, sy + sr); sg.addColorStop(0, '#ffe66d'); sg.addColorStop(1, '#ff4fa3');
    ctx.save(); ctx.globalAlpha = .7; ctx.beginPath(); ctx.arc(W / 2, sy, sr, 0, 7); ctx.clip(); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(138,43,226,.55)';
    for (let i = 0; i < 9; i++) ctx.fillRect(0, sy + 40 + i * 52, W, 8 + i * 3);
    ctx.restore();
    const hz = 1180;
    ctx.fillStyle = 'rgba(20,4,40,.55)'; ctx.fillRect(0, hz, W, H - hz);
    ctx.strokeStyle = rgba(o.accent, .4); ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) { const yy = hz + i * i * 2.4; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
    for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * 26, hz); ctx.lineTo(W / 2 + i * 190, H); ctx.stroke(); }
  },
  vaporCard(ctx, o) {
    const { x, y, w, h } = CARD;
    ctx.save(); ctx.shadowColor = o.accent; ctx.shadowBlur = 50;
    rr(ctx, x - 24, y - 24, w + 48, h + 48, 40); ctx.fillStyle = o.card; ctx.fill(); ctx.restore();
  },
  vaporText(ctx, o, t, s) {
    textBlock(ctx, o, t, 150, 104, { fill: o.textColor, chroma: ['#ff4fa3', o.accent], spacing: 10 });
    textBlock(ctx, o, s, 1236, 40, { fill: o.textColor, glow: '#ff4fa3' });
  },

  // --- Kawaii pastel ---
  kawaii(ctx, o) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.bg1); g.addColorStop(1, o.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (!o.deco) return;
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    for (let yy = 30; yy < H; yy += 60) for (let xx = (yy / 60 % 2) * 30 + 20; xx < W; xx += 60) { ctx.beginPath(); ctx.arc(xx, yy, 6, 0, 7); ctx.fill(); }
    cloud(ctx, 150, 330, 1.1); cloud(ctx, W - 140, 560, .9); cloud(ctx, 170, 1000, .8); cloud(ctx, W - 170, 1180, 1);
  },
  kawaiiCard(ctx, o) {
    const { x, y, w, h } = CARD;
    ctx.save(); ctx.shadowColor = rgba(o.textColor, .25); ctx.shadowBlur = 0; ctx.shadowOffsetY = 18;
    rr(ctx, x - 30, y - 30, w + 60, h + 60, 70); ctx.fillStyle = o.accent; ctx.fill(); ctx.restore();
    rr(ctx, x - 16, y - 16, w + 32, h + 32, 58); ctx.fillStyle = o.card; ctx.fill();
  },
  kawaiiFront(ctx, o) {
    if (!o.deco) return;
    star5(ctx, CARD.x - 30, CARD.y - 20, 42, '#ffd23f');
    star5(ctx, CARD.x + CARD.w + 34, CARD.y + 140, 30, '#ffd23f');
    heart(ctx, CARD.x + CARD.w + 20, CARD.y + CARD.h + 10, 34, o.accent);
    heart(ctx, CARD.x - 24, CARD.y + CARD.h - 120, 24, o.textColor);
    // carita
    const cx = W / 2, cy = 1370;
    ctx.fillStyle = o.textColor; ctx.beginPath(); ctx.arc(cx - 40, cy, 10, 0, 7); ctx.arc(cx + 40, cy, 10, 0, 7); ctx.fill();
    ctx.strokeStyle = o.textColor; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx - 10, cy + 8, 10, 0, Math.PI); ctx.arc(cx + 10, cy + 8, 10, 0, Math.PI); ctx.stroke();
    ctx.fillStyle = rgba(o.accent, .45); ctx.beginPath(); ctx.ellipse(cx - 75, cy + 18, 20, 11, 0, 0, 7); ctx.ellipse(cx + 75, cy + 18, 20, 11, 0, 0, 7); ctx.fill();
  },
  kawaiiText(ctx, o, t, s) {
    textBlock(ctx, o, t, 150, 104, { fill: o.textColor, stroke: ['#ffffff', 20] });
    textBlock(ctx, o, s, 1236, 42, { fill: o.accent, stroke: ['#ffffff', 12] });
  },

  // --- Fantasía RPG ---
  rpg(ctx, o) {
    const g = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 950); g.addColorStop(0, o.bg1); g.addColorStop(1, o.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (!o.deco) return;
    const r = rng(21);
    for (let i = 0; i < 70; i++) { ctx.fillStyle = `rgba(90,50,10,${.03 + r() * .06})`; ctx.beginPath(); ctx.arc(r() * W, r() * H, 10 + r() * 60, 0, 7); ctx.fill(); }
    ctx.strokeStyle = o.textColor; ctx.lineWidth = 4; ctx.strokeRect(40, 40, W - 80, H - 80);
    ctx.lineWidth = 1.5; ctx.strokeRect(56, 56, W - 112, H - 112);
    ctx.fillStyle = o.textColor;
    [[48, 48], [W - 48, 48], [48, H - 48], [W - 48, H - 48]].forEach(([cx, cy]) => diamond(ctx, cx, cy, 16));
  },
  rpgCard(ctx, o) {
    const { x, y, w, h } = CARD;
    ctx.save(); ctx.shadowColor = 'rgba(60,30,5,.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
    ctx.fillStyle = o.card; ctx.fillRect(x - 24, y - 24, w + 48, h + 48); ctx.restore();
    ctx.strokeStyle = o.textColor; ctx.lineWidth = 6; ctx.strokeRect(x - 12, y - 12, w + 24, h + 24);
    ctx.lineWidth = 2; ctx.strokeRect(x - 22, y - 22, w + 44, h + 44);
  },
  rpgFront(ctx, o) {
    if (!o.deco) return;
    sword(ctx, W / 2 - 170, 1370, -0.6, o.textColor); sword(ctx, W / 2 + 170, 1370, 0.6, o.textColor);
    // sello de cera
    const cx = W / 2, cy = 1370;
    ctx.fillStyle = o.accent; ctx.beginPath();
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rad = i % 2 ? 58 : 64; ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); }
    ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 44, 0, 7); ctx.stroke();
    star5(ctx, cx, cy, 26, 'rgba(255,220,180,.85)');
  },
  rpgText(ctx, o, t, s) {
    textBlock(ctx, o, t, 150, 84, { fill: o.textColor, spacing: 6, hard: [3, 4, 'rgba(255,240,200,.6)'] });
    textBlock(ctx, o, s, 1238, 34, { fill: o.accent, spacing: 2 });
  },

  // --- Terror ---
  terror(ctx, o) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.bg1); g.addColorStop(1, o.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (!o.deco) return;
    const mx = W - 150, my = 1210;
    const mg = ctx.createRadialGradient(mx, my, 20, mx, my, 240); mg.addColorStop(0, 'rgba(255,240,200,.35)'); mg.addColorStop(1, 'rgba(255,240,200,0)');
    ctx.fillStyle = mg; ctx.fillRect(0, 900, W, 600);
    ctx.fillStyle = '#efe6c8'; ctx.beginPath(); ctx.arc(mx, my, 70, 0, 7); ctx.fill();
    ctx.fillStyle = '#1c0404'; ctx.beginPath(); ctx.arc(mx + 32, my - 16, 62, 0, 7); ctx.fill();
    // niebla
    const r = rng(13);
    for (let i = 0; i < 18; i++) { ctx.fillStyle = 'rgba(200,200,210,.05)'; ctx.beginPath(); ctx.ellipse(r() * W, 1150 + r() * 350, 220 + r() * 200, 50 + r() * 40, 0, 0, 7); ctx.fill(); }
    // rejas / lápidas
    ctx.fillStyle = '#000';
    for (let xx = 0; xx < W; xx += 46) { ctx.fillRect(xx, 1300, 10, 200); ctx.beginPath(); ctx.moveTo(xx - 6, 1300); ctx.lineTo(xx + 5, 1276); ctx.lineTo(xx + 16, 1300); ctx.fill(); }
    ctx.fillRect(0, 1340, W, 10);
  },
  terrorCard(ctx, o) {
    const { x, y, w, h } = CARD;
    ctx.save(); ctx.shadowColor = rgba(o.textColor, .6); ctx.shadowBlur = 60;
    rr(ctx, x - 22, y - 22, w + 44, h + 44, 18); ctx.fillStyle = o.card; ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#3a0000'; ctx.lineWidth = 8; rr(ctx, x - 22, y - 22, w + 44, h + 44, 18); ctx.stroke();
    drips(ctx, x - 22, y - 26, w + 44, o.textColor, 31, 1, 42);
  },
  terrorFront(ctx, o) {
    if (!o.deco) return;
    bat(ctx, 90, 330, .8); bat(ctx, 70, 620, .55); bat(ctx, W - 80, 470, .7); bat(ctx, 80, 1180, .8); bat(ctx, W - 300, 1300, .6);
  },
  terrorText(ctx, o, t, s) {
    textBlock(ctx, o, t, 140, 108, { fill: o.textColor, glow: '#ff0000', spacing: 3 });
    textBlock(ctx, o, s, 1232, 50, { fill: o.accent, glow: o.accent });
  },

  // --- Graffiti ---
  graffiti(ctx, o) {
    ctx.fillStyle = o.bg1; ctx.fillRect(0, 0, W, H);
    if (o.deco) {
      const r = rng(5);
      for (let yy = 0, row = 0; yy < H; yy += 56, row++) for (let xx = (row % 2) * -60; xx < W; xx += 120) {
        ctx.fillStyle = r() > .5 ? o.bg1 : o.bg2; ctx.fillRect(xx + 3, yy + 3, 114, 50);
        ctx.fillStyle = `rgba(0,0,0,${r() * .12})`; ctx.fillRect(xx + 3, yy + 3, 114, 50);
      }
      for (const [c, cx, cy, s] of [['#ff2d95', 160, 420, 150], [o.accent, W - 150, 860, 170], [o.textColor, 220, 1240, 130], ['#7cff4f', W - 200, 300, 110]]) splat(ctx, cx, cy, s, c, r);
    } else { ctx.fillStyle = o.bg2; ctx.fillRect(0, 0, W, H); }
  },
  graffitiCard(ctx, o) {
    const { x, y, w, h } = CARD;
    ctx.save(); ctx.translate(W / 2, y + h / 2); ctx.rotate(-.015); ctx.translate(-W / 2, -(y + h / 2));
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x - 14, y - 4, w + 40, h + 40);
    ctx.fillStyle = o.card; ctx.fillRect(x - 26, y - 26, w + 52, h + 52); ctx.restore();
  },
  graffitiFront(ctx, o) {
    if (!o.deco) return;
    const tape = (cx, cy, a) => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.fillStyle = 'rgba(235,225,190,.85)'; ctx.fillRect(-80, -22, 160, 44); ctx.restore(); };
    tape(CARD.x - 10, CARD.y - 10, -.75); tape(CARD.x + CARD.w + 10, CARD.y - 10, .75);
    tape(CARD.x - 10, CARD.y + CARD.h + 10, .75); tape(CARD.x + CARD.w + 10, CARD.y + CARD.h + 10, -.75);
  },
  graffitiText(ctx, o, t, s) {
    ctx.save(); ctx.translate(W / 2, 150); ctx.rotate(-.04); ctx.translate(-W / 2, -150);
    textBlock(ctx, o, t, 150, 110, { fill: o.textColor, stroke: ['#111', 18], hard: [8, 8, '#ff2d95'] });
    ctx.restore();
    if (o.deco && t) drips(ctx, W / 2 - 260, 196, 520, o.textColor, 9, 0.5, 60);
    textBlock(ctx, o, s, 1250, 52, { fill: o.accent, stroke: ['#111', 12] });
  },

  // --- Galaxia ---
  galaxy(ctx, o) {
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, o.bg1); g.addColorStop(1, o.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (!o.deco) return;
    for (const [cx, cy, rad, c] of [[250, 400, 500, 'rgba(160,60,255,.28)'], [W - 200, 1100, 520, 'rgba(0,180,255,.22)'], [W / 2, 700, 380, 'rgba(255,60,180,.14)']]) {
      const ng = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad); ng.addColorStop(0, c); ng.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ng; ctx.fillRect(0, 0, W, H);
    }
    const r = rng(42);
    for (let i = 0; i < 260; i++) { ctx.fillStyle = `rgba(255,255,255,${.3 + r() * .7})`; ctx.beginPath(); ctx.arc(r() * W, r() * H, r() * 2.4 + .4, 0, 7); ctx.fill(); }
    // planeta con anillo
    const px = 150, py = 1330;
    ctx.save(); ctx.translate(px, py); ctx.rotate(-.35);
    ctx.strokeStyle = 'rgba(255,210,150,.8)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, 0, 170, 40, 0, Math.PI, 0); ctx.stroke();
    const pg = ctx.createLinearGradient(-90, -90, 90, 90); pg.addColorStop(0, '#ffb86b'); pg.addColorStop(1, '#c2185b');
    ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(0, 0, 90, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, 170, 40, 0, 0, Math.PI); ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#cfd8ff'; ctx.beginPath(); ctx.arc(W - 150, 200, 40, 0, 7); ctx.fill();
  },
  galaxyCard(ctx, o) {
    const { x, y, w, h } = CARD;
    ctx.save(); ctx.shadowColor = o.accent; ctx.shadowBlur = 60;
    rr(ctx, x - 24, y - 24, w + 48, h + 48, 48); ctx.fillStyle = o.card; ctx.fill(); ctx.restore();
    ctx.strokeStyle = rgba(o.accent, .8); ctx.lineWidth = 3; rr(ctx, x - 40, y - 40, w + 80, h + 80, 60); ctx.stroke();
  },
  galaxyFront(ctx, o) {
    if (!o.deco) return;
    sparkle(ctx, CARD.x + CARD.w + 40, CARD.y - 30, 36, '#ffffff'); sparkle(ctx, CARD.x - 50, CARD.y + 200, 24, o.accent);
    // estrella fugaz
    const sg = ctx.createLinearGradient(W - 420, 1250, W - 140, 1390); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(1, '#fff');
    ctx.strokeStyle = sg; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(W - 420, 1250); ctx.lineTo(W - 140, 1390); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(W - 140, 1390, 8, 0, 7); ctx.fill();
  },
  galaxyText(ctx, o, t, s) {
    textBlock(ctx, o, t, 150, 96, { fill: o.textColor, glow: o.accent, spacing: 10 });
    textBlock(ctx, o, s, 1236, 34, { fill: o.accent, spacing: 6 });
  },

  // --- Hacker ---
  matrix(ctx, o) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.bg1); g.addColorStop(1, o.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (!o.deco) return;
    const r = rng(99), chars = 'アイウエオカキクケコサシスセソ0123456789ABCDEF<>/=';
    ctx.font = '700 26px "Space Mono", monospace'; ctx.textAlign = 'center';
    for (let xx = 18; xx < W; xx += 34) {
      const len = 8 + Math.floor(r() * 30), start = Math.floor(r() * 40) * 30 - 300;
      for (let k = 0; k < len; k++) {
        const yy = start + k * 32; if (yy < 0 || yy > H) continue;
        const head = k === len - 1;
        ctx.fillStyle = head ? '#d8ffe4' : rgba(o.accent, (k / len) * .55);
        ctx.fillText(chars[Math.floor(r() * chars.length)], xx, yy);
      }
    }
  },
  matrixCard(ctx, o) {
    const { x, y, w, h } = CARD;
    ctx.fillStyle = '#000'; ctx.fillRect(x - 40, y - 40, w + 80, h + 80);
    ctx.save(); ctx.shadowColor = o.accent; ctx.shadowBlur = 30; ctx.strokeStyle = o.accent; ctx.lineWidth = 4;
    ctx.strokeRect(x - 26, y - 26, w + 52, h + 52); ctx.restore();
    ctx.fillStyle = o.card; ctx.fillRect(x - 14, y - 14, w + 28, h + 28);
    ctx.fillStyle = o.accent; ctx.font = '700 22px "Space Mono"'; ctx.textAlign = 'left';
    ctx.fillText('root@qr:~$ ./scan --decode', x - 26, y - 56);
  },
  matrixText(ctx, o, t, s) {
    textBlock(ctx, o, t, 140, 92, { fill: o.textColor, glow: o.accent });
    textBlock(ctx, o, s ? s + ' █' : '', 1240, 36, { fill: o.textColor, glow: o.accent });
  },
};

// ---------- identidad «Escudo Digital» ----------
const SHIELD = new Path2D('M17 2 L31 7 V18 C31 27 25 33 17 36 C9 33 3 27 3 18 V7 Z');
const CHECK = new Path2D('M11 18.5 l4.5 4.5 8-9');
const PANEL_TOP = [1222, 1168]; // y del borde diagonal a la izquierda y a la derecha
function poly(ctx, pts, color) { ctx.beginPath(); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath(); ctx.fillStyle = color; ctx.fill(); }
function onColor(bg) { return lum(bg) > .4 ? '#14131a' : '#ffffff'; }

function shield(ctx, x, y, k, fill, stroke) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = fill; ctx.fill(SHIELD);
  ctx.lineWidth = 2.4; ctx.strokeStyle = stroke; ctx.stroke(SHIELD);
  ctx.lineWidth = 2.8; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(CHECK);
  ctx.restore();
}

const BRAND = {
  bg(ctx, o, th) {
    const light = lum(o.bg1) > .5;
    ctx.fillStyle = o.bg1; ctx.fillRect(0, 0, W, H);
    if (o.deco) {
      if (th.brand === 'papel') {
        const r = rng(8);
        for (let i = 0; i < 46; i++) {
          const cx = r() * W, cy = r() * H, s = 80 + r() * 220, n = 5 + Math.floor(r() * 3);
          ctx.beginPath();
          for (let k = 0; k < n; k++) { const a = k / n * 6.283 + r() * .5, d = s * (.5 + r() * .5); ctx.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); }
          ctx.closePath(); ctx.fillStyle = r() > .5 ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.035)'; ctx.fill();
        }
      }
      if (th.brand === 'holo') {
        const g = ctx.createRadialGradient(W / 2, 680, 50, W / 2, 680, 760); g.addColorStop(0, rgba(o.accent, .18)); g.addColorStop(1, rgba(o.accent, 0));
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = rgba(o.accent, .09); ctx.lineWidth = 2;
        for (let p = 0; p <= W; p += 50) { ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, H); ctx.stroke(); }
        for (let p = 0; p <= H; p += 50) { ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(W, p); ctx.stroke(); }
      }
      if (th.ghost) {
        ctx.save(); ctx.font = '900 300px "Montserrat"'; ctx.lineWidth = 3; ctx.textBaseline = 'alphabetic';
        ctx.strokeStyle = light ? 'rgba(0,0,0,.09)' : 'rgba(255,255,255,.09)';
        ctx.strokeText(th.ghost, -12, 880); ctx.restore();
      }
      if (th.brand === 'diagonal') poly(ctx, [[0, 600], [W, 330], [W, 880], [0, 1140]], o.accent);
    }
    if (th.brand !== 'holo') poly(ctx, [[0, PANEL_TOP[0]], [W, PANEL_TOP[1]], [W, H], [0, H]], o.bg2);
  },
  card(ctx, o, th) {
    const { x, y, w, h } = CARD;
    if (th.brand === 'holo') {
      ctx.save(); ctx.shadowColor = o.accent; ctx.shadowBlur = 45;
      rr(ctx, x - 32, y - 32, w + 64, h + 64, 30); ctx.fillStyle = rgba(o.accent, .16); ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = o.accent; ctx.stroke(); ctx.restore();
      rr(ctx, x - 12, y - 12, w + 24, h + 24, 20); ctx.fillStyle = o.card; ctx.fill();
      return;
    }
    rr(ctx, x - 30, y - 30, w + 60, h + 60, 40); ctx.fillStyle = o.card; ctx.fill();
    ctx.lineWidth = 7; ctx.strokeStyle = th.brand === 'papel' ? o.textColor : o.accent; ctx.stroke();
  },
  front(ctx, o, th) {
    const { x, y, w, h } = CARD;
    const pText = onColor(o.bg2);
    if (th.brand === 'holo') {
      ctx.save(); ctx.strokeStyle = o.accent; ctx.lineWidth = 9; ctx.lineCap = 'square'; ctx.shadowColor = o.accent; ctx.shadowBlur = 18;
      const d = 62, L = 80;
      [[x - d, y - d, 1, 1], [x + w + d, y - d, -1, 1], [x - d, y + h + d, 1, -1], [x + w + d, y + h + d, -1, -1]].forEach(([cx, cy, sx, sy]) => {
        ctx.beginPath(); ctx.moveTo(cx + sx * L, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + sy * L); ctx.stroke(); });
      ctx.restore();
      if (o.deco) {
        ctx.save(); ctx.shadowColor = o.accent; ctx.shadowBlur = 24;
        shield(ctx, W / 2 - 51, 1300, 3, rgba(o.accent, .18), o.accent); ctx.restore();
        ctx.fillStyle = rgba(o.accent, .7); ctx.font = '800 20px "Montserrat"'; ctx.textAlign = 'left';
        ctx.fillText('ESCUDO // VERIFICADO', 70, 70); ctx.textAlign = 'right'; ctx.fillText('ACCESO OK', W - 70, 70);
      }
      return;
    }
    if (o.deco && th.stamp) {
      ctx.save(); ctx.translate(x + w + 18, y - 22); ctx.rotate(-.2);
      ctx.beginPath(); ctx.arc(0, 0, 84, 0, 7); ctx.fillStyle = th.brand === 'diagonal' ? o.bg2 : o.accent; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = o.bg1; ctx.stroke();
      ctx.fillStyle = onColor(th.brand === 'diagonal' ? o.bg2 : o.accent); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '800 30px "Montserrat"'; ctx.fillText(th.stamp[0], 0, -22);
      ctx.font = '900 50px "Montserrat"'; ctx.fillText(th.stamp[1], 0, 22);
      ctx.restore();
    }
    if (o.deco) {
      const fill = lum(o.bg2) > .4 ? '#0B2A1E' : 'rgba(0,0,0,.22)';
      const stroke = th.brand === 'funcion' ? pText : o.accent;
      shield(ctx, W - 250, 1255, 5, fill, stroke);
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(CARD.x - 20 + i * 34, 1420, 9, 0, 7); ctx.fillStyle = i === 0 ? stroke : rgba(pText, .35); ctx.fill(); }
    }
  },
  text(ctx, o, th, t, s) {
    const fam = o.font, left = CARD.x - 30;
    const maxW = (o.deco && th.stamp ? 820 : 920);
    t = (t || '').toUpperCase();
    if (t) {
      ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; setSpacing(ctx, -2);
      if (th.brand === 'holo') { ctx.shadowColor = o.accent; ctx.shadowBlur = 26; }
      ctx.fillStyle = o.textColor;
      let lines = [t], size = fitFont(ctx, t, fam, 104 * o.scale, maxW);
      const words = t.split(' ');
      if (size < 84 * o.scale && words.length > 1) {
        let best = 1, diff = Infinity;
        for (let k = 1; k < words.length; k++) { const a = words.slice(0, k).join(' '), b = words.slice(k).join(' '); const d2 = Math.abs(a.length - b.length); if (d2 < diff) { diff = d2; best = k; } }
        lines = [words.slice(0, best).join(' '), words.slice(best).join(' ')];
        size = Math.min(...lines.map((l) => fitFont(ctx, l, fam, Math.min(84, 84 * o.scale), maxW)));
      }
      ctx.font = fontStr(fam, size);
      if (lines.length === 1) ctx.fillText(lines[0], left, 140);
      else { ctx.fillText(lines[0], left, 128 - size * .5); ctx.fillText(lines[1], left, 128 + size * .5); }
      ctx.restore();
    }
    if (!s) return;
    if (th.brand === 'holo') { textBlock(ctx, o, s, 1236, 44, { fill: o.textColor, glow: o.accent }); return; }
    ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const ss = fitFont(ctx, s, fam, 50 * o.scale, o.deco ? 700 : 920);
    ctx.font = fontStr(fam, ss); ctx.fillStyle = onColor(o.bg2);
    ctx.fillText(s, left, 1325); ctx.restore();
  },
};
// ---------- estilos elegantes ----------
function goldFill(ctx, o, y0, y1) {
  if (lum(o.bg1) > .5) return o.textColor;
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#fbedc0'); g.addColorStop(.5, o.textColor); g.addColorStop(1, o.accent);
  return g;
}
function leafBranch(ctx, x, y, ang, len, color, seed) {
  const r = rng(seed); ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * .5, -len * .12, len, 0); ctx.stroke();
  for (let t = .12; t < 1; t += .11) {
    const px = len * t, py = -len * .12 * 4 * t * (1 - t) * .5, side = Math.round(t * 9) % 2 ? 1 : -1, s = 34 - t * 16;
    ctx.save(); ctx.translate(px, py); ctx.rotate(side * (.7 + r() * .2));
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * .5, -s * .45, s * 1.3, 0); ctx.quadraticCurveTo(s * .5, s * .45, 0, 0);
    ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
const ELEG = {
  bg(ctx, o, th) {
    const v = th.eleg;
    if (v === 'noir' || v === 'esmeralda') {
      const g = ctx.createRadialGradient(W / 2, H * .45, 80, W / 2, H * .45, 950); g.addColorStop(0, o.bg2); g.addColorStop(1, o.bg1);
      ctx.fillStyle = g;
    } else if (v === 'rose') {
      const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, o.bg1); g.addColorStop(1, o.bg2); ctx.fillStyle = g;
    } else ctx.fillStyle = o.bg1;
    ctx.fillRect(0, 0, W, H);
    if (!o.deco) return;
    const r = rng(17);
    if (v === 'marmol') {
      for (let i = 0; i < 16; i++) {
        const y0 = r() * H, gold = i % 4 === 0;
        ctx.strokeStyle = gold ? rgba(o.accent, .55) : `rgba(110,110,120,${.08 + r() * .12})`; ctx.lineWidth = gold ? 2.2 : 1 + r() * 4;
        ctx.beginPath(); ctx.moveTo(-20, y0);
        ctx.bezierCurveTo(W * .3, y0 + (r() - .5) * 500, W * .6, y0 + (r() - .5) * 500, W + 20, y0 + (r() - .5) * 400); ctx.stroke();
      }
    }
    if (v === 'noir') {
      ctx.strokeStyle = rgba(o.accent, .28); ctx.lineWidth = 2;
      for (const [cx, cy, a0] of [[40, 40, 0], [W - 40, 40, Math.PI / 2], [40, H - 40, -Math.PI / 2], [W - 40, H - 40, Math.PI]]) {
        for (let k = 0; k <= 8; k++) { const a = a0 + k * Math.PI / 16; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 230, cy + Math.sin(a) * 230); ctx.stroke(); }
        for (const rad of [120, 180]) { ctx.beginPath(); ctx.arc(cx, cy, rad, a0, a0 + Math.PI / 2); ctx.stroke(); }
      }
    }
    if (v === 'rose') {
      for (let i = 0; i < 16; i++) { ctx.fillStyle = `rgba(255,255,255,${.2 + r() * .3})`; ctx.beginPath(); ctx.arc(r() * W, r() * H, 20 + r() * 80, 0, 7); ctx.fill(); }
      leafBranch(ctx, 60, 330, -.5, 300, rgba(o.textColor, .55), 3);
      leafBranch(ctx, W - 60, 1180, Math.PI - .5, 300, rgba(o.textColor, .55), 4);
    }
    if (v === 'esmeralda') {
      ctx.strokeStyle = rgba(o.accent, .08); ctx.lineWidth = 2;
      for (let k = -H; k < W + H; k += 90) { ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k + H, H); ctx.moveTo(k, H); ctx.lineTo(k + H, 0); ctx.stroke(); }
    }
    if (v === 'botanico') {
      leafBranch(ctx, 40, 120, .55, 380, o.accent, 5);
      leafBranch(ctx, 30, 260, .15, 260, rgba(o.accent, .7), 6);
      leafBranch(ctx, W - 40, H - 120, Math.PI + .55, 380, o.accent, 7);
      leafBranch(ctx, W - 30, H - 260, Math.PI + .15, 260, rgba(o.accent, .7), 8);
    }
    if (v === 'deco') {
      const cx = W / 2;
      ctx.fillStyle = rgba(o.accent, .1);
      for (let k = 0; k < 24; k += 2) { const a0 = Math.PI + k * Math.PI / 24, a1 = a0 + Math.PI / 24;
        ctx.beginPath(); ctx.moveTo(cx, H); ctx.arc(cx, H, 1400, a0, a1); ctx.closePath(); ctx.fill(); }
    }
  },
  card(ctx, o, th) {
    const { x, y, w, h } = CARD;
    // marco exterior fino doble
    ctx.strokeStyle = o.accent; ctx.lineWidth = 3; ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.lineWidth = 1; ctx.strokeRect(50, 50, W - 100, H - 100);
    if (th.eleg === 'deco') {
      // esquinas escalonadas
      ctx.lineWidth = 3;
      for (const [cx, cy, sx, sy] of [[36, 36, 1, 1], [W - 36, 36, -1, 1], [36, H - 36, 1, -1], [W - 36, H - 36, -1, -1]]) {
        ctx.beginPath(); ctx.moveTo(cx, cy + sy * 80); ctx.lineTo(cx + sx * 30, cy + sy * 80); ctx.lineTo(cx + sx * 30, cy + sy * 30);
        ctx.lineTo(cx + sx * 80, cy + sy * 30); ctx.lineTo(cx + sx * 80, cy); ctx.stroke();
      }
    }
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.22)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
    rr(ctx, x - 28, y - 28, w + 56, h + 56, th.eleg === 'deco' ? 0 : 14); ctx.fillStyle = o.card; ctx.fill(); ctx.restore();
    const gg = ctx.createLinearGradient(x, y, x + w, y + h); gg.addColorStop(0, '#f3dc8e'); gg.addColorStop(.5, o.accent); gg.addColorStop(1, '#8a6515');
    ctx.strokeStyle = th.eleg === 'rose' || th.eleg === 'botanico' ? o.accent : gg;
    ctx.lineWidth = 4; rr(ctx, x - 14, y - 14, w + 28, h + 28, th.eleg === 'deco' ? 0 : 8); ctx.stroke();
    ctx.lineWidth = 1.5; rr(ctx, x - 44, y - 44, w + 88, h + 88, th.eleg === 'deco' ? 0 : 20); ctx.stroke();
  },
  front(ctx, o, th) {
    if (!o.deco) return;
    const { x, y, w, h } = CARD, d = 44;
    ctx.fillStyle = o.accent;
    [[x - d, y - d], [x + w + d, y - d], [x - d, y + h + d], [x + w + d, y + h + d]].forEach(([cx, cy]) => diamond(ctx, cx, cy, 11));
    ctx.strokeStyle = o.accent; ctx.lineWidth = 1.5;
    const yy = 1330;
    ctx.beginPath(); ctx.moveTo(W / 2 - 240, yy); ctx.lineTo(W / 2 - 30, yy); ctx.moveTo(W / 2 + 30, yy); ctx.lineTo(W / 2 + 240, yy); ctx.stroke();
    diamond(ctx, W / 2, yy, 12); ctx.fillStyle = lum(o.bg1) > .5 ? o.bg1 : o.bg2; diamond(ctx, W / 2, yy, 5);
    // monograma
    const m = (o.title || 'Q').trim().charAt(0).toUpperCase();
    ctx.beginPath(); ctx.arc(W / 2, 1405, 38, 0, 7); ctx.strokeStyle = o.accent; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = o.accent; ctx.font = '600 italic 44px "Cormorant Garamond"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(m, W / 2, 1408);
  },
  text(ctx, o, th, t, s) {
    const big = o.font === 'Great Vibes' ? 124 : o.font === 'Poiret One' ? 92 : 104;
    textBlock(ctx, o, t, 140, big, { fill: goldFill(ctx, o, 80, 200), spacing: o.font === 'Poiret One' ? 10 : 0 });
    textBlock(ctx, o, s, 1238, 30, { fill: o.textColor, spacing: 9, font: 'Montserrat' });
  },
};
THEMES.filter((th) => th.eleg).forEach((th) => {
  DECO[th.id] = (c, o) => ELEG.bg(c, o, th);
  DECO[th.id + 'Card'] = (c, o) => ELEG.card(c, o, th);
  DECO[th.id + 'Front'] = (c, o) => ELEG.front(c, o, th);
  DECO[th.id + 'Text'] = (c, o, t, s) => ELEG.text(c, o, th, t, s);
});

THEMES.filter((th) => th.brand).forEach((th) => {
  DECO[th.id] = (c, o) => BRAND.bg(c, o, th);
  DECO[th.id + 'Card'] = (c, o) => BRAND.card(c, o, th);
  DECO[th.id + 'Front'] = (c, o) => BRAND.front(c, o, th);
  DECO[th.id + 'Text'] = (c, o, t, s) => BRAND.text(c, o, th, t, s);
});

// ---------- formas ----------
function pixelRect(ctx, x, y, w, h, s, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x + s * 2, y, w - s * 4, h); ctx.fillRect(x, y + s * 2, w, h - s * 4);
  ctx.fillRect(x + s, y + s, w - s * 2, h - s * 2);
}
function petal(ctx, x, y, s, a, color) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(0, -s); ctx.bezierCurveTo(s, -s * .6, s * .8, s * .6, 0, s);
  ctx.bezierCurveTo(-s * .8, s * .6, -s, -s * .6, -s * .18, -s * .8); ctx.lineTo(0, -s * .55); ctx.closePath(); ctx.fill(); ctx.restore();
}
function sparkle(ctx, x, y, s, color) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? s * .22 : s; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function cloud(ctx, x, y, k) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(-50, 10, 40, 0, 7); ctx.arc(0, -10, 55, 0, 7); ctx.arc(55, 8, 42, 0, 7); ctx.fill();
  ctx.fillRect(-50, 10, 105, 40); ctx.restore();
}
function star5(ctx, x, y, s, color) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * .45 : s; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function heart(ctx, x, y, s, color) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x, y + s * .9);
  ctx.bezierCurveTo(x - s * 1.4, y, x - s * .7, y - s * 1.1, x, y - s * .35);
  ctx.bezierCurveTo(x + s * .7, y - s * 1.1, x + s * 1.4, y, x, y + s * .9); ctx.fill(); ctx.restore();
}
function bat(ctx, x, y, k) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.moveTo(0, -10);
  ctx.quadraticCurveTo(30, -40, 90, -30); ctx.quadraticCurveTo(70, -10, 75, 10); ctx.quadraticCurveTo(55, 0, 45, 15);
  ctx.quadraticCurveTo(30, 5, 15, 20); ctx.lineTo(0, 10); ctx.lineTo(-15, 20); ctx.quadraticCurveTo(-30, 5, -45, 15);
  ctx.quadraticCurveTo(-55, 0, -75, 10); ctx.quadraticCurveTo(-70, -10, -90, -30); ctx.quadraticCurveTo(-30, -40, 0, -10);
  ctx.fill(); ctx.beginPath(); ctx.moveTo(-10, -12); ctx.lineTo(-6, -24); ctx.lineTo(0, -14); ctx.lineTo(6, -24); ctx.lineTo(10, -12); ctx.fill();
  ctx.restore();
}
function drips(ctx, x, y, w, color, seed, alpha = 1, maxLen = 110) {
  const r = rng(seed); ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
  ctx.fillRect(x, y, w, 14);
  for (let xx = x + 10; xx < x + w - 10; xx += 22 + r() * 40) {
    const len = 10 + r() * (maxLen - 10), wd = 8 + r() * 10;
    ctx.fillRect(xx - wd / 2, y + 6, wd, len); ctx.beginPath(); ctx.arc(xx, y + 6 + len, wd * .75, 0, 7); ctx.fill();
  }
  ctx.restore();
}
function sword(ctx, x, y, a, color) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(-8, -20); ctx.lineTo(0, -150); ctx.lineTo(8, -20); ctx.closePath(); ctx.fill();
  ctx.fillRect(-34, -22, 68, 10); ctx.fillRect(-5, -12, 10, 46); ctx.beginPath(); ctx.arc(0, 40, 9, 0, 7); ctx.fill();
  ctx.restore();
}
function splat(ctx, x, y, s, color, r) {
  ctx.save(); ctx.fillStyle = rgba(color, .85);
  ctx.beginPath(); ctx.arc(x, y, s * .45, 0, 7); ctx.fill();
  for (let i = 0; i < 26; i++) { const a = r() * 7, d = s * (.4 + r() * .7), rad = 3 + r() * s * .1;
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, rad, 0, 7); ctx.fill(); }
  ctx.restore();
}
function diamond(ctx, x, y, s) { ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s, y); ctx.closePath(); ctx.fill(); }
function burst(ctx, cx, cy, rx, ry, n) {
  ctx.beginPath();
  for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, k = i % 2 ? .78 : 1.08; ctx.lineTo(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k); }
  ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#111'; ctx.lineJoin = 'miter'; ctx.stroke();
}

function textBlock(ctx, o, text, y, size, st = {}) {
  if (!text) return;
  const family = st.font || o.font, sp = st.spacing || 0;
  const s = fitFont(ctx, text, family, size * o.scale, W - 160, sp);
  ctx.save();
  ctx.font = fontStr(family, s); setSpacing(ctx, sp);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const x = W / 2 + sp / 2;
  if (st.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = st.stroke[1]; ctx.strokeStyle = st.stroke[0]; ctx.strokeText(text, x, y); }
  if (st.soft) { ctx.shadowColor = st.soft; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; }
  if (st.hard) { ctx.fillStyle = st.hard[2]; ctx.fillText(text, x + st.hard[0], y + st.hard[1]); }
  if (st.glitch) { ctx.fillStyle = st.glitch[0]; ctx.fillText(text, x - 7, y + 2); ctx.fillStyle = st.glitch[1]; ctx.fillText(text, x + 7, y - 2); }
  if (st.chroma) { ctx.fillStyle = st.chroma[0]; ctx.fillText(text, x + 6, y + 6); ctx.fillStyle = st.chroma[1]; ctx.fillText(text, x - 4, y - 4); }
  if (st.glow) { ctx.shadowColor = st.glow; ctx.shadowBlur = 26; }
  ctx.fillStyle = st.fill || o.textColor; ctx.fillText(text, x, y);
  if (st.glow) ctx.fillText(text, x, y);
  ctx.restore();
}

// ---------- render ----------
const out = $('out');
const ctx = out.getContext('2d');
let renderId = 0, timer = 0, animNext = true;
// anim = true → la próxima vista previa se dibuja con la animación del tema
const schedule = (anim = false, delay = 90) => { if (anim === true) animNext = true; clearTimeout(timer); timer = setTimeout(render, delay); };
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

// ---------- fuentes bajo demanda ----------
// La página solo descarga al abrir las fuentes de la interfaz; las de cada estilo se piden cuando se usan.
const FONT_CSS = {
  'Montserrat': 'Montserrat:wght@700;800;900', 'Press Start 2P': 'Press+Start+2P', 'Orbitron': 'Orbitron:wght@900',
  'M PLUS Rounded 1c': 'M+PLUS+Rounded+1c:wght@800', 'Bangers': 'Bangers', 'Inter': 'Inter:wght@600',
  'Playfair Display': 'Playfair+Display:ital,wght@1,700', 'Righteous': 'Righteous', 'Poppins': 'Poppins:wght@800',
  'Pacifico': 'Pacifico', 'Permanent Marker': 'Permanent+Marker', 'Space Mono': 'Space+Mono:wght@700',
  'Fredoka': 'Fredoka:wght@700', 'Cinzel': 'Cinzel:wght@900', 'Creepster': 'Creepster', 'Audiowide': 'Audiowide',
  'Cormorant Garamond': 'Cormorant+Garamond:ital,wght@1,600', 'Great Vibes': 'Great+Vibes', 'Poiret One': 'Poiret+One',
};
// fuentes que algunas decoraciones dibujan aparte de la tipografía elegida
const EXTRA_FONTS = { neon: ['Press Start 2P'], manga: ['M PLUS Rounded 1c'], cyber: ['Orbitron', 'Space Mono'], matrix: ['Space Mono'], gold: ['Inter'] };
function themeFonts(th, font = th.font) {
  const f = [font, ...(EXTRA_FONTS[th.id] || [])];
  if (th.brand) f.push('Montserrat');
  if (th.eleg) f.push('Cormorant Garamond', 'Montserrat');
  return [...new Set(f)];
}
const cssRequested = new Set(['Montserrat']); // ya viene en index.html
function ensureFontCss(fams) {
  const need = fams.filter((f) => FONT_CSS[f] && !cssRequested.has(f));
  if (!need.length) return Promise.resolve();
  need.forEach((f) => cssRequested.add(f));
  return new Promise((resolve) => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?' + need.map((f) => 'family=' + FONT_CSS[f]).join('&') + '&display=swap';
    l.onload = resolve;
    l.onerror = () => { need.forEach((f) => cssRequested.delete(f)); resolve(); }; // sin internet: se reintenta luego
    document.head.appendChild(l);
  });
}
async function loadFonts(o) {
  const fams = themeFonts(state.theme, o.font);
  await ensureFontCss(fams);
  // el texto real decide qué subconjuntos (latín, japonés…) se descargan
  const sample = 'Aa0▶ドン' + o.title + o.sub;
  await Promise.all(fams.map((f) => document.fonts.load(fontStr(f, 40), sample).catch(() => {})));
}

async function render() {
  const id = ++renderId;
  const o = opts();
  let data = buildData();
  const placeholder = !data;
  if (placeholder) data = 'https://ejemplo.com';
  const qrSize = o.frame ? CARD.w - QR_PAD * 2 : 1000 - QR_PAD * 2;

  let bmp;
  try {
    const qr = await makeQR(data, o, qrSize);
    const blob = await qr.getRawData('png');
    bmp = await createImageBitmap(blob);
  } catch (e) {
    showWarn('El contenido es demasiado largo para un QR. Acórtalo o usa un enlace.');
    return;
  }
  await loadFonts(o);
  if (id !== renderId) { bmp.close(); return; }

  const sub = o.sub.replace('{enlace}', dataLabel(data, placeholder));
  const L = buildLayers(o, bmp, qrSize, sub);
  bmp.close(); // libera la memoria de la imagen del QR (ya está copiada en las capas)
  state.layers = L;
  out.width = L.w; out.height = L.h;
  const wantAnim = animNext && $('anim').checked && !reduceMotion.matches;
  animNext = false;
  if (wantAnim) playAnim(L);
  else { stopAnim(); ctx.drawImage(L.final, 0, 0); }
  $('replay').textContent = '▶ ' + ANIM_NAMES[L.anim];

  // avisos de legibilidad
  const msgs = [];
  if (placeholder) msgs.push('Vista previa con un enlace de ejemplo: agrega tu contenido.');
  const c = Math.min(contrast(o.dots1, o.card), o.grad ? contrast(o.dots2, o.card) : 99, contrast(o.corner, o.card));
  if (lum(o.dots1) > lum(o.card)) msgs.push('Los puntos son más claros que el fondo (QR invertido): muchos lectores no lo leen.');
  else if (c < 3) msgs.push('Poco contraste entre los puntos y el fondo del QR: puede fallar al escanear.');
  showWarn(msgs.join(' '));
  $('dataShown').textContent = placeholder ? '' : 'Contenido: ' + (data.length > 140 ? data.slice(0, 140) + '…' : data);
  updatePdfSummary();
  saveLast();
  if (placeholder) $('scanState').hidden = true;
  else scheduleScan(L, data, id);
}
function showWarn(m) { const w = $('warn'); w.hidden = !m; w.textContent = m; }

// ---------- ¿se puede escanear? ----------
// Después de dibujar, la página «escanea» el diseño completo (con decoraciones y logo) como lo haría un teléfono.
let jsqrP = null, scanTimer = 0;
function loadJsQR() {
  return jsqrP || (jsqrP = new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = 'vendor/jsQR.js';
    s.onload = () => (window.jsQR ? res(window.jsQR) : rej());
    s.onerror = () => { jsqrP = null; rej(); };
    document.head.appendChild(s);
  }));
}
function setScan(cls, txt) { const el = $('scanState'); el.hidden = false; el.className = 'scan ' + cls; el.textContent = txt; }
function scheduleScan(L, data, id) {
  clearTimeout(scanTimer);
  setScan('', 'Comprobando si se puede escanear…');
  scanTimer = setTimeout(() => scanDesign(L, data, id), 350);
}
// Recorta el QR con un margen amplio, como lo encuadra la cámara del teléfono: si una decoración
// se mete en el código se nota, pero los adornos lejanos del fondo no confunden al lector.
function tryDecode(jsQR, L, out) {
  const r = L.rect, m = r.s * .3;
  const sx = Math.max(0, r.x - m), sy = Math.max(0, r.y - m);
  const sw = Math.min(L.w, r.x + r.s + m) - sx, sh = Math.min(L.h, r.y + r.s + m) - sy;
  const w = out || Math.round(sw), h = Math.round(sh * w / sw);
  const c = layer(w, h), k = c.getContext('2d', { willReadFrequently: true });
  k.fillStyle = '#fff'; k.fillRect(0, 0, w, h); k.drawImage(L.final, sx, sy, sw, sh, 0, 0, w, h);
  const res = jsQR(k.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'dontInvert' });
  return res ? res.data : null;
}
async function scanDesign(L, data, id) {
  let jsQR;
  try { jsQR = await loadJsQR(); } catch { $('scanState').hidden = true; return; }
  if (id !== renderId) return;
  // con acentos o emojis la codificación puede variar entre lectores: basta con que se lea
  const same = (r) => r !== null && (r === data || /[^\x00-\x7f]/.test(data));
  const small = tryDecode(jsQR, L, 420);          // como una foto de teléfono a distancia normal
  if (id !== renderId) return;
  if (same(small)) return setScan('ok', '✓ Se puede escanear');
  await new Promise((r) => setTimeout(r));        // deja respirar la página entre intentos
  if (id !== renderId) return;
  const big = tryDecode(jsQR, L);
  if (same(big)) return setScan('medio', '✓ Se escanea, pero no lo imprimas muy pequeño');
  if (big !== null || small !== null) return setScan('mal', '✗ Se lee otro contenido: revisa el texto');
  setScan('mal', '✗ No se pudo escanear: sube el contraste, apaga las decoraciones o achica el logo');
}

// ---------- capas: fondo + QR + decoración/textos ----------
function layer(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function buildLayers(o, bmp, qrSize, sub) {
  const t = state.theme.id;
  let w = W, h = H, rect;
  const bg = layer(W, H), qr = layer(W, H), top = layer(W, H);
  const b = bg.getContext('2d'), q = qr.getContext('2d'), f = top.getContext('2d');
  if (!o.frame) {
    w = h = 1000; [bg, qr, top].forEach((c) => { c.width = w; c.height = h; });
    b.fillStyle = o.card; b.fillRect(0, 0, w, h);
    rect = { x: QR_PAD, y: QR_PAD, s: qrSize };
  } else {
    DECO[t](b, o);
    if (DECO[t + 'Card']) DECO[t + 'Card'](b, o);
    else { b.fillStyle = o.card; b.fillRect(CARD.x, CARD.y, CARD.w, CARD.h); }
    rect = { x: CARD.x + QR_PAD, y: CARD.y + QR_PAD, s: qrSize };
    if (DECO[t + 'Front']) DECO[t + 'Front'](f, o);
    DECO[t + 'Text'](f, o, o.title, sub);
  }
  q.drawImage(bmp, rect.x, rect.y, rect.s, rect.s);
  const final = layer(w, h), k = final.getContext('2d');
  k.drawImage(bg, 0, 0); k.drawImage(qr, 0, 0); k.drawImage(top, 0, 0);
  return { w, h, bg, qr, top, final, rect, o, anim: ANIM_OF[t] || 'fade' };
}

// ---------- animaciones por temática ----------
const ANIM_OF = {
  escudo: 'diagonal', papel: 'diagonal', diagonal: 'diagonal', identificar: 'diagonal', proteger: 'diagonal', recuperar: 'diagonal',
  holo: 'scan', marmol: 'shine', noir: 'shine', esmeralda: 'shine', botanico: 'shine', artdeco: 'shine', gold: 'shine',
  rosegold: 'petals', sakura: 'petals', kawaii: 'pop', manga: 'impact', minimal: 'fade', neon: 'glitch', cyber: 'glitch',
  pixel: 'pixel', vapor: 'warp', galaxy: 'warp', rpg: 'unroll', terror: 'flicker', graffiti: 'spray', matrix: 'matrix',
};
const ANIM_NAMES = {
  fade: 'Aparecer suave', diagonal: 'Barrido diagonal', scan: 'Escaneo holográfico', shine: 'Destello dorado',
  petals: 'Lluvia de pétalos', pop: 'Pop kawaii', impact: 'Impacto manga', glitch: 'Glitch', pixel: 'Píxel a píxel',
  warp: 'Salto al hiperespacio', unroll: 'Pergamino', flicker: 'Luz que parpadea', spray: 'Spray', matrix: 'Lluvia de código',
};
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const seg = (p, a, b) => clamp01((p - a) / (b - a));
const eOut = (x) => 1 - (1 - x) ** 3;
const eBack = (x) => 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2;
function drawScaled(c, img, cx, cy, k) { c.save(); c.translate(cx, cy); c.scale(k, k); c.drawImage(img, -cx, -cy); c.restore(); }
const center = (L) => [L.rect.x + L.rect.s / 2, L.rect.y + L.rect.s / 2];

const ANIMS = {
  fade: { dur: 1400, draw(c, L, p) {
    const [cx, cy] = center(L);
    c.globalAlpha = seg(p, 0, .3); c.drawImage(L.bg, 0, 0);
    const q = eOut(seg(p, .15, .7)); c.globalAlpha = q; drawScaled(c, L.qr, cx, cy, .92 + .08 * q);
    const t = eOut(seg(p, .45, .9)); c.globalAlpha = t; c.drawImage(L.top, 0, (1 - t) * 30);
  } },

  shine: { dur: 2300, draw(c, L, p) {
    ANIMS.fade.draw(c, L, clamp01(p / .6));
    c.globalAlpha = 1;
    const s = seg(p, .55, 1);
    if (s > 0 && s < 1) {
      const x = -L.w * .5 + s * L.w * 2;
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .6 * Math.sin(s * Math.PI);
      c.translate(x, L.h / 2); c.rotate(.35);
      const g = c.createLinearGradient(-150, 0, 150, 0);
      g.addColorStop(0, 'rgba(255,230,170,0)'); g.addColorStop(.5, 'rgba(255,236,190,.75)'); g.addColorStop(1, 'rgba(255,230,170,0)');
      c.fillStyle = g; c.fillRect(-150, -L.h, 300, L.h * 2); c.restore();
      sparkle(c, x - 40, L.h * .3 + s * 200, 30 * Math.sin(s * Math.PI), '#fff3cf');
    }
  } },

  diagonal: { dur: 1700, draw(c, L, p) {
    const a = eOut(seg(p, 0, .45)), X = -500 + (L.w + 1000) * a;
    c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(X, 0); c.lineTo(X - 500, L.h); c.lineTo(0, L.h); c.closePath(); c.clip();
    c.drawImage(L.bg, 0, 0); c.restore();
    if (a < 1) { c.strokeStyle = L.o.accent; c.lineWidth = 14; c.beginPath(); c.moveTo(X, 0); c.lineTo(X - 500, L.h); c.stroke(); }
    const q = eOut(seg(p, .3, .7)), r = L.rect;
    c.save(); c.beginPath(); c.rect(r.x - 40, 0, (r.s + 80) * q, L.h); c.clip(); c.drawImage(L.qr, 0, 0); c.restore();
    const t = eOut(seg(p, .5, .95)); c.globalAlpha = t; c.drawImage(L.top, -(1 - t) * 140, 0);
  } },

  scan: { dur: 1900, draw(c, L, p) {
    const r = L.rect;
    c.globalAlpha = seg(p, 0, .2); c.drawImage(L.bg, 0, 0); c.globalAlpha = 1;
    const s = seg(p, .15, .8), y = r.y - 40 + (r.s + 80) * s;
    c.save(); c.beginPath(); c.rect(0, 0, L.w, y); c.clip(); c.drawImage(L.qr, 0, 0); c.restore();
    if (s > 0 && s < 1) {
      const g = c.createLinearGradient(0, y - 90, 0, y);
      g.addColorStop(0, rgba(L.o.accent, 0)); g.addColorStop(1, rgba(L.o.accent, .45));
      c.fillStyle = g; c.fillRect(r.x - 60, y - 90, r.s + 120, 90);
      c.save(); c.shadowColor = L.o.accent; c.shadowBlur = 30; c.fillStyle = L.o.accent; c.fillRect(r.x - 80, y - 3, r.s + 160, 6); c.restore();
    }
    const t = seg(p, .65, 1); c.globalAlpha = t < 1 && Math.random() < .35 ? t * .3 : t; c.drawImage(L.top, 0, 0);
  } },

  glitch: { dur: 1500, draw(c, L, p) {
    if (p < .12) { c.globalAlpha = p / .12; c.drawImage(L.bg, 0, 0); return; }
    const amt = 1 - seg(p, .12, .85);
    if (amt <= 0) { c.drawImage(L.final, 0, 0); return; }
    const n = 18, sh = L.h / n;
    for (let i = 0; i < n; i++) {
      const dx = (Math.random() - .5) * 180 * amt * (Math.random() < .5 ? 1 : .15);
      c.drawImage(L.final, 0, i * sh, L.w, sh, dx, i * sh, L.w, sh);
    }
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .35 * amt;
    c.drawImage(L.final, (Math.random() < .5 ? -1 : 1) * 16 * amt, 0); c.restore();
    if (Math.random() < .18 * amt) { c.fillStyle = rgba(L.o.accent, .18); c.fillRect(0, Math.random() * L.h, L.w, 30 + Math.random() * 120); }
  } },

  pixel: { dur: 1700,
    init(L, S) { S.n = 18; S.th = Array.from({ length: S.n * S.n }, () => .12 + Math.random() * .5); },
    draw(c, L, p, S) {
      c.globalAlpha = Math.floor(seg(p, 0, .25) * 5) / 5; c.drawImage(L.bg, 0, 0); c.globalAlpha = 1;
      const r = L.rect, cs = r.s / S.n;
      for (let i = 0; i < S.n; i++) for (let j = 0; j < S.n; j++) {
        if (p < S.th[i * S.n + j]) continue;
        const x = Math.floor(r.x + i * cs), y = Math.floor(r.y + j * cs), w2 = Math.ceil(cs) + 1;
        c.drawImage(L.qr, x, y, w2, w2, x, y, w2, w2);
      }
      const w = Math.floor(seg(p, .6, .95) * 8) / 8 * L.w;
      if (w > 0) { c.save(); c.beginPath(); c.rect(0, 0, w, L.h); c.clip(); c.drawImage(L.top, 0, 0); c.restore(); }
    } },

  matrix: { dur: 2100,
    init(L, S) { S.n = 24; S.d = Array.from({ length: S.n }, () => Math.random() * .35); S.ch = 'アイウエオカキクケコ0123456789ABCDEF'; },
    draw(c, L, p, S) {
      c.globalAlpha = seg(p, 0, .2); c.drawImage(L.bg, 0, 0); c.globalAlpha = 1;
      const r = L.rect, cw = r.s / S.n;
      c.font = '700 34px "Space Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (let i = 0; i < S.n; i++) {
        const pr = seg(p, .1 + S.d[i], .1 + S.d[i] + .45), hg = r.s * pr, x = Math.floor(r.x + i * cw);
        if (hg > 0) c.drawImage(L.qr, x, r.y, Math.ceil(cw) + 1, hg, x, r.y, Math.ceil(cw) + 1, hg);
        if (pr > 0 && pr < 1) {
          for (let k = 0; k < 4; k++) {
            c.fillStyle = k === 0 ? '#d8ffe4' : rgba(L.o.accent, .7 - k * .18);
            c.fillText(S.ch[Math.floor(Math.random() * S.ch.length)], x + cw / 2, r.y + hg - k * 34);
          }
        }
      }
      c.globalAlpha = seg(p, .75, 1); c.drawImage(L.top, 0, 0);
    } },

  petals: { dur: 2200,
    init(L, S) { S.p = Array.from({ length: 46 }, () => ({ x: Math.random() * L.w, d: Math.random() * .5, s: 14 + Math.random() * 18, r: Math.random() * 6, ph: Math.random() * 6 })); },
    draw(c, L, p, S) {
      const [cx, cy] = center(L);
      c.globalAlpha = seg(p, 0, .25); c.drawImage(L.bg, 0, 0); c.globalAlpha = 1;
      const rad = eOut(seg(p, .15, .7)) * L.rect.s * .75;
      if (rad > 0) { c.save(); c.beginPath(); c.arc(cx, cy, rad, 0, 7); c.clip(); c.drawImage(L.qr, 0, 0); c.restore(); }
      const k = eBack(seg(p, .5, .85)); c.globalAlpha = seg(p, .5, .6); drawScaled(c, L.top, L.w / 2, L.h / 2, .88 + .12 * k);
      c.globalAlpha = 1 - seg(p, .8, 1);
      const cols = [L.o.textColor, L.o.accent, '#ffc4dc'];
      S.p.forEach((pt, i) => {
        const y = -80 + (p * 1.4 - pt.d) * L.h * 1.1; if (y < -80) return;
        petal(c, pt.x + Math.sin(p * 6 + pt.ph) * 50, y, pt.s, pt.r + p * 5, rgba(cols[i % 3], .85));
      });
    } },

  pop: { dur: 1700,
    init(L, S) { S.a = Array.from({ length: 14 }, (_, i) => i / 14 * Math.PI * 2 + Math.random() * .2); },
    draw(c, L, p, S) {
      const [cx, cy] = center(L);
      c.globalAlpha = seg(p, 0, .2); c.drawImage(L.bg, 0, 0); c.globalAlpha = 1;
      const k = eBack(seg(p, .1, .55)); if (k > 0) drawScaled(c, L.qr, cx, cy, Math.max(.001, k));
      const s = seg(p, .35, .85);
      if (s > 0 && s < 1) S.a.forEach((a, i) => {
        const d = 80 + s * L.rect.s * .75; c.globalAlpha = 1 - s;
        (i % 2 ? star5 : heart)(c, cx + Math.cos(a) * d, cy + Math.sin(a) * d, 30 * (1 - s) + 8, i % 3 ? L.o.accent : '#ffd23f');
      });
      const t = eBack(seg(p, .5, .9)); c.globalAlpha = seg(p, .5, .6); drawScaled(c, L.top, L.w / 2, L.h / 2, .7 + .3 * t);
    } },

  impact: { dur: 1300, draw(c, L, p) {
    const s = eOut(seg(p, .05, .6)), sh = (1 - seg(p, .05, .8)) * 26;
    c.save(); c.translate((Math.random() - .5) * sh, (Math.random() - .5) * sh);
    drawScaled(c, L.final, L.w / 2, L.h / 2, 1.35 - .35 * s); c.restore();
    c.fillStyle = `rgba(255,255,255,${1 - seg(p, 0, .25)})`; c.fillRect(0, 0, L.w, L.h);
  } },

  spray: { dur: 1900,
    init(L, S) { const r = L.rect; S.d = Array.from({ length: 260 }, () => ({ x: r.x - 20 + Math.random() * (r.s + 40), y: r.y - 20 + Math.random() * (r.s + 40), r: 26 + Math.random() * 40, t: .1 + Math.random() * .6 })); },
    draw(c, L, p, S) {
      c.globalAlpha = seg(p, 0, .2); c.drawImage(L.bg, 0, 0); c.globalAlpha = 1;
      c.save(); c.beginPath();
      S.d.forEach((d) => { if (p > d.t) { const rr2 = d.r * Math.min(1, (p - d.t) / .08); c.moveTo(d.x + rr2, d.y); c.arc(d.x, d.y, rr2, 0, 7); } });
      c.clip(); c.drawImage(L.qr, 0, 0); c.restore();
      S.d.forEach((d) => { const a = p - d.t; if (a > 0 && a < .06) { c.fillStyle = rgba(L.o.accent, .5 * (1 - a / .06)); c.beginPath(); c.arc(d.x, d.y, d.r * 1.3, 0, 7); c.fill(); } });
      const t = eOut(seg(p, .55, .95));
      if (t > 0) { c.save(); c.beginPath(); c.rect(0, 0, L.w, L.h * t); c.clip(); c.drawImage(L.top, 0, 0); c.restore(); }
    } },

  warp: { dur: 2100,
    init(L, S) { S.s = Array.from({ length: 150 }, () => ({ a: Math.random() * 6.283, d: 10 + Math.random() * 120 })); },
    draw(c, L, p, S) {
      const [cx, cy] = center(L);
      c.fillStyle = '#000'; c.fillRect(0, 0, L.w, L.h);
      c.globalAlpha = seg(p, .1, .5); c.drawImage(L.bg, 0, 0); c.globalAlpha = 1;
      const ws = seg(p, 0, .6);
      if (ws < 1) {
        c.strokeStyle = `rgba(255,255,255,${1 - seg(p, .45, .6)})`; c.lineWidth = 3; c.lineCap = 'round';
        S.s.forEach((st) => { const d = st.d * (1 + ws * ws * 25), l = d * .2 * ws + 2;
          c.beginPath(); c.moveTo(cx + Math.cos(st.a) * d, cy + Math.sin(st.a) * d); c.lineTo(cx + Math.cos(st.a) * (d + l), cy + Math.sin(st.a) * (d + l)); c.stroke(); });
      }
      const k = eOut(seg(p, .35, .8)); c.globalAlpha = k; drawScaled(c, L.qr, cx, cy, .3 + .7 * k);
      const t = seg(p, .65, 1); c.globalAlpha = t; c.drawImage(L.top, 0, (1 - t) * 40);
    } },

  unroll: { dur: 1800, draw(c, L, p) {
    const a = eOut(seg(p, 0, .8)), hh = L.h * a, y0 = (L.h - hh) / 2;
    c.save(); c.beginPath(); c.rect(0, y0, L.w, hh); c.clip(); c.drawImage(L.final, 0, 0); c.restore();
    if (a < 1) for (const y of [y0 - 18, y0 + hh - 18]) {
      const g = c.createLinearGradient(0, y, 0, y + 36); g.addColorStop(0, '#4a2a0e'); g.addColorStop(.5, '#b07a3e'); g.addColorStop(1, '#4a2a0e');
      rr(c, 10, y, L.w - 20, 36, 18); c.fillStyle = g; c.fill();
    }
  } },

  flicker: { dur: 2100, draw(c, L, p, S, ms) {
    c.fillStyle = '#000'; c.fillRect(0, 0, L.w, L.h);
    const on = p > .85 || Math.random() < .2 + .7 * p;
    c.globalAlpha = on ? .55 + .45 * p : .05; c.drawImage(L.final, 0, 0); c.globalAlpha = 1;
    if (p < .9) { c.fillStyle = `rgba(140,0,0,${.3 * Math.abs(Math.sin(ms / 90)) * (1 - p)})`; c.fillRect(0, 0, L.w, L.h); }
  } },
};

let animRaf = 0;
function stopAnim() { cancelAnimationFrame(animRaf); animRaf = 0; }
function playAnim(L, onEnd) {
  stopAnim();
  const fx = ANIMS[L.anim] || ANIMS.fade, S = {};
  if (fx.init) fx.init(L, S);
  const t0 = performance.now();
  const step = (now) => {
    const ms = now - t0, p = Math.min(1, ms / fx.dur);
    ctx.save(); ctx.clearRect(0, 0, L.w, L.h); fx.draw(ctx, L, p, S, ms); ctx.restore();
    if (p < 1) animRaf = requestAnimationFrame(step);
    else { ctx.clearRect(0, 0, L.w, L.h); ctx.drawImage(L.final, 0, 0); animRaf = 0; if (onEnd) onEnd(); }
  };
  animRaf = requestAnimationFrame(step);
}

// Graba la animación del canvas como video (MP4 si el navegador puede, si no WebM).
let recording = false;
function recordVideo() {
  const L = state.layers, btn = $('dlVideo');
  if (!L || recording) return;
  const mime = ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm']
    .find((t) => window.MediaRecorder && MediaRecorder.isTypeSupported(t));
  if (!mime || !out.captureStream) { flash(btn, 'No disponible'); return; }
  recording = true; const label = btn.textContent; btn.textContent = 'Grabando…'; btn.disabled = true;
  const stream = out.captureStream(30);
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8e6 });
  const chunks = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.onstop = () => {
    stream.getTracks().forEach((t) => t.stop()); // cierra la captura del canvas
    saveBlob(new Blob(chunks, { type: mime }), fileBase() + (mime.includes('mp4') ? '.mp4' : '.webm'));
    recording = false; btn.textContent = label; btn.disabled = false;
  };
  rec.start();
  playAnim(L, () => {
    // mantener la imagen final 1,5 s para que el video no termine de golpe
    const t0 = performance.now();
    const hold = (now) => { ctx.drawImage(L.final, 0, 0); if (now - t0 < 1500) requestAnimationFrame(hold); else rec.stop(); };
    requestAnimationFrame(hold);
  });
}
function saveBlob(b, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); }

// ---------- PDF para imprimir (tamaño real o hoja de stickers) ----------
const PAPEL = { carta: [612, 792], a4: [595.28, 841.89] }; // en puntos (1 pt = 1/72")
const PT_CM = 72 / 2.54, MARGEN = 1 * PT_CM, SEP = 0.4 * PT_CM;
const fmtCm = (n) => (Math.round(n * 10) / 10).toString().replace('.', ',');
function pdfLayout() {
  const L = state.layers, ar = L ? L.h / L.w : H / W;
  const cm = +$('pdfCm').value, w = cm * PT_CM, h = w * ar;
  const [pw, ph] = PAPEL[$('pdfPapel').value];
  const fits = w <= pw - 2 * MARGEN && h <= ph - 2 * MARGEN;
  let cols = 1, rows = 1;
  if ($('pdfModo').value === 'hoja' && fits) {
    cols = Math.floor((pw - 2 * MARGEN + SEP) / (w + SEP));
    rows = Math.floor((ph - 2 * MARGEN + SEP) / (h + SEP));
  }
  const gw = cols * w + (cols - 1) * SEP, gh = rows * h + (rows - 1) * SEP;
  const x0 = (pw - gw) / 2, top = ph - (ph - gh) / 2, cells = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push({ x: x0 + c * (w + SEP), y: top - (r + 1) * h - r * SEP, w, h });
  return { pw, ph, cells, cm, hcm: cm * ar, fits };
}
function updatePdfSummary() {
  if ($('pdfPanel').hidden) return;
  const p = pdfLayout(), n = p.cells.length;
  $('pdfResumen').textContent = p.fits
    ? `${n === 1 ? '1 QR' : n + ' QR por hoja'} de ${fmtCm(p.cm)} × ${fmtCm(p.hcm)} cm`
    : 'Ese tamaño no cabe en la hoja: elige uno más pequeño.';
  $('dlPdf').disabled = !p.fits;
}
async function pdfImage(src) {
  const w = src.width, h = src.height, c = layer(w, h), k = c.getContext('2d', { willReadFrequently: true });
  k.fillStyle = '#fff'; k.fillRect(0, 0, w, h); k.drawImage(src, 0, 0);
  if ('CompressionStream' in window) {
    // sin pérdida: los píxeles tal cual, comprimidos (FlateDecode); los bordes del QR quedan nítidos
    const px = k.getImageData(0, 0, w, h).data, rgb = new Uint8Array(w * h * 3);
    for (let i = 0, j = 0; i < px.length; i += 4, j += 3) { rgb[j] = px[i]; rgb[j + 1] = px[i + 1]; rgb[j + 2] = px[i + 2]; }
    const z = await new Response(new Blob([rgb]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer();
    return { w, h, filter: 'FlateDecode', bytes: new Uint8Array(z) };
  }
  const b = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.95));
  return { w, h, filter: 'DCTDecode', bytes: new Uint8Array(await b.arrayBuffer()) };
}
function buildPdf(img, lay) {
  const enc = new TextEncoder(), parts = [], offs = [];
  let len = 0;
  const add = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
  const obj = (n, body) => { offs[n] = len; add(`${n} 0 obj\n`); body(); add('\nendobj\n'); };
  const f = (n) => n.toFixed(2);
  let cs = '';
  for (const c of lay.cells) {
    cs += `q ${f(c.w)} 0 0 ${f(c.h)} ${f(c.x)} ${f(c.y)} cm /Im0 Do Q\n`;
    // guía de corte punteada y suave alrededor de cada sticker
    if (lay.cells.length > 1) cs += `q 0.75 G 0.4 w [2 2] 0 d ${f(c.x)} ${f(c.y)} ${f(c.w)} ${f(c.h)} re S Q\n`;
  }
  add('%PDF-1.4\n%âãÏÓ\n');
  obj(1, () => add('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => add('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'));
  obj(3, () => add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f(lay.pw)} ${f(lay.ph)}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>`));
  obj(4, () => { add(`<< /Length ${enc.encode(cs).length} >>\nstream\n`); add(cs); add('\nendstream'); });
  obj(5, () => {
    add(`<< /Type /XObject /Subtype /Image /Width ${img.w} /Height ${img.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /${img.filter} /Length ${img.bytes.length} >>\nstream\n`);
    add(img.bytes); add('\nendstream');
  });
  const xref = len;
  add('xref\n0 6\n0000000000 65535 f \n' + offs.slice(1).map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join(''));
  add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, { type: 'application/pdf' });
}
async function downloadPdf() {
  const btn = $('dlPdf'), lay = pdfLayout();
  if (!state.layers || !lay.fits) return;
  btn.disabled = true; const t = btn.textContent; btn.textContent = 'Generando…';
  try {
    const img = await pdfImage(state.layers.final);
    const tipo = lay.cells.length > 1 ? `hoja-${lay.cells.length}` : 'uno';
    saveBlob(buildPdf(img, lay), `${fileBase()}-${$('pdfCm').value}cm-${tipo}.pdf`);
  } catch (e) { showWarn('No se pudo crear el PDF en este navegador. Descarga el PNG.'); }
  btn.textContent = t; btn.disabled = false;
}

// ---------- mis diseños (se guardan solo en este navegador) ----------
const LS_LAST = 'qr-ultimo', LS_SAVED = 'qr-disenos', MAX_SAVED = 12;
function lsGet(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }
function snapshot() {
  return { theme: state.theme.id, o: opts(), anim: $('anim').checked, logo: state.logo, logoSize: $('logoSize').value };
}
function applySnapshot(s, anim = true) {
  const th = THEMES.find((t) => t.id === s.theme) || THEMES[0], o = s.o || {};
  state.theme = th;
  COLOR_KEYS.forEach((k) => ($(k).value = /^#[0-9a-f]{6}$/i.test(o[k] || '') ? o[k] : th[k]));
  $('grad').checked = !!o.grad; $('frame').checked = o.frame !== false; $('deco').checked = o.deco !== false;
  $('anim').checked = s.anim !== false;
  $('font').value = FONTS[o.font] ? o.font : th.font;
  $('textScale').value = o.scale || 1;
  $('title').value = typeof o.title === 'string' ? o.title : th.title;
  $('sub').value = typeof o.sub === 'string' ? o.sub : th.sub;
  setChip('dotType', DOT_TYPES.some(([v]) => v === o.dotType) ? o.dotType : th.dotType);
  setChip('cornerType', CORNER_TYPES.some(([v]) => v === o.cornerType) ? o.cornerType : th.cornerType);
  state.logo = typeof s.logo === 'string' && s.logo.startsWith('data:image/') ? s.logo : null;
  $('logoSize').value = s.logoSize || 0.3;
  $('logoClear').hidden = $('logoSizeWrap').hidden = !state.logo;
  document.querySelectorAll('.theme').forEach((b) => b.classList.toggle('active', b.dataset.id === th.id));
  schedule(anim);
}
// recuerda el último diseño para la próxima visita (sin el contenido: puede haber contraseñas de WiFi)
let lastTimer = 0;
function saveLast() {
  clearTimeout(lastTimer);
  lastTimer = setTimeout(() => { const s = snapshot(); if (!lsSet(LS_LAST, s)) lsSet(LS_LAST, { ...s, logo: null }); }, 400);
}
function thumbOf(c) {
  const t = layer(96, Math.round(96 * c.height / c.width)), k = t.getContext('2d');
  k.drawImage(c, 0, 0, t.width, t.height);
  return t.toDataURL('image/jpeg', 0.75);
}
function renderSaved() {
  const box = $('misDisenos'), list = lsGet(LS_SAVED, []);
  box.textContent = '';
  list.forEach((d, i) => {
    const card = document.createElement('div'); card.className = 'diseno';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'diseno-abrir'; b.title = 'Usar este diseño';
    if (typeof d.thumb === 'string' && d.thumb.startsWith('data:image/')) { const im = new Image(); im.src = d.thumb; im.alt = ''; b.append(im); }
    const s = document.createElement('span'); s.textContent = d.name; b.append(s);
    b.onclick = () => applySnapshot(d.snap);
    const x = document.createElement('button'); x.type = 'button'; x.className = 'diseno-borrar'; x.textContent = '×';
    x.setAttribute('aria-label', `Borrar el diseño «${d.name}»`);
    x.onclick = () => {
      if (!confirm(`¿Borrar el diseño «${d.name}»?`)) return;
      const l = lsGet(LS_SAVED, []); l.splice(i, 1); lsSet(LS_SAVED, l); renderSaved();
    };
    card.append(b, x); box.append(card);
  });
}
function saveDesign(e) {
  e.preventDefault();
  if (!state.layers) return;
  const list = lsGet(LS_SAVED, []);
  const name = $('nombreDiseno').value.trim() || `Diseño ${list.length + 1}`;
  const item = { name, snap: snapshot(), thumb: thumbOf(state.layers.final) };
  const next = [item, ...list.filter((d) => d.name !== name)].slice(0, MAX_SAVED);
  if (!lsSet(LS_SAVED, next)) { showWarn('No hay espacio para guardar más: borra algún diseño o usa un logo más liviano.'); return; }
  $('nombreDiseno').value = '';
  renderSaved();
  flash(e.submitter || $('guardarForm').querySelector('button'), '¡Guardado!');
}

// ---------- app instalable y sin internet ----------
function wirePwa() {
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
  let ev = null; const b = $('instalar');
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ev = e; b.hidden = false; });
  b.onclick = async () => { if (!ev) return; ev.prompt(); try { await ev.userChoice; } catch {} ev = null; b.hidden = true; };
  addEventListener('appinstalled', () => (b.hidden = true));
}

// ---------- UI ----------
function applyTheme(th) {
  state.theme = th;
  COLOR_KEYS.forEach((k) => ($(k).value = th[k]));
  $('grad').checked = th.grad; $('font').value = th.font;
  $('title').value = th.title; $('sub').value = th.sub;
  setChip('dotType', th.dotType); setChip('cornerType', th.cornerType);
  document.querySelectorAll('.theme').forEach((b) => b.classList.toggle('active', b.dataset.id === th.id));
  schedule(true);
}
function setChip(group, val) {
  state[group] = val;
  $(group).querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.v === val));
}

function buildUI() {
  const tg = $('themes');
  THEMES.forEach((th) => {
    const b = document.createElement('button');
    b.className = 'theme'; b.dataset.id = th.id; b.dataset.tag = th.tag;
    const bg = th.brand
      ? (th.brand === 'holo' ? `radial-gradient(circle at 50% 45%, ${rgba(th.accent, .35)}, ${th.bg1} 70%)` : `linear-gradient(172deg, ${th.bg1} 66%, ${th.bg2} 66.5%)`)
      : th.id === 'manga' ? '#fff' : `linear-gradient(135deg,${th.bg1},${th.bg2})`;
    const border = th.brand === 'papel' ? th.textColor : th.accent;
    b.innerHTML = `<div class="sw" style="background:${bg}">${th.brand ? '<span class="nuevo">TU MARCA</span>' : ''}
      <span style="display:inline-block;width:32px;height:32px;border-radius:${th.cornerType === 'square' ? 4 : 10}px;background:${th.card};box-shadow:inset 0 0 0 6px ${th.card},inset 0 0 0 30px ${th.dots1};border:3px solid ${border}"></span></div>
      <div class="lbl">${th.name}<small>${th.tag}</small></div>`;
    b.onclick = () => applyTheme(th);
    // al pasar el ratón o tocar, adelanta la descarga de sus fuentes para que el cambio sea instantáneo
    b.addEventListener('pointerenter', () => ensureFontCss(themeFonts(th)), { once: true });
    tg.appendChild(b);
  });
  const tags = ['Todos', ...new Set(THEMES.map((th) => th.tag))];
  tags.forEach((tag, i) => {
    const c = document.createElement('button'); c.className = 'chip' + (i === 0 ? ' active' : ''); c.textContent = tag;
    c.onclick = () => {
      $('filtros').querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x === c));
      tg.querySelectorAll('.theme').forEach((x) => (x.hidden = tag !== 'Todos' && x.dataset.tag !== tag));
    };
    $('filtros').appendChild(c);
  });
  $('modo').onclick = () => {
    const claro = document.documentElement.classList.toggle('claro');
    try { localStorage.setItem('qr-modo', claro ? 'claro' : 'oscuro'); } catch (e) {}
  };
  Object.keys(FONTS).forEach((f) => { const op = new Option(f, f); op.style.fontFamily = f; $('font').add(op); });
  for (const [group, list] of [['dotType', DOT_TYPES], ['cornerType', CORNER_TYPES]]) {
    list.forEach(([v, l]) => { const c = document.createElement('button'); c.className = 'chip'; c.dataset.v = v; c.textContent = l;
      c.onclick = () => { setChip(group, v); schedule(); }; $(group).appendChild(c); });
  }
  document.querySelectorAll('.tab').forEach((t) => t.onclick = () => {
    state.tab = t.dataset.tab;
    document.querySelectorAll('.tab').forEach((x) => x.classList.toggle('active', x === t));
    document.querySelectorAll('.pane').forEach((p) => p.classList.toggle('active', p.dataset.pane === state.tab));
    schedule(true);
  });
  document.querySelectorAll('.controls input, .controls select, .controls textarea').forEach((el) => {
    if (el.type === 'file' || el.id === 'anim' || el.id === 'nombreDiseno') return;
    // el contenido anima al terminar de escribir; estilos y colores se ven al instante
    el.addEventListener('input', () => (el.closest('.pane') ? schedule(true, 700) : schedule()));
  });
}

// archivos
function fmtSize(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.ceil(b / 1024) + ' KB'; }
function uploadFile(file) {
  if (location.protocol === 'file:') { showWarn('Abre QR Studio con «Iniciar QR Studio.bat» para poder subir archivos.'); return; }
  const prog = $('progress'), bar = prog.firstElementChild, info = $('fileInfo');
  prog.hidden = false; bar.style.width = '0'; info.hidden = true;
  const xhr = new XMLHttpRequest();
  if (file.size > 300 * 1024 * 1024) { prog.hidden = true; showWarn('El archivo supera 300 MB. Súbelo a Drive y usa la pestaña Enlace.'); return; }
  xhr.open('POST', '/api/upload?name=' + encodeURIComponent(file.name));
  xhr.setRequestHeader('X-QR-Studio', '1');
  xhr.upload.onprogress = (e) => { if (e.lengthComputable) bar.style.width = (e.loaded / e.total * 100) + '%'; };
  xhr.onload = () => {
    prog.hidden = true;
    if (xhr.status !== 200) {
      let msg = 'No se pudo subir el archivo.';
      try { msg = JSON.parse(xhr.responseText).error || msg; } catch {}
      showWarn(msg); return;
    }
    const r = JSON.parse(xhr.responseText);
    state.fileUrl = r.url;
    const isImg = file.type.startsWith('image/');
    info.hidden = false;
    info.innerHTML = `${isImg ? `<img src="${r.localUrl}" alt="">` : ''}<div class="meta"><div class="name"></div>
      <div>${fmtSize(file.size)} · <a href="${r.localUrl}" target="_blank" rel="noopener">abrir</a></div>
      <div class="url"></div>${isImg ? '<button class="btn btn-secundario btn-chico" id="asLogo" style="margin-top:8px">Usar también como logo</button>' : ''}</div>`;
    info.querySelector('.name').textContent = file.name;
    info.querySelector('.url').textContent = r.url;
    if (isImg) $('asLogo').onclick = () => setLogo(file);
    if (/localhost/.test(r.url)) showWarn('No se detectó tu red WiFi: el QR solo abrirá en este PC.');
    schedule(true);
  };
  xhr.onerror = () => { prog.hidden = true; showWarn('Servidor no disponible. Abre «Iniciar QR Studio.bat».'); };
  xhr.send(file);
}
async function setLogo(file) {
  const done = (url) => { state.logo = url; $('logoClear').hidden = false; $('logoSizeWrap').hidden = false; schedule(); };
  try {
    // se reduce a 400 px: en el QR ocupa menos de eso, y así el diseño guardado pesa poco
    const bmp = await createImageBitmap(file), k = Math.min(1, 400 / Math.max(bmp.width, bmp.height));
    const c = layer(Math.round(bmp.width * k), Math.round(bmp.height * k));
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); bmp.close();
    done(c.toDataURL('image/png'));
  } catch {
    const fr = new FileReader(); fr.onload = () => done(fr.result); fr.readAsDataURL(file); // p. ej. SVG
  }
}

function wireFiles() {
  const drop = $('drop');
  $('fileInput').onchange = (e) => e.target.files[0] && uploadFile(e.target.files[0]);
  ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', (e) => e.dataTransfer.files[0] && uploadFile(e.dataTransfer.files[0]));
  $('logoInput').onchange = (e) => e.target.files[0] && setLogo(e.target.files[0]);
  $('logoClear').onclick = () => { state.logo = null; $('logoInput').value = ''; $('logoClear').hidden = true; $('logoSizeWrap').hidden = true; schedule(); };
}

function fileBase() { return 'qr-' + state.theme.id + '-' + Date.now().toString(36); }
function wireActions() {
  const finalCanvas = () => (state.layers ? state.layers.final : out);
  $('dlPng').onclick = () => finalCanvas().toBlob((b) => saveBlob(b, fileBase() + '.png'));
  $('dlVideo').onclick = recordVideo;
  $('replay').onclick = () => state.layers && playAnim(state.layers);
  $('dlSvg').onclick = async () => { const qr = await makeQR(buildData() || 'https://ejemplo.com', opts(), 1000, 'svg'); qr.download({ name: fileBase(), extension: 'svg' }); };
  $('copy').onclick = () => finalCanvas().toBlob(async (b) => {
    try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': b })]); flash($('copy'), '¡Copiado!'); }
    catch { flash($('copy'), 'No disponible'); }
  });
  $('dlPdfToggle').onclick = () => {
    const p = $('pdfPanel'); p.hidden = !p.hidden;
    $('dlPdfToggle').setAttribute('aria-expanded', String(!p.hidden));
    updatePdfSummary();
  };
  ['pdfCm', 'pdfModo', 'pdfPapel'].forEach((id) => ($(id).onchange = updatePdfSummary));
  $('dlPdf').onclick = downloadPdf;
  $('guardarForm').onsubmit = saveDesign;
}
function flash(btn, txt) { const t = btn.textContent; btn.textContent = txt; setTimeout(() => (btn.textContent = t), 1400); }

async function checkServer() {
  const el = $('serverState');
  try {
    // el servidor local siempre usa un puerto (p. ej. :5190); la web publicada no, así que ni lo consulta
    if (!location.port) throw new Error('en línea');
    const r = await (await fetch('/api/info')).json();
    el.className = 'estado ok';
    el.textContent = r.ips.length ? `En tu WiFi: ${r.ips[0]}:${r.port}` : 'Servidor activo (sin WiFi)';
  } catch {
    // Versión publicada en internet (sin servidor propio): no hay dónde guardar archivos.
    el.textContent = 'Versión en línea';
    $('drop').hidden = true;
    const n = document.querySelector('[data-pane="file"] .nota');
    n.innerHTML = 'Para crear el QR de un archivo o imagen, súbelo a <b>Google Drive</b>, <b>Dropbox</b> o <b>OneDrive</b>, copia el enlace para compartir y pégalo en la pestaña <b>Enlace</b>. La subida directa solo funciona en la versión local (<b>Iniciar QR Studio.bat</b>).';
  }
}

buildUI(); wireFiles(); wireActions(); wirePwa(); checkServer(); renderSaved();
const last = lsGet(LS_LAST, null);
if (last && last.theme) applySnapshot(last); else applyTheme(THEMES[0]);
document.fonts.ready.then(() => schedule(true));
})();
