UI.push({
  id: 'shift-range-select',
  title: 'Shift-click range',
  desc: 'Tick one item, then shift-click another to tick everything in between at once.',
  html: `<div class="shift-range-select"><ul>${['Invoice 101', 'Invoice 102', 'Invoice 103', 'Invoice 104', 'Invoice 105', 'Invoice 106'].map((t) => `<li><input type="checkbox" aria-label="${t}"><span>${t}</span></li>`).join('')}</ul><p>Tip: hold Shift to select a range</p></div>`,
  init(r) {
    const cs = qa(r, 'input');
    let last = null;
    cs.forEach((c, i) =>
      c.addEventListener('click', (e) => {
        if (e.shiftKey && last != null) {
          const [a, b] = [Math.min(last, i), Math.max(last, i)];
          for (let k = a; k <= b; k++) cs[k].checked = c.checked;
        }
        last = i;
      }),
    );
  },
});
