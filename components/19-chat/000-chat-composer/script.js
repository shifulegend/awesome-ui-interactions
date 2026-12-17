UI.push({
  id: 'chat-composer',
  frame: 'tall',
  title: 'Chat composer',
  desc: 'A message box through a whole exchange: focus, typing, attaching a file, sending, the reply streaming in (send turns to stop), a failed send with retry, and done. Type and press Enter; every third send fails once. Then pick a state above to try each look.',
  states: ['focus', 'typing', 'attach', 'send', 'stream', 'error', 'done'],
  looks: {
    focus: ['ring', 'lift', 'line'],
    typing: ['glow', 'grow', 'count', 'slide'],
    attach: ['pop', 'slide', 'fade'],
    send: ['fly', 'rise', 'pulse'],
    stream: ['caret', 'dots', 'shimmer'],
    error: ['shake', 'red', 'note'],
    done: ['tick', 'flash', 'quiet'],
  },
  html: `<div class="chat-composer"><div class="k"><div class="lg" aria-live="polite"><p class="b a">Where to this weekend?</p><p class="b u nu">Somewhere warm, by train.</p><p class="b a">Lisbon is 24 degrees on Saturday. Want a plan?</p></div><form class="cp"><div class="at"></div><textarea class="tx" rows="2" maxlength="280" placeholder="Message" aria-label="Message"></textarea><p class="er" role="alert">Not sent. The connection dropped, so press send to try again.</p><div class="br"><button class="cl" type="button" aria-label="Attach a file">${ic('clip', 18)}</button><span class="ct" aria-hidden="true">0/280</span><button class="sd" type="submit" aria-label="Send">${ic('up', 18)}<i class="sq"></i></button></div></form></div><span class="sr" role="status"></span></div>`,
  init(r) {
    const k = q(r, '.k'),
      lg = q(r, '.lg'),
      tx = q(r, '.tx'),
      at = q(r, '.at'),
      ct = q(r, '.ct'),
      sd = q(r, '.sd'),
      sr = q(r, '.sr');
    lookDefaults(k, this.looks);
    // Keep the newest bubble in view when bubbles arrive, grow, or the log gets shorter
    const pin = () => (lg.scrollTop = lg.scrollHeight);
    new MutationObserver(pin).observe(lg, { childList: true, subtree: true, characterData: true });
    typeof ResizeObserver == 'function' && new ResizeObserver(pin).observe(lg);
    pin();
    const MAX = 280,
      KEEP = 4,
      SEND = 420,
      WORD = 70,
      FAIL_EVERY = 3,
      ATTACH = 900,
      DONE = 1400,
      FILES = ['itinerary.pdf', 'tickets.png', 'hotel.pdf'],
      REPLIES = [
        'Here is a start: the Friday evening train, Saturday in Alfama, Sunday in Belém.',
        'Done. I added it to your trip notes and kept Saturday morning free.',
        'Good idea. The market opens at 9, so 10 gives you time for coffee first.',
      ];
    let real = 0,
      sends = 0,
      files = 0,
      replies = 0,
      tm,
      mo;
    const say = (t) => (sr.textContent = t);
    const L0 = life(k, {
      settle: {},
      onState: (s) => {
        const st = s == 'stream';
        sd.setAttribute('aria-label', st ? 'Stop' : k.dataset.state == 'error' ? 'Retry' : 'Send');
        if (real) return;
        // A forced stream shows the last reply as if it were still arriving
        const last = qa(lg, '.b.a').pop();
        qa(lg, '.live').forEach((b) => b != last && b.classList.remove('live'));
        if (last) last.classList.toggle('live', st);
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    // A moment (attached, done) shows briefly, then the box goes back to typing or rest
    const back = () => L.set(tx.value.trim() ? 'typing' : null);
    const moment = (s, ms) => {
      clearTimeout(mo);
      L.set(s);
      mo = later(ms, () => k.dataset.state == s && back());
    };
    const count = () => {
      ct.textContent = `${tx.value.length}/${MAX}`;
      const has = !!tx.value.trim();
      k.toggleAttribute('data-has', has);
      const s = k.dataset.state;
      if (s == 'stream' || s == 'send') return;
      if (has && s != 'typing' && s != 'attach' && s != 'done') L.set('typing');
      if (!has && s == 'typing') L.set(null);
    };
    const bubble = (cls, text) => {
      const p = document.createElement('p');
      p.className = 'b ' + cls;
      p.textContent = text;
      lg.append(p);
      qa(lg, '.b')
        .slice(0, -KEEP)
        .forEach((b) => b.remove());
      return p;
    };
    const stream = () => {
      const words = REPLIES[replies++ % REPLIES.length].split(' '),
        b = bubble('a live', '');
      let i = 0;
      L.set('stream');
      say('Reply arriving');
      const step = () => {
        b.textContent += (i ? ' ' : '') + words[i++];
        if (i < words.length) tm = later(RM ? 0 : WORD, step);
        else finish(b, 'Reply finished');
      };
      tm = later(RM ? 0 : 500, step);
    };
    const finish = (b, msg) => {
      clearTimeout(tm);
      b.classList.remove('live');
      moment('done', DONE);
      say(msg);
    };
    const send = () => {
      const s = k.dataset.state;
      if (s == 'stream') {
        const b = q(lg, '.live');
        if (b) {
          b.textContent = b.textContent ? b.textContent + ' …' : 'Stopped before replying.';
          finish(b, 'Stopped');
        }
        return;
      }
      const v = tx.value.trim();
      if (!v) return tx.focus();
      sends++;
      qa(lg, '.nu').forEach((b) => b.classList.remove('nu'));
      const names = qa(at, '.fc b').map((b) => b.textContent);
      bubble('u nu', names.length ? `${v} (${names.join(', ')})` : v);
      tx.value = '';
      at.innerHTML = '';
      count();
      L.set('send');
      say('Sending');
      clearTimeout(tm);
      tm = later(RM ? 0 : SEND, () => {
        if (sends % FAIL_EVERY == 0) {
          // The message comes back to the box so a retry sends it again
          const u = q(lg, '.nu');
          tx.value = v;
          if (u) u.remove();
          count();
          L.set('error');
          say('Not sent. Press send to try again.');
          sends++;
          return;
        }
        stream();
      });
    };
    q(r, '.cp').addEventListener('submit', (e) => (e.preventDefault(), send()));
    tx.addEventListener('keydown', (e) => {
      if (e.key == 'Enter' && !e.shiftKey) (e.preventDefault(), send());
    });
    tx.addEventListener('input', count);
    q(r, '.cl').addEventListener('click', () => {
      if (qa(at, '.fc').length >= 2) return say('Two files at most');
      const n = FILES[files++ % FILES.length],
        c = document.createElement('span');
      c.className = 'fc';
      c.innerHTML = `${ic('file', 14)}<b></b><button type="button">${ic('x', 12)}</button>`;
      q(c, 'b').textContent = n;
      q(c, 'button').setAttribute('aria-label', 'Remove ' + n);
      q(c, 'button').addEventListener('click', () => {
        c.remove();
        tx.focus({ preventScroll: true });
        say(n + ' removed');
      });
      at.append(c);
      moment('attach', ATTACH);
      say(n + ' attached');
    });
    count();
  },
});
