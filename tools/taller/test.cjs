const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../..');
const url=process.env.TALLER_URL||'http://127.0.0.1:8906/';
const shots=process.env.TALLER_CAPTURAS;
const allowed='Taller-Fundamentos-Data-Science-Python';
const pdfs={p1:11,p2:10,p3:11,p4:12,p5:10,p6:17,descriptor:4};
const byText='\\b(?:19\\d{2}|20\\d{2}|semestre|calendario|enero|febrero|marzo|abril|mayo|junio|julio\\s+de|agosto|septiembre|octubre|noviembre|diciembre)\\b';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.TALLER_CHROME||undefined,args:['--no-sandbox']});
 try{
  for(const setup of [{width:1440,height:1000},{width:768,height:1024},{width:390,height:844},{width:320,height:760}]){
   const p=await browser.newPage({viewport:setup,reducedMotion:'reduce'});
   p.setDefaultTimeout(8500);const errors=[];p.on('pageerror',e=>errors.push(e.message));
   const main=p.locator('main'), w=setup.width;
   const content=async()=>{
    assert.equal(await p.locator('html').getAttribute('lang'),'es');
    assert.equal(await main.locator('h1').count(),1);
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w);
    assert.doesNotMatch(await p.locator('body').innerText(),new RegExp(byText,'i'));
    const links=await p.locator('a[href]').evaluateAll(es=>es.map(a=>a.getAttribute('href')));
    for(const h of links){
     assert(!h.includes('Machine_Learning_2026/')&&!h.includes('juliopez/Machine-Learning/'));
     if(h.includes('github.com')||h.includes('colab.research.google.com')) assert(h.includes(allowed),h);
    }
   };
   const take=async n=>{if(shots&&[390,1440].includes(w))await p.screenshot({path:path.join(shots,w+'-'+n+'.png'),animations:'disabled'})};
   await p.goto(url);await p.locator('.hero').waitFor();await content();await take('inicio');
   await p.locator('.skip').focus();await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>document.activeElement.id),'contenido');
   await p.getByRole('link',{name:'Empezar con Python →'}).press('Enter');
   await p.waitForURL('**/#modulo/1');
   await p.getByRole('heading',{name:'Qué vas a aprender'}).waitFor();
   const complete=p.getByRole('button',{name:'Marcar como completado'});
   await complete.press('Enter');assert.equal(await complete.getAttribute('aria-pressed'),'true');
   await p.reload();
   await p.waitForFunction(()=>document.querySelector('.complete-module')?.getAttribute('aria-pressed')==='true');
   await p.goto(url+'#inicio');
   await p.getByRole('link',{name:'Continuar con el módulo 2 →'}).waitFor();
   await p.getByRole('link',{name:'Ver los seis módulos'}).press('Enter');await p.waitForFunction(()=>location.hash==='#ruta'&&document.querySelectorAll('.step').length===6);
   await content();await p.getByText('1 de 6 módulos completados').waitFor();
   await p.waitForFunction(()=>document.activeElement.tagName==='H1'&&document.activeElement.textContent==='Ruta de aprendizaje');
   await p.mouse.click(3,3);await take('ruta');
   for(let i=1;i<=6;i++){
    await p.goto(url+'#modulo/'+i);await main.getByText('Qué vas a aprender').waitFor();await content();
    assert((await p.locator('.resource').count())>=3);
    if(i===1)await take('modulo');
   }
   await p.getByRole('link',{name:'Biblioteca',exact:true}).first().click();
   await p.waitForFunction(()=>document.querySelectorAll('.resource').length===28);
   await content();await take('biblioteca');
   await p.locator('#consulta').fill('vision');
   await p.waitForFunction(()=>[...document.querySelectorAll('.resource h2')].some(e=>e.textContent.includes('Visión')));
   await p.locator('#tipo').selectOption('Presentación');assert.equal(await p.locator('.resource').count(),1);
   await p.locator('#tema').selectOption('5');assert.equal(await p.locator('.resource').count(),1);
   await p.getByRole('link',{name:'Ver PDF',exact:true}).click();
   await p.getByRole('link',{name:'Volver a la biblioteca'}).click();
   assert.equal(await p.locator('#consulta').inputValue(),'vision');
   assert.equal(await p.locator('#tipo').inputValue(),'Presentación');
   assert.equal(await p.locator('#tema').inputValue(),'5');
   await p.getByRole('button',{name:'Limpiar filtros'}).click();await p.waitForFunction(()=>document.querySelectorAll('.resource').length===28);
   assert.equal(await p.evaluate(()=>document.activeElement.id),'consulta');
   await p.locator('#consulta').fill('ningunresultado123');await p.locator('.empty').waitFor();
   await p.getByRole('button',{name:'Ver todos los recursos'}).click();
   await p.waitForFunction(()=>document.querySelectorAll('.resource').length===28);
   await p.goto(url+'#modulo/1');await p.getByRole('link',{name:'Ver PDF',exact:true}).first().click();
   await p.getByRole('link',{name:'Volver al módulo'}).click();await p.waitForURL('**/#modulo/1');
   await p.getByRole('button',{name:'Marcar como completado'}).click();
   assert.equal(await p.getByRole('button',{name:'Marcar como completado'}).getAttribute('aria-pressed'),'false');
   await p.goto(url+'#proyecto');await main.getByRole('heading',{name:'Proyecto integrador',exact:true,level:1}).waitFor();await content();await take('proyecto');
   assert((await p.getByRole('link',{name:'Descargar CSV'}).count())>0);
   await p.goto(url+'#autor');await main.getByRole('link',{name:'Citación oficial (DOI) ↗'}).waitFor();await content();
   if([390,1440].includes(w)){
    for(const [id,pages] of Object.entries(pdfs)){
     await p.goto(url+'#leer/'+id);
     await p.locator('canvas:not([hidden])').waitFor({timeout:16000});await content();
     assert.equal(await p.locator('#pdf-page').innerText(),'1 / '+pages);
     await p.getByRole('button',{name:'Siguiente →'}).click();
     await p.waitForFunction(()=>document.querySelector('#pdf-page')?.textContent.startsWith('2 /'));
     await p.getByRole('button',{name:'Anterior'}).click();
     await p.waitForFunction(()=>document.querySelector('#pdf-page')?.textContent.startsWith('1 /'));
     const link=p.getByRole('link',{name:'Descargar PDF'});
     const href=await link.getAttribute('href');
     const res=await p.request.get(new URL(href,url).href);
     assert.ok(res.ok(),href);
     assert.deepEqual(await res.body(),fs.readFileSync(path.join(root,'docs',href)));
     if(id==='p1')await take('lector');
    }
    for(const [alias,hash] of [['machine_learning_2026.html','#ruta'],['taller_2025.html','#inicio'],['biblioteca.html','#biblioteca'],['acerca.html','#autor']]){
     await p.goto(url+alias);
     await p.waitForURL('**/index.html'+hash);await content();
    }
   }
   assert.deepEqual(errors,[],JSON.stringify(errors));console.log(JSON.stringify({width:w,modules:6,resources:28,atemp:'OK',errors:errors.length}));await p.close();
  }
  if(process.env.TALLER_HTML){
   const ctx=await browser.newContext({offline:true,viewport:{width:390,height:844},isMobile:true,hasTouch:true,acceptDownloads:true});
   const p=await ctx.newPage();let remote=0;const errors=[];
   p.on('request',r=>{if(/^https?:/.test(r.url()))remote++;});
   p.on('pageerror',e=>errors.push(e.message));
   const file=pathToFileURL(path.resolve(process.env.TALLER_HTML)).href;
   for(const [id,pages] of Object.entries(pdfs)){
    await p.goto(file+'#leer/'+id);
    await p.locator('canvas:not([hidden])').waitFor({timeout:16000});
    assert.equal(await p.locator('#pdf-page').innerText(),'1 / '+pages);
    await p.getByRole('button',{name:'Siguiente →'}).tap();
    await p.waitForFunction(()=>document.querySelector('#pdf-page')?.textContent.startsWith('2 /'));
    const link=p.getByRole('link',{name:'Descargar PDF'});
    const [download]=await Promise.all([p.waitForEvent('download'),link.tap()]);
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync(path.join(root,'docs','taller','presentaciones',id+'.pdf')));
   }
   assert.equal(remote,0);assert.deepEqual(errors,[]);
   console.log('HTML autónomo: 7 PDFs abiertos, paginados y descargados sin red.');
   await ctx.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
