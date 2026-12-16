UI.push({
  id: 'line-numbers',
  title: 'Line numbers',
  desc: 'A text area with a gutter of line numbers that scrolls with it and marks the line your caret is on.',
  html: `<div class="line-numbers"><div class="g" aria-hidden="true"></div><textarea aria-label="Config" spellcheck="false">name: my-app
port: 8080
debug: false
log_level: info
retries: 3
timeout: 30</textarea></div>`,
  init(r) {
    const a = q(r, 'textarea'),
      g = q(r, '.g');
    const up = () => {
      const n = a.value.split('\n').length,
        cur = a.value.slice(0, a.selectionStart ?? 0).split('\n').length;
      g.innerHTML = Array.from(
        { length: n },
        (_, k) =>
          `<span class="${k + 1 == cur && document.activeElement == a ? 'cur' : ''}">${k + 1}</span>`,
      ).join('');
      g.scrollTop = a.scrollTop;
    };
    ['input', 'click', 'keyup', 'focus', 'blur'].forEach((e) => a.addEventListener(e, up));
    a.onscroll = () => (g.scrollTop = a.scrollTop);
    up();
  },
});
