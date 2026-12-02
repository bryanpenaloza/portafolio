// Íconos dibujados en SVG (apps del dock, herramientas, carpetas, papelera y barra de menús).
// Cada "__" se reemplaza por un id único, para que los degradados no choquen entre copias.

const ICONOS = {
  // ---------- Sistema ----------
  carpeta: `<svg viewBox="0 0 100 80"><defs>
    <linearGradient id="__a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb3f7"/><stop offset="1" stop-color="#2f8de6"/></linearGradient>
    <linearGradient id="__b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#5cb2f5"/></linearGradient></defs>
    <path d="M6 14q0-6 6-6h23.5q3 0 5 2.2L44 14h44q6 0 6 6v50q0 6-6 6H12q-6 0-6-6z" fill="url(#__a)"/>
    <rect class="c-hoja c-hoja-2" x="15" y="16" width="70" height="30" rx="3" fill="#e4eefb"/>
    <rect class="c-hoja" x="12" y="18" width="76" height="30" rx="3" fill="#fff" opacity=".96"/>
    <g class="c-frente"><path d="M6 30q0-6 6-6h76q6 0 6 6v40q0 6-6 6H12q-6 0-6-6z" fill="url(#__b)"/>
    <path d="M12 24.6h76q5.4 0 5.4 5.4" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/>
    <path d="M6.6 70V30" stroke="#fff" stroke-opacity=".25"/></g></svg>`,

  documento: `<svg viewBox="0 0 80 100"><defs>
    <linearGradient id="__a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f1f1f4"/></linearGradient></defs>
    <path d="M10 4h40l24 24v64q0 4-4 4H10q-4 0-4-4V8q0-4 4-4z" fill="url(#__a)" stroke="#cfcfd6" stroke-width="1.2"/>
    <path d="M50 4v18q0 6 6 6h18" fill="#e7e7ec" stroke="#cfcfd6" stroke-width="1.2"/>
    <g stroke="#c2c2ca" stroke-width="3" stroke-linecap="round"><path d="M18 44h44M18 53h44M18 62h44M18 71h44M18 80h28"/></g></svg>`,

  papelera: `<svg viewBox="0 0 100 100"><defs>
    <linearGradient id="__a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9d9de"/><stop offset=".35" stop-color="#fbfbfd"/><stop offset=".7" stop-color="#ececf0"/><stop offset="1" stop-color="#c4c4cb"/></linearGradient>
    <linearGradient id="__b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e8e96"/><stop offset="1" stop-color="#c9c9cf"/></linearGradient>
    <clipPath id="__c"><path d="M22 22h56l-5.6 68q-.4 5-5.4 5H33q-5 0-5.4-5z"/></clipPath></defs>
    <path d="M22 22h56l-5.6 68q-.4 5-5.4 5H33q-5 0-5.4-5z" fill="url(#__a)" opacity=".96"/>
    <g clip-path="url(#__c)" stroke="#b3b3bb" stroke-width="1"><path d="M30 22l4 74M38 22l2.6 74M46 22l1.2 74M54 22l-1.2 74M62 22l-2.6 74M70 22l-4 74"/>
    <path d="M20 34h60M20 46h60M20 58h60M20 70h60M20 82h60" stroke-opacity=".55"/></g>
    <path d="M22 22h56l-5.6 68q-.4 5-5.4 5H33q-5 0-5.4-5z" fill="none" stroke="#a7a7af" stroke-width="1.2"/>
    <ellipse cx="50" cy="22" rx="30" ry="6" fill="#f4f4f7" stroke="#a9a9b1" stroke-width="1.4"/>
    <ellipse cx="50" cy="22.6" rx="25" ry="3.6" fill="url(#__b)"/>
    <path d="M34 30l3 58" stroke="#fff" stroke-width="3" stroke-opacity=".7" stroke-linecap="round"/></svg>`,

  // ---------- Apps del dock ----------
  finder: `<svg viewBox="0 0 100 100"><defs>
    <linearGradient id="__a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b9bf6"/><stop offset="1" stop-color="#0d63dc"/></linearGradient>
    <linearGradient id="__b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9e8ff"/><stop offset="1" stop-color="#6cc5fb"/></linearGradient>
    <clipPath id="__c"><rect x="4" y="4" width="92" height="92" rx="21"/></clipPath></defs>
    <g clip-path="url(#__c)"><rect x="4" y="4" width="92" height="92" fill="url(#__a)"/>
    <path d="M0 0h55c-7 16-9 32-5 46-7 3-10 7-3 10-2 14-1 28 4 44H0z" fill="url(#__b)"/></g>
    <g fill="none" stroke="#0f2747" stroke-width="5" stroke-linecap="round"><path d="M31 30v13M70 30v13"/><path d="M24 66c16 11 36 11 52 0" stroke-width="4.4"/></g></svg>`,

  fotos: `<svg viewBox="0 0 100 100"><defs><linearGradient id="__a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ececf0"/></linearGradient></defs>
    <rect x="4" y="4" width="92" height="92" rx="21" fill="url(#__a)"/>
    <g style="mix-blend-mode:multiply" opacity=".88">
    <ellipse cx="50" cy="31" rx="11" ry="18" fill="#f9b800"/>
    <ellipse cx="50" cy="31" rx="11" ry="18" fill="#f7831e" transform="rotate(45 50 50)"/>
    <ellipse cx="50" cy="31" rx="11" ry="18" fill="#f2433b" transform="rotate(90 50 50)"/>
    <ellipse cx="50" cy="31" rx="11" ry="18" fill="#d9419c" transform="rotate(135 50 50)"/>
    <ellipse cx="50" cy="31" rx="11" ry="18" fill="#9a55d6" transform="rotate(180 50 50)"/>
    <ellipse cx="50" cy="31" rx="11" ry="18" fill="#4a79ea" transform="rotate(225 50 50)"/>
    <ellipse cx="50" cy="31" rx="11" ry="18" fill="#33b8dc" transform="rotate(270 50 50)"/>
    <ellipse cx="50" cy="31" rx="11" ry="18" fill="#6cc24a" transform="rotate(315 50 50)"/></g></svg>`,

  notas: `<svg viewBox="0 0 100 100"><defs>
    <linearGradient id="__a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#fbc400"/></linearGradient>
    <clipPath id="__c"><rect x="4" y="4" width="92" height="92" rx="21"/></clipPath></defs>
    <g clip-path="url(#__c)"><rect x="4" y="4" width="92" height="92" fill="#fbfbfa"/><rect x="4" y="4" width="92" height="28" fill="url(#__a)"/>
    <path d="M4 32h92" stroke="#d9a400" stroke-width="1"/>
    <g stroke="#d6d6d6" stroke-width="2"><path d="M4 50h92M4 66h92M4 82h92"/></g>
    <path d="M10 38h80" stroke="#bdbdbd" stroke-width="2.4" stroke-dasharray="1 4.6" stroke-linecap="round"/></g></svg>`,

  mail: `<svg viewBox="0 0 100 100"><defs>
    <linearGradient id="__a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58c4ff"/><stop offset="1" stop-color="#1673f2"/></linearGradient>
    <linearGradient id="__b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e4eefc"/></linearGradient></defs>
    <rect x="4" y="4" width="92" height="92" rx="21" fill="url(#__a)"/>
    <rect x="18" y="30" width="64" height="42" rx="5" fill="url(#__b)"/>
    <path d="M19.5 32.5 50 55l30.5-22.5" fill="none" stroke="#9fb8de" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M20 70l22-19M80 70 58 51" stroke="#c9d6ea" stroke-width="2"/></svg>`,

  servicios: `<svg viewBox="0 0 100 100"><defs>
    <linearGradient id="__a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb84d"/><stop offset="1" stop-color="#ff7a00"/></linearGradient></defs>
    <rect x="4" y="4" width="92" height="92" rx="21" fill="url(#__a)"/>
    <path d="M39 34v-5q0-5 5-5h12q5 0 5 5v5" fill="none" stroke="#fff" stroke-width="5"/>
    <rect x="20" y="34" width="60" height="42" rx="7" fill="#fff"/>
    <path d="M20 52h60" stroke="#ffb35c" stroke-width="3"/><rect x="45" y="47" width="10" height="10" rx="2" fill="#ff8a1c"/></svg>`,

  web: `<svg viewBox="0 0 100 100"><defs>
    <linearGradient id="__a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e9e9ee"/></linearGradient>
    <radialGradient id="__b" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#5fd0ff"/><stop offset="1" stop-color="#0f6fe8"/></radialGradient></defs>
    <rect x="4" y="4" width="92" height="92" rx="21" fill="url(#__a)"/>
    <circle cx="50" cy="50" r="38" fill="url(#__b)"/>
    <g stroke="#fff" stroke-opacity=".85" stroke-width="1.6"><path d="M50 15v7M50 78v7M15 50h7M78 50h7"/>
    <path d="M25.3 25.3l3.5 3.5M71.2 71.2l3.5 3.5M25.3 74.7l3.5-3.5M71.2 28.8l3.5-3.5" stroke-width="1.2"/></g>
    <path d="M50 50 70 30 54 54z" fill="#ff3b30"/><path d="M50 50 30 70 46 46z" fill="#fff"/></svg>`,

  whatsapp: `<svg viewBox="0 0 100 100"><defs><linearGradient id="__a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#61f47d"/><stop offset="1" stop-color="#1fbf54"/></linearGradient></defs>
    <rect x="4" y="4" width="92" height="92" rx="21" fill="url(#__a)"/>
    <path d="M50 22c15.5 0 28 12.5 28 28S65.5 78 50 78c-5 0-9.6-1.3-13.7-3.6L23 78l3.7-12.9C24 61 22 55.7 22 50c0-15.5 12.5-28 28-28z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40.5 37.5c1-1 2.6-1 3.3.3l2.6 5c.5 1 .2 2.2-.6 2.9l-1.6 1.4c1.6 3.6 4.4 6.4 8 8l1.4-1.6c.7-.8 1.9-1.1 2.9-.6l5 2.6c1.3.7 1.3 2.3.3 3.3l-1.8 1.8c-2 2-5.2 2.5-7.8 1.2-6.6-3.2-11.5-8.1-14.7-14.7-1.3-2.6-.8-5.8 1.2-7.8z" fill="#fff"/></svg>`,

  // Ícono de app de TikTok: fondo negro y la nota blanca con sus bordes cian y rojo
  tiktok: `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="21" fill="#010101"/>
    <path transform="translate(25.4 22.6) scale(2.12)" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="#25f4ee"/>
    <path transform="translate(28.6 25.8) scale(2.12)" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="#fe2c55"/>
    <path transform="translate(27 24.2) scale(2.12)" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="#fff"/></svg>`,
  // Ícono de app de Facebook: fondo azul y la "f" blanca
  facebook: `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="21" fill="#0866ff"/>
    <path d="M57.5 96V61h10.6l2-12.5H57.5v-7.3c0-3.6 1.7-6.4 7-6.4h6V23.6c-1.6-.3-5.4-.7-9.3-.7-10.4 0-16.8 6.1-16.8 17.4v8.2H33.2V61h11.2v35z" fill="#fff"/></svg>`,
  instagram: `<svg viewBox="0 0 100 100"><defs>
    <radialGradient id="__a" cx=".28" cy="1.05" r="1.25"><stop offset="0" stop-color="#fdd35b"/><stop offset=".25" stop-color="#fc9440"/><stop offset=".5" stop-color="#e83a6b"/><stop offset=".75" stop-color="#c331a5"/><stop offset="1" stop-color="#5b5bd6"/></radialGradient></defs>
    <rect x="4" y="4" width="92" height="92" rx="21" fill="url(#__a)"/>
    <rect x="24" y="24" width="52" height="52" rx="15" fill="none" stroke="#fff" stroke-width="5.6"/>
    <circle cx="50" cy="50" r="12.5" fill="none" stroke="#fff" stroke-width="5.6"/><circle cx="66" cy="34" r="3.6" fill="#fff"/></svg>`,

  // ---------- Herramientas ----------
  photoshop: adobe("Ps", "#001e36", "#31a8ff"),
  illustrator: adobe("Ai", "#330000", "#ff9a00"),
  indesign: adobe("Id", "#49021f", "#ff3366"),
  premiere: adobe("Pr", "#00005b", "#9999ff"),
  audition: adobe("Au", "#002b2b", "#00e4bb"),

  davinci: `<svg viewBox="0 0 100 100"><defs>
    <linearGradient id="__a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a3e"/><stop offset="1" stop-color="#141416"/></linearGradient>
    <linearGradient id="__r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#f0452b"/></linearGradient>
    <linearGradient id="__g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c8f25a"/><stop offset="1" stop-color="#2fbf5b"/></linearGradient>
    <linearGradient id="__b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5fd4ff"/><stop offset="1" stop-color="#2463e6"/></linearGradient></defs>
    <rect x="4" y="4" width="92" height="92" rx="21" fill="url(#__a)"/>
    <g style="mix-blend-mode:screen"><circle cx="50" cy="37" r="17" fill="url(#__r)"/><circle cx="38.5" cy="57" r="17" fill="url(#__b)"/><circle cx="61.5" cy="57" r="17" fill="url(#__g)"/></g></svg>`,

  canva: `<svg viewBox="0 0 100 100"><defs><linearGradient id="__a" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#00c4cc"/><stop offset=".55" stop-color="#5a32fa"/><stop offset="1" stop-color="#7d2ae8"/></linearGradient></defs>
    <rect x="4" y="4" width="92" height="92" rx="21" fill="url(#__a)"/>
    <text x="49" y="67" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="52" fill="#fff">C</text></svg>`,

  capcut: `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="21" fill="#0b0b0c"/>
    <g fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"><path d="M26 34h48v8L50 50l24 8v8H26v-8l24-8-24-8z"/></g></svg>`,

  // ---------- Barra de menús ----------
  buscar: `<svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m12.6 12.6 4.4 4.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  wifi: `<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 15.6 12.2 13.4a3.1 3.1 0 0 0-4.4 0z"/><path d="M5.5 11.1a6.4 6.4 0 0 1 9 0l-1.2 1.2a4.7 4.7 0 0 0-6.6 0z"/><path d="M3.1 8.7a9.8 9.8 0 0 1 13.8 0l-1.2 1.2a8.1 8.1 0 0 0-11.4 0z"/></svg>`,
  bateria: `<svg viewBox="0 0 28 14"><rect x=".8" y=".8" width="23" height="12.4" rx="3.6" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2"/><rect x="2.6" y="2.6" width="16" height="8.8" rx="2" fill="currentColor"/><path d="M25.6 5v4c.9-.3 1.4-1 1.4-2s-.5-1.7-1.4-2z" fill="currentColor" fill-opacity=".45"/></svg>`,
  control: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="4" width="15" height="5" rx="2.5"/><rect x="2.5" y="11" width="15" height="5" rx="2.5"/><circle cx="6" cy="6.5" r="1.3" fill="currentColor"/><circle cx="14" cy="13.5" r="1.3" fill="currentColor"/></svg>`,
  logo: `<svg viewBox="0 0 16 16"><path d="M8 0l1.6 5.2L15 4 10.8 8 15 12l-5.4-1.2L8 16l-1.6-5.2L1 12l4.2-4L1 4l5.4 1.2z" fill="currentColor"/></svg>`,
};

// El ícono de app de WhatsApp para el dock (el original descargado es el logo, sin cuadro)
ICONOS["whatsapp-app"] = ICONOS.whatsapp;

// Íconos estilo Adobe: cuadro oscuro con dos letras de color
function adobe(letras, fondo, color) {
  return `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="21" fill="${fondo}"/>
    <text x="50" y="65" text-anchor="middle" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-weight="600" font-size="42" letter-spacing="-1" fill="${color}">${letras}</text></svg>`;
}

// Nombre de herramienta → ícono (para "Sobre mí")
const HERRAMIENTAS = {
  photoshop: "photoshop",
  illustrator: "illustrator",
  indesign: "indesign",
  premiere: "premiere",
  "premiere pro": "premiere",
  audition: "audition",
  davinci: "davinci",
  "davinci resolve": "davinci",
  canva: "canva",
  capcut: "capcut",
};

// Íconos originales descargados (Wikimedia Commons) en img/iconos/.
// Si un nombre está aquí se usa la imagen; si no, el dibujo SVG de arriba.
const ICONOS_ORIGINALES = {
  finder: "img/iconos/finder.png",
  notas: "img/iconos/notas.png",
  mail: "img/iconos/mail.png",
  photoshop: "img/iconos/photoshop.png",
  illustrator: "img/iconos/illustrator.png",
  indesign: "img/iconos/indesign.png",
  premiere: "img/iconos/premiere.png",
  audition: "img/iconos/audition.png",
  davinci: "img/iconos/davinci.png",
  capcut: "img/iconos/capcut.png",
  instagram: "img/iconos/instagram.png",
  whatsapp: "img/iconos/whatsapp.png",
  // Documentos del escritorio: hoja de macOS con el ícono de la app (Contactos y TextEdit de macOS)
  "doc-sobre": "img/iconos/doc-sobre.png",
  "doc-servicios": "img/iconos/doc-servicios.png",
  contactos: "img/iconos/contactos.png",
  textedit: "img/iconos/textedit.png",
};

let idIcono = 0;
function svgIcono(nombre) {
  if (ICONOS_ORIGINALES[nombre]) return `<img src="${ICONOS_ORIGINALES[nombre]}" alt="" draggable="false" class="icono-original icono-${nombre}">`;
  let svg = ICONOS[nombre] || ICONOS.documento;
  // Íconos de app (cuadro redondeado): se dibujan en la cuadrícula de Apple, ocupando ~82% del cuadro
  if (svg.includes('rx="21"')) svg = svg.replace('<svg viewBox="0 0 100 100"', '<svg class="app" viewBox="-6 -6 112 112"');
  idIcono++;
  return svg.replaceAll("__", `i${idIcono}_`);
}
