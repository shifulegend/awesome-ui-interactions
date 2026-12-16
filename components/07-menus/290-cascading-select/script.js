UI.push({
  id: 'cascading-select',
  title: 'Linked dropdowns',
  desc: 'Choosing a state fills the city list and highlights it; the city list stays disabled until there’s something to pick.',
  html: `<div class="cascading-select"><label>State<select class="a"><option value="">Choose a state</option></select></label><label>City<select class="b" disabled><option>Choose a state first</option></select></label><p aria-live="polite"></p></div>`,
  init(r) {
    const D = {
        Karnataka: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi'],
        Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
        'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
        Rajasthan: ['Jaipur', 'Udaipur', 'Jodhpur'],
      },
      a = q(r, '.a'),
      b = q(r, '.b'),
      p = q(r, 'p');
    a.innerHTML += Object.keys(D)
      .map((s) => `<option>${s}</option>`)
      .join('');
    a.onchange = () => {
      const L = D[a.value];
      b.disabled = !L;
      b.innerHTML = L
        ? '<option value="">Choose a city</option>' + L.map((c) => `<option>${c}</option>`).join('')
        : '<option>Choose a state first</option>';
      p.textContent = L ? `${L.length} cities in ${a.value}` : '';
      if (L) {
        b.classList.remove('fresh');
        void b.offsetWidth;
        b.classList.add('fresh');
      }
    };
    b.onchange = () => {
      p.textContent = b.value ? `${b.value}, ${a.value}` : '';
    };
  },
});
