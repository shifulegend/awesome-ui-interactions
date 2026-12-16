UI.push({
  id: 'approval-stamp',
  title: 'Approval stamp',
  desc: 'Approving or rejecting slams a rubber stamp onto the document at a slight angle.',
  html: `<div class="approval-stamp"><p><b>Expense claim #2291</b></p><p>Team dinner · ₹6,400</p><span class="st" aria-live="polite"></span><div class="row"><button class="a">Approve</button><button class="x">Reject</button></div></div>`,
  init(r) {
    const s = q(r, '.st');
    const go = (t, c) => {
      s.textContent = t;
      s.style.setProperty('--c', c);
      s.classList.remove('go');
      void s.offsetWidth;
      s.classList.add('go');
    };
    q(r, '.a').onclick = () => go('APPROVED', '#00a05a');
    q(r, '.x').onclick = () => go('REJECTED', '#e6261f');
  },
});
