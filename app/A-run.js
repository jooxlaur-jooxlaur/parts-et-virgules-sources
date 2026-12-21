// usage: node run.js <outprefix> <json actions>
// actions: ["t:Texte"] click button by text ; "b:N" burst N shots at 120ms ; "s" one shot ; "w:ms" ; "x:css" click css ; "txt" dump body text
const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2]; const acts = JSON.parse(process.argv[3]);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 414, height: 720 } });
  await p.goto('file:///tmp/claude-0/s/735456945946/scratchpad/audit/app-auditee.html');
  await p.waitForTimeout(600);
  let n = 0; const shot = async () => { n++; await p.screenshot({ path: `${out}-${String(n).padStart(3,'0')}.png` }); };
  for (const a of acts) {
    if (a === 's') await shot();
    else if (a === 'txt') console.log('TXT[' + n + ']: ' + (await p.evaluate(() => document.body.innerText)).replace(/\n+/g, ' | '));
    else if (a.startsWith('w:')) await p.waitForTimeout(+a.slice(2));
    else if (a.startsWith('b:')) { const k = +a.slice(2); for (let i = 0; i < k; i++) { await shot(); await p.waitForTimeout(110); } }
    else if (a.startsWith('x:')) { await p.click(a.slice(2), { timeout: 4000 }).catch(e => console.log('ECHEC ' + a)); }
    else if (a.startsWith('t:')) {
      const t = a.slice(2);
      const loc = p.locator('button, [role=button]').filter({ hasText: t }).first();
      await loc.click({ timeout: 4000 }).catch(e => console.log('ECHEC ' + a + ' ' + e.message.split('\n')[0]));
      await p.waitForTimeout(150);
    }
  }
  await b.close();
})();
