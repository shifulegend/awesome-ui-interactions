/* The icon set: drawn for this collection on a 24px grid with a 3px safe margin,
   round caps and joins, 2.5px corner radius, and no fills, so it matches the type.
   Every path is written so it can be drawn on and off (see icSwap in core.js). */
const P = {
  // Arrows and chevrons
  arR: '<path d="M4.5 12h15"/><path d="m13.5 6 6 6-6 6"/>',
  arL: '<path d="M19.5 12h-15"/><path d="m10.5 6-6 6 6 6"/>',
  arU: '<path d="M12 19.5v-15"/><path d="m6 10.5 6-6 6 6"/>',
  arD: '<path d="M12 4.5v15"/><path d="m6 13.5 6 6 6-6"/>',
  up: '<path d="M12 20V5"/><path d="m5.5 11.5 6.5-6.5 6.5 6.5"/>',
  chR: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
  chL: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
  chU: '<path d="m5.5 14.5 6.5-6.5 6.5 6.5"/>',
  chD: '<path d="m5.5 9.5 6.5 6.5 6.5-6.5"/>',
  ext: '<path d="M10 5H7.5A2.5 2.5 0 0 0 5 7.5v9A2.5 2.5 0 0 0 7.5 19h9a2.5 2.5 0 0 0 2.5-2.5V14"/><path d="M14 4.5h5.5V10"/><path d="m19 5-7.5 7.5"/>',
  refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3l2.2 2.1"/><path d="M19.5 4v4.8h-4.8"/>',
  undo: '<path d="M8.5 6 4.5 10l4 4"/><path d="M4.5 10H15a4.5 4.5 0 0 1 0 9h-3"/>',
  redo: '<path d="m15.5 6 4 4-4 4"/><path d="M19.5 10H9a4.5 4.5 0 0 0 0 9h3"/>',
  // Marks
  check: '<path d="m4.5 12.5 4.8 4.8L19.5 7"/>',
  x: '<path d="m6 6 12 12"/><path d="M18 6 6 18"/>',
  plus: '<path d="M12 4.5v15"/><path d="M4.5 12h15"/>',
  minus: '<path d="M4.5 12h15"/>',
  dots: '<path d="M5.5 12h.01"/><path d="M12 12h.01"/><path d="M18.5 12h.01"/>',
  dotsV: '<path d="M12 5.5v.01"/><path d="M12 12v.01"/><path d="M12 18.5v.01"/>',
  menu: '<path d="M4.5 7h15"/><path d="M4.5 12h15"/><path d="M4.5 17h15"/>',
  grip: '<path d="M9 6h.01"/><path d="M15 6h.01"/><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M9 18h.01"/><path d="M15 18h.01"/>',
  filter: '<path d="M4.5 6.5h15"/><path d="M7.5 12h9"/><path d="M10.5 17.5h3"/>',
  sort: '<path d="M7.5 4.5v15"/><path d="m4.5 16.5 3 3 3-3"/><path d="M16.5 19.5v-15"/><path d="m13.5 7.5 3-3 3 3"/>',
  // Status
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><path d="M12 7.75v.01"/>',
  warn: '<path d="M10.3 4.6a2 2 0 0 1 3.4 0l7.1 12.4a2 2 0 0 1-1.7 3H4.9a2 2 0 0 1-1.7-3z"/><path d="M12 9.5v4"/><path d="M12 16.75v.01"/>',
  alert: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5"/><path d="M12 16.25v.01"/>',
  okc: '<circle cx="12" cy="12" r="8.5"/><path d="m8 12.3 2.8 2.8L16.2 9.6"/>',
  xc: '<circle cx="12" cy="12" r="8.5"/><path d="m9 9 6 6"/><path d="m15 9-6 6"/>',
  sparkle:
    '<path d="M12 3.5c.7 4.6 2.6 6.6 7.5 8.5-4.9 1.9-6.8 3.9-7.5 8.5-.7-4.6-2.6-6.6-7.5-8.5 4.9-1.9 6.8-3.9 7.5-8.5z"/>',
  bolt: '<path d="M13 3.5 5.5 13.5H12l-1 7 7.5-10H12z"/>',
  // Objects
  search: '<circle cx="10.75" cy="10.75" r="6.25"/><path d="m15.5 15.5 4 4"/>',
  bin: '<path d="M4.5 7h15"/><path d="M9.5 7V5.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V7"/><path d="M6.5 7l.8 11a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9L17.5 7"/><path d="M10.25 11v5"/><path d="M13.75 11v5"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 5.5A1.5 1.5 0 0 0 14 4.5H6.5a2 2 0 0 0-2 2V14a1.5 1.5 0 0 0 1 1.5"/>',
  edit: '<path d="M14.5 5.5 18.5 9.5"/><path d="M5 19l.8-3.8L16.2 4.8a1.4 1.4 0 0 1 2 0l1 1a1.4 1.4 0 0 1 0 2L8.8 18.2z"/>',
  bell: '<path d="M6.5 16.5v-5a5.5 5.5 0 0 1 11 0v5l1.5 1.5H5z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
  bellOff:
    '<path d="M8.6 6.4A5.5 5.5 0 0 1 17.5 11v4"/><path d="M6.5 10.5v6L5 18h12"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/><path d="m4 4 16 16"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:
    '<path d="M9.9 5.8A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.6 3.4"/><path d="M6.6 7.3C4 9.1 2.5 12 2.5 12S6 18.5 12 18.5a9 9 0 0 0 4.4-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="m4 4 16 16"/>',
  send: '<path d="M20 4 10.5 13.5"/><path d="M20 4l-5.8 16-3.7-6.5L4 9.8z"/>',
  pin: '<path d="M9 4h6l-1 5.5 3.5 3.5h-11L10 9.5z"/><path d="M12 13v7"/>',
  mapPin:
    '<path d="M12 20.5s6.5-5.6 6.5-10.5a6.5 6.5 0 0 0-13 0c0 4.9 6.5 10.5 6.5 10.5z"/><circle cx="12" cy="10" r="2.25"/>',
  star: '<path d="m12 4 2.4 5 5.4.7-4 3.8 1 5.4L12 16.3l-4.8 2.6 1-5.4-4-3.8 5.4-.7z"/>',
  heart:
    '<path d="M12 19.5S4 14.8 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2c0 5.6-8 10.3-8 10.3z"/>',
  thumb:
    '<path d="M7.5 11v8.5H5a1 1 0 0 1-1-1V12a1 1 0 0 1 1-1z"/><path d="M7.5 11 11 4.5a2 2 0 0 1 3 2.2l-.8 3.8h4.9a2 2 0 0 1 2 2.4l-1.3 5.6a2 2 0 0 1-2 1.5H7.5"/>',
  bookmark: '<path d="M7 4.5h10a1 1 0 0 1 1 1v14l-6-4-6 4v-14a1 1 0 0 1 1-1z"/>',
  book: '<path d="M4.5 5.5c2.5-1 5-1 7.5.5v14c-2.5-1.5-5-1.5-7.5-.5z"/><path d="M19.5 5.5c-2.5-1-5-1-7.5.5v14c2.5-1.5 5-1.5 7.5-.5z"/>',
  file: '<path d="M13.5 3.5H7a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8.5z"/><path d="M13.5 3.5v5h5"/>',
  folder:
    '<path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z"/>',
  clip: '<path d="m19.5 11.5-7.4 7.4a4.6 4.6 0 0 1-6.5-6.5l8-8a3.1 3.1 0 0 1 4.4 4.4l-8 8a1.6 1.6 0 0 1-2.2-2.2l7.2-7.2"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
  chat: '<path d="M5.5 5h13A1.5 1.5 0 0 1 20 6.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17A1.5 1.5 0 0 1 4 15.5v-9A1.5 1.5 0 0 1 5.5 5z"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6"/>',
  user: '<circle cx="12" cy="8.5" r="3.75"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  users:
    '<circle cx="9" cy="9" r="3.25"/><path d="M3 19.5a6 6 0 0 1 12 0"/><path d="M15.5 5.9a3.25 3.25 0 0 1 0 6.2"/><path d="M17.5 14a6 6 0 0 1 3.5 5.5"/>',
  spk: '<path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z"/>',
  vol: '<path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  mute: '<path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z"/><path d="m16 9.5 5 5"/><path d="m21 9.5-5 5"/>',
  mic: '<rect x="9" y="3.5" width="6" height="10.5" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v2.5"/>',
  play: '<path d="M7.5 5.3v13.4a.8.8 0 0 0 1.2.7l10.7-6.7a.8.8 0 0 0 0-1.4L8.7 4.6a.8.8 0 0 0-1.2.7z"/>',
  pause: '<path d="M8.5 5v14"/><path d="M15.5 5v14"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2.5"/>',
  img: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.75"/><path d="m20.5 15.5-4.5-4.5-8.5 8.5"/>',
  camera:
    '<path d="M4.5 8h2.8l1.5-2.5h6.4L16.7 8h2.8a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.25"/>',
  cloud: '<path d="M7.5 18.5a4.5 4.5 0 0 1-.4-9 5.5 5.5 0 0 1 10.6 1.4 3.8 3.8 0 0 1-.7 7.6z"/>',
  upload:
    '<path d="M12 15V4.5"/><path d="m7.5 9 4.5-4.5L16.5 9"/><path d="M4.5 15v3.5a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V15"/>',
  download:
    '<path d="M12 4.5V15"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 15v3.5a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V15"/>',
  share:
    '<circle cx="17.5" cy="6" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17.5" cy="18" r="2.5"/><path d="m8.7 10.8 6.6-3.6"/><path d="m8.7 13.2 6.6 3.6"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  unlock:
    '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 6.8-1.2"/>',
  key: '<circle cx="8" cy="15" r="3.75"/><path d="m10.7 12.3 8.3-8.3"/><path d="m16 7 2.5 2.5"/>',
  calendar:
    '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16"/><path d="M8.5 3.5v4"/><path d="M15.5 3.5v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  tag: '<path d="M4 5v5.6a1.5 1.5 0 0 0 .4 1l7.6 7.6a1.5 1.5 0 0 0 2.1 0l5.1-5.1a1.5 1.5 0 0 0 0-2.1L11.6 4.4a1.5 1.5 0 0 0-1-.4H5a1 1 0 0 0-1 1z"/><path d="M8.25 8.25h.01"/>',
  flag: '<path d="M5.5 20.5V4.5"/><path d="M5.5 5c4-2 7 2 11 0v8.5c-4 2-7-2-11 0"/>',
  globe:
    '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5S9.6 5.9 12 3.5z"/>',
  cart: '<path d="M3.5 4.5h2l2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.3a1.5 1.5 0 0 0 1.4-1.1l1.6-6.1H6.4"/><circle cx="9.5" cy="19.75" r="1"/><circle cx="17" cy="19.75" r="1"/>',
  code: '<path d="m8.5 7-5 5 5 5"/><path d="m15.5 7 5 5-5 5"/><path d="m13.5 4.5-3 15"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  list: '<path d="M9 7h11"/><path d="M9 12h11"/><path d="M9 17h11"/><path d="M4.5 7h.01"/><path d="M4.5 12h.01"/><path d="M4.5 17h.01"/>',
  layers:
    '<path d="m12 4 8.5 4.5L12 13 3.5 8.5z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5"/><path d="m3.5 16.5 8.5 4.5 8.5-4.5"/>',
  moon: '<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/>',
  sun: '<circle cx="12" cy="12" r="3.75"/><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1"/>',
  smile:
    '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4.2 4.2 0 0 0 7 0"/><path d="M9 9.75v.01"/><path d="M15 9.75v.01"/>',
  shield: '<path d="M12 3.5 5 6v5.5c0 4.3 3 7.6 7 9 4-1.4 7-4.7 7-9V6z"/>',
  logout:
    '<path d="M14.5 4.5h3a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5h-3"/><path d="M10 8 6 12l4 4"/><path d="M6 12h9"/>',
  phone:
    '<path d="M5.5 4h3l1.5 4-2 1.3a10 10 0 0 0 6.7 6.7L16 14l4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 4 5.6 1.5 1.5 0 0 1 5.5 4z"/>',
  wifi: '<path d="M3.5 9.5a12 12 0 0 1 17 0"/><path d="M6.5 12.7a7.7 7.7 0 0 1 11 0"/><path d="M9.5 15.8a3.5 3.5 0 0 1 5 0"/><path d="M12 19h.01"/>',
};
const ICONS = Object.keys(P);
