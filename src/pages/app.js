/* The working demo screen. Each pane names a gallery piece in data-part; the piece is started
   with its own code, exactly as on its card. Only its words change to fit the trip (WORDS), and
   a few pieces are wired to each other so the screen behaves like one app. */
const PART = Object.fromEntries(UI.map((x) => [x.key, x]));

// New words for a piece: pre runs before the piece starts, post after.
const WORDS = {
  '01-buttons/000-button': {
    pre(el, t = 'Book train and hotel') {
      q(el, '.tx').textContent = q(el, '.rl').textContent = t;
      q(el, '.lt').innerHTML = [...t].map((c, i) => `<i style="--i:${i}">${c}</i>`).join('');
      q(el, '.ok').lastChild.textContent = ' Booked';
    },
  },
  '02-toggles/000-switch': {
    post(el) {
      q(el, '.lbl').textContent = 'Offline maps';
      q(el, '.s').setAttribute('aria-label', 'Offline maps');
    },
  },
  '08-search/000-search': {
    pre(el) {
      const i = q(el, '.in');
      i.placeholder = 'Search what to pack';
      i.setAttribute('aria-label', 'Search what to pack');
    },
  },
};

const mount = (x, el) => {
  el.innerHTML = x.html;
  const w = WORDS[x.key] || {};
  w.pre && w.pre(el);
  try {
    x.init && x.init(el);
  } catch (e) {
    console.error(`${x.title} failed to start`, e);
  }
  w.post && w.post(el);
};
qa(document, '[data-part]').forEach((p) => {
  const x = PART[p.dataset.part];
  if (x) mount(x, q(p, '.slot'));
});

// Maya answers a moment after you send her a message, and the bell counts it until you open it.
const BELL_AFTER = 2600;
const bell = q(document, '.ws-bell .m1'),
  chat = q(document, '.chat-composer .cp');
// Capture runs before the chat's own handler clears the box, so an empty send rings nothing.
if (bell && chat)
  chat.addEventListener(
    'submit',
    () => q(chat, '.tx').value.trim() && later(BELL_AFTER, () => bell.click()),
    true,
  );
