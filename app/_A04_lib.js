const { chromium } = require('playwright');
const OUT='/tmp/claude-0/s/735456945946/scratchpad/A04/shots/';
exports.OUT=OUT;
exports.open = async function(){
  const b = await chromium.launch();
  const p = await b.newPage({viewport:{width:414,height:720}});
  await p.goto('file:///tmp/claude-0/s/735456945946/scratchpad/audit/app-auditee.html');
  await p.waitForTimeout(800);
  await p.getByText('Qui est le plus grand', {exact:false}).first().click();
  await p.waitForTimeout(1500);
  await p.mouse.move(5,5);
  return {b,p};
};
exports.txt = async p => (await p.evaluate(()=>document.body.innerText)).replace(/\n+/g,' | ');
exports.btns = async p => await p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&!/^Page \d|Le défi|Revenir/.test(b.getAttribute('aria-label')||'')).map(b=>(b.innerText||'').replace(/\n/g,'/')+' ['+(b.getAttribute('aria-label')||'')+']'+(b.disabled?' (off)':'')).join(' ; '));
exports.shot = async (p,n)=>{ await p.screenshot({path:OUT+n+'.png'}); };
exports.gopage = async (p,n)=>{ await p.locator(`button[aria-label^="Page ${n}"]`).first().click({force:true}); await p.waitForTimeout(1200); await p.mouse.move(5,5); };
exports.clickText = async (p,t)=>{ const l=p.locator('button:visible',{hasText:t}).last(); await l.click(); await p.mouse.move(5,5); };
