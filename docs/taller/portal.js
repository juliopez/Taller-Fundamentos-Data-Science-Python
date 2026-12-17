'use strict';
(()=>{
const {modules,resources}=window.TALLER;
const repo='https://github.com/juliopez/Taller-Fundamentos-Data-Science-Python';
const resourceRef=window.TALLER_PREVIEW_REF||'main';
const raw='https://raw.githubusercontent.com/juliopez/Taller-Fundamentos-Data-Science-Python/'+resourceRef+'/';
const colab='https://colab.research.google.com/github/juliopez/Taller-Fundamentos-Data-Science-Python/blob/'+resourceRef+'/';
const doi='https://doi.org/10.5281/zenodo.18705759';
const main=document.getElementById('contenido');
const byId=new Map(resources.map(x=>[x.id,x]));
const types=['Presentación','Notebook','Guía','Dataset'];
const topics=['Material de consulta',...modules.map(x=>x.title)];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=x=>x.split('/').map(encodeURIComponent).join('/');
const norm=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const source=x=>repo+(x.directory?'/tree/':'/blob/')+resourceRef+'/'+enc(x.path);
const button=(txt,url,classes='')=>'<a class="btn '+classes+'" href="'+esc(url)+'">'+esc(txt)+'</a>';
let generation=0,pdfSession;
const done=new Set();
const storageKey='taller-ds-modulos';
try{
 const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');
 if(Array.isArray(saved)) for(const id of saved) if(modules.some(m=>m.id===id)) done.add(id);
}catch{}
function nextStep(){return modules.find(m=>!done.has(m.id));}
function progress(){
 const total=modules.length;
 return '<div class="progress"><div><strong>Tu avance</strong><span>'+done.size+' de '+total+' módulos completados</span></div><progress value="'+done.size+'" max="'+total+'" aria-label="Módulos completados"></progress><small>Se guarda en este navegador, sin cuenta.</small></div>';
}
const filters={q:'',t:'',m:''};
const typeIcon={
 'Presentación':'M3 4h18v12H3zM8 21l4-5 4 5M7 8h10M7 12h7',
 'Notebook':'M5 3h14v18H5zM8 3v18M11 8h5M11 12h5',
 'Guía':'M4 4h7c1 0 1 1 1 2 0-1 0-2 1-2h7v15h-7l-1 1-1-1H4zM12 6v14',
 'Dataset':'M4 5h16v14H4zM4 10h16M4 15h16M10 5v14'
};
const icon=(d)=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
function chart(){
 return '<figure class="folio"><div class="top"><span>CUADERNO DE DATOS</span><span>PLANO 01 / RELACIONES</span></div><svg viewBox="0 0 550 340" role="img" aria-label="Puntos de datos distribuidos alrededor de una línea de tendencia ascendente"><defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" fill="none" stroke="#55715c" stroke-width=".65"/></pattern><linearGradient id="area" x2="0" y2="1"><stop stop-color="#90ac82" stop-opacity=".31"/><stop offset="1" stop-color="#90ac82" stop-opacity="0"/></linearGradient></defs><rect width="550" height="340" fill="url(#grid)" opacity=".64"/><path d="M62 57v223h430" fill="none" stroke="#ced8c2" stroke-width="1.5"/><path d="M80 247L476 81v203H80z" fill="url(#area)" opacity=".94"/><path d="M80 247L476 81" fill="none" stroke="#f0cb86" stroke-width="2" stroke-dasharray="6 7"/><g fill="#dfead5" stroke="#253e30" stroke-width="2"><circle cx="98" cy="230" r="6"/><circle cx="126" cy="258" r="7"/><circle cx="155" cy="201" r="8"/><circle cx="180" cy="230" r="7"/><circle cx="206" cy="213" r="5"/><circle cx="231" cy="177" r="7"/><circle cx="257" cy="195" r="8"/><circle cx="282" cy="151" r="6"/><circle cx="313" cy="166" r="10"/><circle cx="337" cy="129" r="7"/><circle cx="367" cy="153" r="6"/><circle cx="392" cy="116" r="6"/><circle cx="419" cy="133" r="8"/><circle cx="447" cy="94" r="7"/><circle cx="477" cy="103" r="7"/></g><g fill="#f0cb86"><circle class="point" cx="207" cy="187" r="6"/><circle class="point" cx="328" cy="73" r="7"/><circle class="point" cx="431" cy="88" r="5"/></g><path d="M328 64V43h52" fill="none" stroke="#f0cb86" opacity=".9"/><text x="388" y="46" fill="#f4f2dd" font-size="12" font-family="monospace">A EXPLORAR</text><text x="63" y="40" fill="#dfead5" font-size="11" letter-spacing="2" font-family="monospace">RESULTADO</text><text x="363" y="306" fill="#dfead5" font-size="11" letter-spacing="2" font-family="monospace">VARIABLE DE ENTRADA</text></svg><figcaption><span>● observaciones</span><span>– – tendencia ilustrativa</span></figcaption></figure>';
}
function steps(tag='h2'){
 return '<ol class="steps step-list">'+modules.map(x=>'<li><a class="step'+(done.has(x.id)?' is-done':'')+'" href="#modulo/'+x.id+'"><span class="n" aria-hidden="true">0'+x.id+'</span><div><'+tag+'>'+esc(x.title)+'</'+tag+'><p>'+esc(x.desc)+'</p></div><b>'+(done.has(x.id)?'✓ Completado':'Ver módulo →')+'</b></a></li>').join('')+'</ol>';
}
function intro(label,title,copy,trail=''){
 return '<header class="intro"><p class="crumb"><a href="#inicio">Inicio</a> <span aria-hidden="true">/</span> '+trail+esc(label)+'</p><h1>'+esc(title)+'</h1><p class="lead">'+esc(copy)+'</p></header>';
}
function home(){
 const next=nextStep();
 const cta=done.size===0?button('Empezar con Python →','#modulo/1','primary'):
  next?button('Continuar con el módulo '+next.id+' →','#modulo/'+next.id,'primary'):
  button('Ir al proyecto →','#proyecto','primary');
 main.innerHTML='<section class="hero"><div><p class="tag">RECURSO EDUCATIVO ABIERTO</p><h1>Fundamentos de<br><em>Data Science</em><span class="sub">CON PYTHON</span></h1><p class="lead">Aprende a explorar datos, construir tus primeros modelos y comunicar qué descubriste. Lo pondrás en práctica con un proyecto integrador.</p><div class="actions">'+cta+button('Ver los seis módulos','#ruta')+'</div></div>'+chart()+'</section><aside class="strip"><strong>Dr. Julio López Núñez</strong><span>Para docentes, estudiantes y quienes dan sus primeros pasos con datos</span><span class="count">6 MÓDULOS · '+resources.length+' RECURSOS</span></aside><section class="block" aria-labelledby="recorrido"><p class="tag">RUTA DE APRENDIZAJE</p><h2 id="recorrido" class="block-title">De la primera tabla al proyecto</h2><p class="block-copy">Sigue el recorrido completo o entra directamente al tema que quieras practicar.</p>'+(done.size?progress():'')+steps('h3')+'</section><section class="callout"><div><p class="tag">APLICACIÓN DEL TALLER</p><h2>Un caso educativo, de principio a fin</h2><p>Explora un conjunto ficticio de datos STEM y defiende tus decisiones con evidencia.</p></div>'+button('Ver proyecto →','#proyecto')+'</section>';
}
function routePage(){
 main.innerHTML=intro('Ruta','Ruta de aprendizaje','Seis módulos para avanzar desde Python y el análisis exploratorio hasta un proyecto con datos.')+
 '<div class="route-start">'+progress()+(nextStep()?button(done.size?'Continuar →':'Empezar →','#modulo/'+nextStep().id,'primary'):button('Ir al proyecto →','#proyecto','primary'))+'</div>'+steps();
}
const pdfFiles=new Map();
const embeddedPdf=id=>document.getElementById('pdf-data-'+id);
const localPdf=x=>'taller/presentaciones/'+x.id+'.pdf';
function pdfUrl(x){
 const element=embeddedPdf(x.id);
 if(!element)return localPdf(x);
 if(!pdfFiles.has(x.id)){
  const bytes=Uint8Array.from(atob(element.textContent),c=>c.charCodeAt(0));
  pdfFiles.set(x.id,URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})));
 }
 return pdfFiles.get(x.id);
}
function pdfDownload(x,label,primary=false){
 return '<a class="btn'+(primary?' primary':'')+'" href="'+esc(pdfUrl(x))+'" download="'+esc(x.path.split('/').at(-1))+'">'+esc(label)+'</a>';
}
function card(x,origin="biblioteca"){
 const kind=topics[x.module],path=x.path,title=x.title.replace(/ · presentación$/i,'');
 let buttons=[];
 if(path.endsWith('.pdf'))buttons=[button('Ver PDF','#leer/'+x.id+'/'+origin,'primary'),pdfDownload(x,'Descargar')];
 else if(path.endsWith('.ipynb')&&x.colab!==false&&x.type==='Notebook')buttons=[button('Abrir en Colab ↗',colab+enc(path),'primary'),button('Descargar',raw+enc(path))];
 else if(path.endsWith('.ipynb')&&x.colab!==false&&x.id!=='apuntes')buttons=[button('Abrir en Colab ↗',colab+enc(path),'primary'),button('Ver original ↗',source(x))];
 else if(x.directory)buttons=[button('Ver imágenes ↗',source(x),'primary')];
 else if(path.endsWith('.csv'))buttons=[button('Descargar CSV',raw+enc(path),'primary'),button('Ver archivo ↗',source(x))];
 else buttons=[button('Consultar original ↗',source(x),'primary')];
 return '<article class="resource"><div class="resource-meta"><span class="type-icon">'+icon(typeIcon[x.type])+'</span><div class="kind">'+esc(x.type)+'<span>'+esc(kind)+'</span></div></div><h'+(origin==='biblioteca'?2:3)+'>'+esc(title)+'</h'+(origin==='biblioteca'?2:3)+'><p>'+esc(x.desc)+'</p><div class="actions">'+buttons.join('')+'</div></article>';
}
function library(){
 main.innerHTML=intro('Biblioteca','Biblioteca de recursos','Encuentra una presentación, un cuaderno, una guía o un conjunto de datos del Taller.')+
 '<form class="controls" role="search"><label class="searchfield">Buscar material<input id="consulta" type="search" autocomplete="off" placeholder="Ej. limpieza, MLP, imágenes"></label><label>Tipo<select id="tipo"><option value="">Todos</option>'+types.map(t=>'<option>'+esc(t)+'</option>').join('')+'</select></label><label>Módulo<select id="tema"><option value="">Todos</option><option value="0">Material de consulta</option>'+modules.map(m=>'<option value="'+m.id+'">'+m.id+'. '+esc(m.title)+'</option>').join('')+'</select></label><button class="btn reset" type="reset">Limpiar filtros</button></form><p class="results" role="status"></p><div class="resources"></div>';
 const q=main.querySelector('#consulta'),t=main.querySelector('#tipo'),m=main.querySelector('#tema'),form=main.querySelector('form'),res=main.querySelector('.results'),grid=main.querySelector('.resources'),clear=form.querySelector('.reset');
 q.value=filters.q;t.value=filters.t;m.value=filters.m;
 const paint=()=>{
  Object.assign(filters,{q:q.value,t:t.value,m:m.value});
  const query=norm(q.value.trim()).split(/\s+/).filter(Boolean);
  const rows=resources.filter(r=>(!t.value||r.type===t.value)&&(!m.value||Number(m.value)===r.module)&&query.every(w=>norm(r.title+' '+r.desc+' '+topics[r.module]+' '+r.type).includes(w)));
  res.textContent=rows.length===1?'1 recurso encontrado':rows.length+' recursos encontrados';
  grid.innerHTML=rows.length?rows.map(r=>card(r)).join(''):'<div class="empty"><strong>No encontramos materiales con esos filtros.</strong><p>Prueba otra palabra, otro módulo o vuelve a ver la biblioteca completa.</p><button class="btn soft" type="button">Ver todos los recursos</button></div>';
  clear.disabled=!q.value&&!t.value&&!m.value;
  grid.querySelector('button')?.addEventListener('click',()=>form.reset());
 };
 form.addEventListener('submit',e=>e.preventDefault());
 form.addEventListener('reset',()=>requestAnimationFrame(()=>{paint();q.focus();}));
 q.addEventListener('input',paint);t.addEventListener('change',paint);m.addEventListener('change',paint);paint();
}
function current(step){
 const m=modules.find(x=>x.id===step);
 if(!m){routePage();return false;}
 const moduleNav='<nav class="module-nav" aria-label="Módulos del Taller"><span>Módulo '+step+' de '+modules.length+'</span><ol>'+modules.map(x=>'<li><a href="#modulo/'+x.id+'" aria-label="Módulo '+x.id+': '+esc(x.title)+(done.has(x.id)?', completado':'')+'"'+(x.id===step?' aria-current="page"':'')+(done.has(x.id)?' class="is-done"':'')+'>'+x.id+'</a></li>').join('')+'</ol></nav>';
 const more=step===6?button('Ver instrucciones del proyecto →','#proyecto','primary'):button('Continuar al módulo siguiente →','#modulo/'+(step+1),'primary');
 main.innerHTML=intro('Módulo '+step,m.title,m.desc,'<a href="#ruta">Ruta</a> <span aria-hidden="true">/</span> ')+
 moduleNav+'<div class="split"><section class="panel"><h2>Qué vas a aprender</h2><ul>'+m.goals.map(g=>'<li>'+esc(g)+'</li>').join('')+'</ul></section><aside class="panel"><h2>Antes de empezar</h2><p>'+esc(m.needs)+'</p><h3>Comprueba tu avance</h3><p>'+esc(m.check)+'</p></aside></div>'+
 (m.note?'<div class="section-note"><p>'+esc(m.note)+'</p></div>':'')+
 '<section class="block practice"><p class="tag">MATERIALES DEL MÓDULO</p><h2 class="block-title small">Abre y practica</h2><div class="resources">'+resources.filter(r=>r.module===step).map(r=>card(r,'modulo-'+step)).join('')+'</div></section><section class="module-end" aria-label="Progreso del módulo"><div><button class="btn complete-module" type="button" aria-pressed="'+done.has(step)+'">Marcar como completado</button><p role="status">'+(done.has(step)?'Este módulo está completado.':'Marca el módulo cuando puedas responder la pregunta de avance.')+'</p></div><div class="actions">'+button(step===1?'← Volver a la ruta':'← Módulo anterior',step===1?'#ruta':'#modulo/'+(step-1))+more+'</div></section>';
 const complete=main.querySelector('.complete-module');
 complete.addEventListener('click',()=>{
  const marked=!done.has(step);
  if(marked)done.add(step);else done.delete(step);
  let saved=true;
  try{localStorage.setItem(storageKey,JSON.stringify([...done]));}catch{saved=false;}
  complete.setAttribute('aria-pressed',String(marked));
  main.querySelector('.module-end [role="status"]').textContent=(marked?'Módulo completado.':'Marca eliminada.')+(saved?'':' El navegador solo conserva el avance mientras esta página esté abierta.');
  const active=main.querySelector('.module-nav [aria-current]');
  active.classList.toggle('is-done',marked);
  active.setAttribute('aria-label','Módulo '+step+': '+m.title+(marked?', completado':''));
 });
 return true;
}
function project(){
 const stages=[
  ['01','Predice la aprobación','Formula una pregunta sobre la aprobación. La ruta principal usa la variable aprueba; la nota final y el riesgo simulado de deserción son extensiones opcionales sin plantilla propia.'],
  ['02','Explora y prepara','Usa el diccionario para entender las variables. Documenta faltantes, inconsistencias y decisiones de limpieza.'],
  ['03','Construye y evalúa','Entrena una MLP de clasificación binaria. No uses la nota final como entrada; ajusta el preprocesamiento solo con entrenamiento. Usa validación para elegir y reserva la prueba para el cierre.'],
  ['04','Comunica y reflexiona','Entrega un cuaderno que alguien más pueda seguir. Explica qué resultados obtuviste y cómo podrían influir sesgos o errores.']
 ];
 main.innerHTML=intro('Proyecto','Proyecto integrador','Aplica el recorrido completo a un caso educativo ficticio. La meta es justificar el análisis, no solo entrenar un modelo.')+
 '<div class="steps">'+stages.map(([n,t,d])=>'<article class="step"><span class="n" aria-hidden="true">'+n+'</span><div><h2>'+esc(t)+'</h2><p>'+esc(d)+'</p></div></article>').join('')+
 '</div><section class="block"><p class="tag">MATERIALES DEL PROYECTO</p><h2 class="block-title small">Abre los materiales del caso</h2><div class="resources">'+resources.filter(x=>x.module===6).map(r=>card(r,'proyecto')).join('')+'</div></section>';
}
function about(){
 main.innerHTML=intro('Autoría','Autoría y reutilización','Taller abierto para aprender ciencia de datos con Python, pensado para practicar por cuenta propia.')+
 '<div class="split"><section class="panel"><h2>Dr. Julio López Núñez</h2><p>Autor de <em>Fundamentos de Data Science con Python</em>. El Taller reúne presentaciones, cuadernos, datos y prácticas con aplicaciones en educación.</p><div class="actions">'+button('Ver repositorio ↗',repo)+button('Consultar licencia',repo+'/blob/main/LICENSE')+'</div></section><section class="panel"><h2>Cómo citar</h2><p>Usa el registro oficial para obtener la cita completa y los datos de la edición que consultes.</p>'+button('Citación oficial (DOI) ↗',doi,'primary')+'<p><a href="'+repo+'/blob/main/CITATION.cff">Archivo de citación</a></p></section></div><p>Los materiales propios se distribuyen según la licencia del repositorio. Respeta los créditos y las condiciones de los recursos de terceros.</p>';
}
function reader(id,origin){
 const x=byId.get(id);
 if(!x||!x.path.endsWith('.pdf')){library();return false;}
 const from=origin==='modulo-'+x.module&&x.module?['Módulo '+x.module,'#modulo/'+x.module]:
  origin==='proyecto'&&x.module===6?['Proyecto','#proyecto']:['Biblioteca','#biblioteca'];
 main.innerHTML=intro(x.type,x.title,x.desc,'<a href="'+from[1]+'">'+from[0]+'</a> <span aria-hidden="true">/</span> ')+
 '<div class="actions">'+button(from[1]==='#biblioteca'?'← Volver a la biblioteca':from[1]==='#proyecto'?'← Volver al proyecto':'← Volver al módulo',from[1])+
 pdfDownload(x,'Descargar PDF',true)+button('Abrir PDF en el navegador ↗',pdfUrl(x))+'</div><div id="pdf"></div>';
 pdf(document.getElementById('pdf'),x,generation);return true;
}
const PDF_PARTS={modulo:2,worker:6};

let pdfModule,pdfWorkerUrl;
async function loadPdfModules(){
 const blobs=await Promise.all(Object.entries(PDF_PARTS).map(async ([name,count])=>{
  const keys=Array.from({length:count},(_,i)=>name+'-'+i);
  await Promise.all(keys.map(id=>window.ML_PDF_PARTS?.[id]?Promise.resolve():new Promise((res,rej)=>{
   const el=document.createElement('script');el.src='taller/pdf/'+id+'.js';el.onload=res;el.onerror=rej;document.head.append(el);
  })));
  const bytes=Uint8Array.from(atob(keys.map(k=>window.ML_PDF_PARTS[k]).join('')),c=>c.charCodeAt(0));
  const raw=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  return URL.createObjectURL(new Blob([raw],{type:'application/javascript'}));
 }));
 try{const lib=await import(blobs[0]);pdfWorkerUrl=blobs[1];return lib;}
 finally{URL.revokeObjectURL(blobs[0]);}
}
async function pdf(area,x,token){
 const url=pdfUrl(x),session={controller:new AbortController()};
 pdfSession=session;
 area.className='pdfbox';
 area.innerHTML='<div class="pdfbar" role="group" aria-label="Páginas de la presentación"><button class="btn" id="pdf-back" disabled>← Anterior</button><span id="pdf-page">—</span><button class="btn" id="pdf-next" disabled>Siguiente →</button></div><p class="pdf-status" role="status">Cargando presentación…</p><figure><canvas hidden role="img" aria-label="Diapositiva de la presentación"></canvas></figure>';
 const st=area.querySelector('.pdf-status'),c=area.querySelector('canvas'),back=area.querySelector('#pdf-back'),next=area.querySelector('#pdf-next'),label=area.querySelector('#pdf-page');
 let timeout;
 const timer=new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('Tiempo de espera del lector')),12000);});
 try{
  pdfModule=pdfModule||loadPdfModules().catch(err=>{pdfModule=null;throw err});
  const data=fetch(url,{signal:session.controller.signal}).then(res=>{
   if(!res.ok)throw Error('PDF no disponible');
   return res.arrayBuffer();
  });
  const [lib,bytes]=await Promise.race([Promise.all([pdfModule,data]),timer]);
  if(token!==generation)return;
  lib.GlobalWorkerOptions.workerSrc=pdfWorkerUrl;
  const task=lib.getDocument({data:bytes,isEvalSupported:false,disableFontFace:false,verbosity:0});
  session.task=task;
  const doc=await Promise.race([task.promise,timer]);if(token!==generation)return;
  let i=1,busy=false;
  const render=async()=>{
   if(busy||token!==generation)return;
   busy=true;back.disabled=next.disabled=true;
   try{
    const page=await doc.getPage(i);if(token!==generation)return;
    const wide=page.getViewport({scale:1}).width;
    const view=page.getViewport({scale:Math.min(2.4,Math.max(320,area.clientWidth-24)*Math.min(devicePixelRatio||1,1.75)/wide)});
    c.width=view.width;c.height=view.height;
    await page.render({canvasContext:c.getContext('2d'),viewport:view}).promise;
    c.hidden=false;c.setAttribute('aria-label','Página '+i+' de '+doc.numPages);label.textContent=i+' / '+doc.numPages;st.textContent='Página '+i+' de '+doc.numPages;
   }catch{if(token===generation)st.textContent='No pude mostrar la página. El PDF original sigue disponible.';}
   finally{busy=false;back.disabled=i<=1;next.disabled=i>=doc.numPages;}
  };
  const paint=()=>session.render=render();
  back.onclick=()=>{if(i>1&&!busy){i--;paint()}};next.onclick=()=>{if(i<doc.numPages&&!busy){i++;paint()}};await paint();
 }catch{
  if(token!==generation)return;
  area.querySelector('.pdfbar').hidden=true;st.textContent='El lector no está disponible. Puedes abrir o descargar el PDF original.';
  if(navigator.pdfViewerEnabled){
   const frame=document.createElement('iframe');frame.className='simframe';frame.title='Lector PDF del navegador';frame.src=url;area.append(frame);
  }
 }finally{clearTimeout(timeout);session.controller.abort();}
}

function route(initial=false){
 generation++;
 if(pdfSession){
  const old=pdfSession;pdfSession=null;old.controller.abort();
  if(old.task){
   const settled=Promise.allSettled([old.task.promise,old.render]);
   let disposeTimeout;
   const deadline=new Promise(resolve=>{disposeTimeout=setTimeout(resolve,15000);});
   Promise.race([settled,deadline]).then(()=>{clearTimeout(disposeTimeout);return old.task.destroy();}).catch(()=>{});
  }
 }
 const [key,val,origin]=location.hash.slice(1).split('/');
 let nav=key;
 if(key==='ruta')routePage();
 else if(key==='biblioteca')library();
 else if(key==='proyecto')project();
 else if(key==='autor')about();
 else if(key==='modulo'){current(Number(val));nav='ruta';}
 else if(key==='leer'){reader(val,origin);nav=origin==='proyecto'?'proyecto':origin?.startsWith('modulo-')?'ruta':'biblioteca';}
 else{home();nav='inicio';}
 document.title=(key&&nav!=='inicio'?((main.querySelector('h1')?.textContent||'Taller')+' | '):'')+'Fundamentos de Data Science con Python';
 for(const a of document.querySelectorAll('.site-head nav a')){
  if(a.hash==='#'+nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
 window.scrollTo(0,0);
 if(!initial){
  const heading=main.querySelector('h1')||main;
  heading.tabIndex=-1;heading.focus({preventScroll:true});
 }
}
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView();});
window.addEventListener('hashchange',()=>route());route(true);
})();
