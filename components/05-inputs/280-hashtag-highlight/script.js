UI.push({
  id: 'hashtag-highlight',
  title: 'Hashtag highlight',
  desc: 'Hashtags and mentions get a soft coloured background as you type them, right inside a normal text box.',
  html: `<div class="hashtag-highlight"><div class="bk" aria-hidden="true"></div><textarea aria-label="Post">Morning run done #fitness with @dev before work #monday</textarea></div>`,
  init(r) {
    const a = q(r, 'textarea'),
      bk = q(r, '.bk');
    const up = () => {
      bk.innerHTML =
        escH(a.value).replace(
          /(^|\s)([#@][\w]+)/g,
          (m, s, t) => `${s}<mark class="${t[0] == '@' ? 'at' : ''}">${t}</mark>`,
        ) + '\n';
      bk.scrollTop = a.scrollTop;
    };
    a.oninput = up;
    a.onscroll = () => (bk.scrollTop = a.scrollTop);
    up();
  },
});
