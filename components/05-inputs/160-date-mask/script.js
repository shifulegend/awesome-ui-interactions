UI.push({
  id: 'date-mask',
  title: 'Date mask',
  desc: 'Slashes appear between day, month and year as you type, and impossible dates are caught straight away.',
  html: `<div class="date-mask"><label for="date-mask-i">Date of birth</label><input id="date-mask-i" inputmode="numeric" placeholder="DD/MM/YYYY" autocomplete="off"><small aria-live="polite"></small></div>`,
  init(r) {
    const i = q(r, 'input'),
      s = q(r, 'small');
    i.oninput = (e) => {
      let d = i.value.replace(/\D/g, '').slice(0, 8);
      const del = e.inputType && e.inputType.startsWith('delete');
      let o = d.slice(0, 2);
      if (d.length > 2 || (!del && d.length == 2)) o += '/';
      o += d.slice(2, 4);
      if (d.length > 4 || (!del && d.length == 4)) o += '/';
      o += d.slice(4);
      i.value = o;
      const [dd, mm, yy] = [+d.slice(0, 2), +d.slice(2, 4), +d.slice(4)];
      let msg = '';
      if (d.length >= 2 && (dd < 1 || dd > 31)) msg = 'Day must be 1 to 31';
      else if (d.length >= 4 && (mm < 1 || mm > 12)) msg = 'Month must be 1 to 12';
      else if (d.length == 8) {
        const dt = new Date(yy, mm - 1, dd);
        if (dt.getDate() != dd) msg = 'That date does not exist';
        else
          s.textContent = dt.toLocaleDateString('en-GB', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          });
      }
      i.setAttribute('aria-invalid', !!msg);
      s.classList.toggle('bad', !!msg);
      if (msg || d.length < 8) s.textContent = msg;
    };
  },
});
