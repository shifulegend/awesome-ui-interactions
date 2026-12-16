UI.push({id:'signature-pad',title:'Drawing pad',desc:'Draw with a mouse, finger or pen; strokes get thinner when you move fast, like real ink.',
html:`<div class="signature-pad"><span id="signature-pad-l">Sketch here</span><svg role="img" aria-labelledby="signature-pad-l"></svg><footer><small aria-live="polite">Empty</small><button>Clear</button></footer></div>`,
init(r){const c=q(r,'svg'),s=q(r,'small'),NS='http://www.w3.org/2000/svg';let last=null,w=3,n=0;
const pt=e=>{const R=c.getBoundingClientRect();return{x:e.clientX-R.left,y:e.clientY-R.top,t:e.timeStamp}};
drag(c,{down:e=>{last=pt(e)},move:e=>{if(!last)return;const p=pt(e),v=Math.hypot(p.x-last.x,p.y-last.y)/Math.max(1,p.t-last.t);w=w*.6+clamp(4-v*1.5,1,4)*.4;const l=document.createElementNS(NS,'line');l.setAttribute('x1',last.x);l.setAttribute('y1',last.y);l.setAttribute('x2',p.x);l.setAttribute('y2',p.y);l.setAttribute('stroke-width',w.toFixed(2));c.appendChild(l);last=p;n++;s.textContent='Drawing'},up:()=>{last=null;if(n)s.textContent='Done'}});
q(r,'button').onclick=()=>{c.replaceChildren();n=0;s.textContent='Empty'}}})
