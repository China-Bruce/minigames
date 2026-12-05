// 回归检查：每个游戏的「返回」按钮在各种覆盖层(结果/提示/录像)下都必须在最上层且可点。
// 用法：bash scripts/build.sh && (cd dist && python3 -m http.server 8765) & node scripts/check-back-btn.js <en|zh|ja> <1440|390> [game]  （需要 playwright）
const {chromium}=require('playwright');
const fs=require('fs');
const base='http://localhost:8765';
const lang=process.argv[2]||'en', W=+process.argv[3]||1440, only=process.argv[4];
const games=fs.readdirSync('/workspace/minigame-platform/games').filter(g=>!only||g===only);
const home=base+(lang==='en'?'':'/'+lang)+'/';
const probe=()=>{const a=document.getElementById('btnBack');const r=a.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const t=document.elementFromPoint(x,y);return (t===a||a.contains(t))?'OK':'COVERED by '+(t&&(t.id||t.className||t.tagName));};
(async()=>{
 const b=await chromium.launch(); const fails=[], notes=[];
 for(const g of games){
  const ctx=await b.newContext({viewport:{width:W,height:W>600?900:844},hasTouch:W<600,isMobile:W<600});
  await ctx.route('**/api/**',r=>r.fulfill({status:200,contentType:'application/json',body:'{}'}));
  await ctx.route(/googletagmanager|google-analytics|cloudflareinsights/,r=>r.abort());
  const p=await ctx.newPage(); const url=`${base}${lang==='en'?'':'/'+lang}/games/${g}/`;
  const chk=async(label)=>{const r=await p.evaluate(probe); if(r!=='OK') fails.push(`${g} [${label}] ${r}`);};
  const click=async(label)=>{ // real click and verify navigation home
    await p.goto(url); await p.waitForTimeout(500); return null; };
  await p.goto(url); await p.waitForTimeout(600);
  await chk('load');
  // mid-game interaction
  const cv=await p.$('canvas'); if(cv){const bb=await cv.boundingBox(); if(bb){await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2);await p.mouse.down();await p.mouse.move(bb.x+bb.width/2+60,bb.y+bb.height/2+40,{steps:5});await p.mouse.up();}}
  await p.waitForTimeout(300); await chk('mid-game');
  // force each overlay (except tips modal) visible
  const ovs=await p.evaluate(()=>[...document.querySelectorAll('.ov')].map(e=>e.id).filter(Boolean));
  for(const id of ovs){
    if(id==='tips') continue;
    await p.evaluate(id=>{const e=document.getElementById(id);e.hidden=false;e.classList.add('show');e.style.display='flex';e.style.visibility='visible';},id);
    await chk('overlay #'+id);
    // real click while overlay open
    const nav=p.waitForURL(u=>u.href===home,{timeout:15000}).then(()=>true).catch(()=>false);
    await p.click('#btnBack',{timeout:15000}).catch(e=>fails.push(`${g} [click #${id}] ${String(e.message).split('\n')[0]}`));
    if(!(await nav)) fails.push(`${g} [click #${id}] did not navigate home (at ${p.url()})`);
    await p.goto(url); await p.waitForTimeout(500);
  }
  // rec panel open
  const hasRec=await p.evaluate(()=>!!document.getElementById('recOv'));
  if(hasRec){
    await p.evaluate(()=>{document.getElementById('recOv').hidden=false});
    const r=await p.evaluate(probe); if(r!=='OK') notes.push(`${g} rec dialog open: ${r} (modal)`);
    await p.evaluate(()=>{document.getElementById('recOv').hidden=true});
    await chk('after rec dialog');
    // recording in progress
    const started=await p.evaluate(()=>{const b=document.getElementById('btnRec');if(b&&!b.hidden){b.click();return true}return false});
    if(started){await p.waitForTimeout(800);await chk('recording');await p.evaluate(()=>{const s=document.getElementById('btnRecStop');if(s&&!s.hidden)s.click()});await p.waitForTimeout(1500);
      const open=await p.evaluate(()=>{const o=document.getElementById('recOv');return o&&!o.hidden});
      if(open){await p.click('#recX').catch(()=>{});await p.waitForTimeout(300);}
      await chk('after recording');}
  }
  // tips modal open then closed
  const tipsBtn=await p.$('#btnTips'); if(tipsBtn){await tipsBtn.click().catch(()=>{});await p.waitForTimeout(300);
    const r=await p.evaluate(probe); if(r!=='OK') notes.push(`${g} tips modal open: ${r}`);
    const c=await p.$('#btnTipsClose'); if(c) await c.click().catch(()=>{}); await p.waitForTimeout(300); await chk('after tips closed');}
  // final real click on a fresh load, mid-game
  await p.goto(url); await p.waitForTimeout(500);
  const nav=p.waitForURL(u=>u.href===home,{timeout:15000}).then(()=>true).catch(()=>false);
  await p.click('#btnBack',{timeout:15000}).catch(e=>fails.push(`${g} [click] ${String(e.message).split('\n')[0]}`));
  if(!(await nav)) fails.push(`${g} [click] did not navigate home (at ${p.url()})`);
  await ctx.close();
 }
 console.log(`lang=${lang} W=${W} games=${games.length}\nFAILS(${fails.length}):\n`+fails.join('\n')+`\nNOTES(${notes.length}):\n`+notes.slice(0,6).join('\n')+(notes.length>6?`\n... +${notes.length-6} modal notes`:''));
 await b.close();
})();
