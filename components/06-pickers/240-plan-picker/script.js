UI.push({
  id: 'plan-picker',
  title: 'Plan cards',
  desc: 'Radio buttons styled as whole cards; the chosen card gets a ring and its dot springs in.',
  html: `<div class="plan-picker" role="radiogroup" aria-label="Plan"><label><input type="radio" name="plan-picker" value="m"><span class="dot"></span><span><b>Monthly</b><small>Cancel any time</small></span><em>₹299<small>/month</small></em></label><label><input type="radio" name="plan-picker" value="y" checked><span class="tag">Save 30%</span><span class="dot"></span><span><b>Yearly</b><small>₹209 a month, billed once</small></span><em>₹2,499<small>/year</small></em></label><label><input type="radio" name="plan-picker" value="l"><span class="dot"></span><span><b>Lifetime</b><small>Pay once</small></span><em>₹6,999</em></label></div>`,
  init(r) {},
});
