const L=require('./_A04_lib.js');
(async()=>{
  const {b,p}=await L.open();
  await L.shot(p,'b01-p0-nohover');
  // page 6 (index 5)
  await L.gopage(p,6);
  console.log('P6:', await L.txt(p));
  await L.shot(p,'b02-p5-avant');
  const btn=p.locator('button:visible',{hasText:'Tout recouper'});
  await btn.click();
  for(let i=0;i<24;i++){ await p.waitForTimeout(120); await L.shot(p,'b03-p5-anim-'+String(i).padStart(2,'0')); }
  console.log('P6 après:', await L.txt(p));
  await b.close();
})();
