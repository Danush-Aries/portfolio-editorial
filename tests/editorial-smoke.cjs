const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
  const errors=[],missing=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('response',r=>{if(r.status()>=400&&r.url().startsWith('http://127.0.0.1:3000/')&&!r.url().includes('/_vercel/'))missing.push(r.status()+' '+r.url())});
  const base='http://127.0.0.1:3000';
  assert.equal((await page.goto(base)).status(),200);
  await page.locator('h1').waitFor();
  const routes=await page.locator('a[href^="/work/"],a[href^="/notes/"]').evaluateAll(links=>[...new Set(links.map(a=>a.getAttribute('href')))]);
  assert.ok(routes.filter(x=>x.startsWith('/work/')).length>=6);
  assert.ok(routes.filter(x=>x.startsWith('/notes/')).length>=3);
  for(const route of [...routes,'/notes','/colophon']) {
    const response=await page.request.get(base+route);
    assert.equal(response.status(),200,'Route '+route);
  }
  await page.keyboard.press('Control+k');
  const input=page.getByPlaceholder('Jump to work, notes, section…');
  await input.waitFor();
  await input.fill('Jarvis');
  await page.locator('[cmdk-item]').filter({hasText:'Jarvis'}).first().click();
  await page.waitForURL('**/work/jarvis');
  await page.locator('h1').waitFor();
  await page.goto(base);
  await page.setViewportSize({width:390,height:844});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Mobile overflow');
  assert.deepEqual(errors,[],'Uncaught browser errors');
  assert.deepEqual(missing,[],'Failed local asset requests');
  console.log('PASS: homepage, work and notes routes, command palette, mobile layout and browser errors');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
