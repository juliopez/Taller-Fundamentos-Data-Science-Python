'use strict';
(()=>{
const {modules,resources}=window.TALLER;
const repo='https://github.com/juliopez/Taller-Fundamentos-Data-Science-Python';
const raw='https://raw.githubusercontent.com/juliopez/Taller-Fundamentos-Data-Science-Python/main/';
const colab='https://colab.research.google.com/github/juliopez/Taller-Fundamentos-Data-Science-Python/blob/main/';
const doi='https://doi.org/10.5281/zenodo.18705759';
const main=document.getElementById('contenido');
const byId=new Map(resources.map(x=>[x.id,x]));
const types=['Presentación','Notebook','Guía','Dataset'];
const topics=['Material de consulta',...modules.map(x=>x.title)];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=x=>x.split('/').map(encodeURIComponent).join('/');
const norm=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const source=x=>repo+(x.directory?'/tree/main/':'/blob/main/')+enc(x.path);
const button=(txt,url,classes='')=>'<a class="btn '+classes+'" href="'+esc(url)+'">'+esc(txt)+'</a>';
let generation=0,pdfTask,objectUrl;
function chart(){
 return '<figure class="folio"><div class="top"><span>CUADERNO DE DATOS</span><span>PLANO 01 / RELACIONES</span></div><svg viewBox="0 0 550 340" role="img" aria-label="Puntos de datos distribuidos alrededor de una línea de tendencia ascendente"><defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" fill="none" stroke="#55715c" stroke-width=".65"/></pattern><linearGradient id="area" x2="0" y2="1"><stop stop-color="#90ac82" stop-opacity=".31"/><stop offset="1" stop-color="#90ac82" stop-opacity="0"/></linearGradient></defs><rect width="550" height="340" fill="url(#grid)" opacity=".64"/><path d="M62 57v223h430" fill="none" stroke="#ced8c2" stroke-width="1.5"/><path d="M80 247L476 81v203H80z" fill="url(#area)" opacity=".94"/><path d="M80 247L476 81" fill="none" stroke="#f0cb86" stroke-width="2" stroke-dasharray="6 7"/><g fill="#dfead5" stroke="#253e30" stroke-width="2"><circle cx="98" cy="230" r="6"/><circle cx="126" cy="258" r="7"/><circle cx="155" cy="201" r="8"/><circle cx="180" cy="230" r="7"/><circle cx="206" cy="213" r="5"/><circle cx="231" cy="177" r="7"/><circle cx="257" cy="195" r="8"/><circle cx="282" cy="151" r="6"/><circle cx="313" cy="166" r="10"/><circle cx="337" cy="129" r="7"/><circle cx="367" cy="153" r="6"/><circle cx="392" cy="116" r="6"/><circle cx="419" cy="133" r="8"/><circle cx="447" cy="94" r="7"/><circle cx="477" cy="103" r="7"/></g><g fill="#f0cb86"><circle class="point" cx="207" cy="187" r="6"/><circle class="point" cx="328" cy="73" r="7"/><circle class="point" cx="431" cy="88" r="5"/></g><path d="M328 64V43h52" fill="none" stroke="#f0cb86" opacity=".9"/><text x="388" y="46" fill="#f4f2dd" font-size="12" font-family="monospace">A EXPLORAR</text><text x="63" y="40" fill="#dfead5" font-size="11" letter-spacing="2" font-family="monospace">RESULTADO</text><text x="363" y="306" fill="#dfead5" font-size="11" letter-spacing="2" font-family="monospace">VARIABLE DE ENTRADA</text></svg><figcaption><span>● observaciones</span><span>– – tendencia ilustrativa</span></figcaption></figure>';
}
function steps(tag='h2'){
 return '<div class="steps">'+modules.map(x=>'<a class="step" href="#modulo/'+x.id+'"><span class="n" aria-label="Módulo '+x.id+'">0'+x.id+'</span><div><'+tag+'>'+esc(x.title)+'</'+tag+'><p>'+esc(x.desc)+'</p></div><b>Ver módulo →</b></a>').join('')+'</div>';
}
function intro(label,title,copy,trail=''){
 return '<header class="intro"><p class="crumb"><a href="#inicio">Inicio</a> <span aria-hidden="true">/</span> '+trail+esc(label)+'</p><h1>'+esc(title)+'</h1><p class="lead">'+esc(copy)+'</p></header>';
}
function home(){
 main.innerHTML='<section class="hero"><div><p class="tag">RECURSO EDUCATIVO ABIERTO</p><h1>Fundamentos de<br><em>Data Science</em><span class="sub">CON PYTHON</span></h1><p class="lead">Aprende a explorar datos, construir tus primeros modelos y comunicar qué descubriste. Lo pondrás en práctica con un proyecto integrador.</p><div class="actions">'+button('Empezar el Taller →','#ruta','primary')+button('Explorar materiales','#biblioteca')+'</div></div>'+chart()+'</section><aside class="strip"><strong>Dr. Julio López Núñez</strong><span>Para docentes, estudiantes y quienes dan sus primeros pasos con datos</span><span class="count">6 MÓDULOS · '+resources.length+' RECURSOS</span></aside><section class="block" aria-labelledby="recorrido"><p class="tag">RUTA DE APRENDIZAJE</p><h2 id="recorrido" class="block-title">De la primera tabla al proyecto</h2><p class="block-copy">Sigue el recorrido completo o entra directamente al tema que quieras practicar.</p>'+steps('h3')+'</section><section class="callout"><div><p class="tag">APLICACIÓN DEL TALLER</p><h2>Un caso educativo, de principio a fin</h2><p>Explora un conjunto ficticio de datos STEM y defiende tus decisiones con evidencia.</p></div>'+button('Ver proyecto →','#proyecto')+'</section>';
}
function routePage(){
 main.innerHTML=intro('Ruta','Ruta de aprendizaje','Seis módulos para avanzar desde Python y el análisis exploratorio hasta un proyecto con datos.')+
 '<div class="section-note"><p><strong>Cómo partir.</strong> Abre el primer módulo si estás comenzando. Si ya trabajas con tablas, puedes pasar a exploración o modelos. Los ejercicios indican qué necesitas para usarlos.</p></div>'+steps();
}
function card(x){
 const kind=topics[x.module],path=x.path;
 let buttons=[];
 if(path.endsWith('.pdf'))buttons=[button('Ver PDF','#leer/'+x.id,'primary'),button('Descargar',raw+enc(path))];
 else if(path.endsWith('.ipynb')&&x.colab!==false&&x.type==='Notebook')buttons=[button('Abrir en Colab ↗',colab+enc(path),'primary'),button('Descargar',raw+enc(path))];
 else if(path.endsWith('.ipynb')&&x.colab!==false&&x.id!=='apuntes')buttons=[button('Abrir en Colab ↗',colab+enc(path),'primary'),button('Ver original ↗',source(x))];
 else if(x.directory)buttons=[button('Ver imágenes ↗',source(x),'primary')];
 else if(path.endsWith('.csv'))buttons=[button('Descargar CSV',raw+enc(path),'primary'),button('Ver archivo ↗',source(x))];
 else buttons=[button('Consultar original ↗',source(x),'primary')];
 return '<article class="resource"><div class="kind">'+esc(x.type)+' · '+esc(kind)+'</div><h2>'+esc(x.title)+'</h2><p>'+esc(x.desc)+'</p><div class="actions">'+buttons.join('')+'</div></article>';
}
function library(){
 main.innerHTML=intro('Biblioteca','Biblioteca de recursos','Busca un material del Taller por nombre o filtra por tipo. Los archivos originales siguen disponibles.')+
 '<form class="controls" role="search"><label>Buscar<input id="consulta" type="search" autocomplete="off" placeholder="Ej. limpieza, MLP, imágenes"></label><label>Tipo de recurso<select id="tipo"><option value="">Todos</option>'+types.map(t=>'<option>'+esc(t)+'</option>').join('')+'</select></label><button class="btn" type="reset">Limpiar filtros</button></form><p class="results" role="status"></p><div class="resources"></div>';
 const q=main.querySelector('#consulta'),t=main.querySelector('#tipo'),form=main.querySelector('form'),res=main.querySelector('.results'),grid=main.querySelector('.resources');
 const paint=()=>{
  const query=norm(q.value.trim()).split(/\s+/).filter(Boolean);
  const rows=resources.filter(r=>(!t.value||r.type===t.value)&&query.every(w=>norm(r.title+' '+r.desc+' '+topics[r.module]+' '+r.type).includes(w)));
  res.textContent=rows.length===1?'1 recurso encontrado':rows.length+' recursos encontrados';
  grid.innerHTML=rows.length?rows.map(card).join(''):'<p class="empty">No hay coincidencias. Prueba otra palabra o limpia los filtros.</p>';
 };
 form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('reset',()=>requestAnimationFrame(paint));
 q.addEventListener('input',paint);t.addEventListener('change',paint);paint();
}
function current(step){
 const m=modules.find(x=>x.id===step);
 if(!m){routePage();return false;}
 const more=step===6?button('Ver instrucciones del proyecto →','#proyecto','primary'):button('Continuar al módulo siguiente →','#modulo/'+(step+1),'primary');
 main.innerHTML=intro('Módulo '+step,m.title,m.desc,'<a href="#ruta">Ruta</a> <span aria-hidden="true">/</span> ')+
 '<div class="split"><section class="panel"><h2>Qué vas a aprender</h2><ul>'+m.goals.map(g=>'<li>'+esc(g)+'</li>').join('')+'</ul></section><aside class="panel"><h2>Antes de empezar</h2><p>'+esc(m.needs)+'</p><h3>Comprueba tu avance</h3><p>'+esc(m.check)+'</p></aside></div>'+
 (m.note?'<div class="section-note"><p>'+esc(m.note)+'</p></div>':'')+
 '<section class="block"><p class="tag">PARA ABRIR Y PRACTICAR</p><div class="resources">'+resources.filter(r=>r.module===step).map(card).join('')+'</div></section><div class="actions">'+button('← Volver a la ruta','#ruta')+more+'</div>';
 return true;
}
function project(){
 const stages=[
  ['01','Plantea tu pregunta','Elige qué quieres predecir y por qué importa. El material admite comparar nota final, aprobación o riesgo de deserción. La plantilla parte de aprobación.'],
  ['02','Explora y prepara','Usa el diccionario para entender las variables. Documenta faltantes, inconsistencias y decisiones de limpieza.'],
  ['03','Construye y evalúa','Prueba una MLP y justifica las métricas. Ajusta el preprocesamiento solo con entrenamiento y reserva la prueba para el cierre.'],
  ['04','Comunica y reflexiona','Entrega un cuaderno que alguien más pueda seguir. Explica qué resultados obtuviste y cómo podrían influir sesgos o errores.']
 ];
 main.innerHTML=intro('Proyecto','Proyecto integrador','Aplica el recorrido completo a un caso educativo ficticio. La meta es justificar el análisis, no solo entrenar un modelo.')+
 '<div class="steps">'+stages.map(([n,t,d])=>'<article class="step"><span class="n" aria-hidden="true">'+n+'</span><div><h2>'+esc(t)+'</h2><p>'+esc(d)+'</p></div></article>').join('')+
 '</div><section class="block"><p class="tag">MATERIALES DEL PROYECTO</p><div class="resources">'+resources.filter(x=>x.module===6).map(card).join('')+'</div></section>';
}
function about(){
 main.innerHTML=intro('Autoría','Autoría y reutilización','Taller abierto para aprender ciencia de datos con Python, pensado para practicar por cuenta propia.')+
 '<div class="split"><section class="panel"><h2>Dr. Julio López Núñez</h2><p>Autor de <em>Fundamentos de Data Science con Python</em>. El Taller reúne presentaciones, cuadernos, datos y prácticas con aplicaciones en educación.</p><div class="actions">'+button('Ver repositorio ↗',repo)+button('Consultar licencia',repo+'/blob/main/LICENSE')+'</div></section><section class="panel"><h2>Cómo citar</h2><p>Usa el registro oficial para obtener la cita completa y los datos de la edición que consultes.</p>'+button('Citación oficial (DOI) ↗',doi,'primary')+'<p><a href="'+repo+'/blob/main/CITATION.cff">Archivo de citación</a></p></section></div><p>Los materiales propios se distribuyen según la licencia del repositorio. Respeta los créditos y las condiciones de los recursos de terceros.</p>';
}
function reader(id){
 const x=byId.get(id);
 if(!x||!x.path.endsWith('.pdf')){library();return false;}
 main.innerHTML=intro(x.type,x.title,x.desc,'<a href="#biblioteca">Biblioteca</a> <span aria-hidden="true">/</span> ')+
 '<div class="actions">'+button(x.module?'← Módulo de origen':'← Biblioteca',x.module?'#modulo/'+x.module:'#biblioteca')+
 button('Descargar PDF',raw+enc(x.path),'primary')+button('Archivo original ↗',source(x))+'</div><div id="pdf"></div>';
 pdf(document.getElementById('pdf'),x.path,generation);return true;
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
async function pdf(area,path,token){
 const url=raw+enc(path);
 area.className='pdfbox';
 area.innerHTML='<div class="pdfbar" role="group" aria-label="Páginas de la presentación"><button class="btn" id="pdf-back" disabled>← Anterior</button><span id="pdf-page">—</span><button class="btn" id="pdf-next" disabled>Siguiente →</button></div><p class="pdf-status" role="status">Cargando presentación…</p><figure><canvas hidden role="img" aria-label="Diapositiva de la presentación"></canvas></figure>';
 const st=area.querySelector('.pdf-status'),c=area.querySelector('canvas'),back=area.querySelector('#pdf-back'),next=area.querySelector('#pdf-next'),label=area.querySelector('#pdf-page');
 const timer=new Promise((_,reject)=>setTimeout(()=>reject(Error('Tiempo de espera del lector')),12000));
 try{
  pdfModule=pdfModule||loadPdfModules().catch(err=>{pdfModule=null;throw err});
  const lib=await Promise.race([pdfModule,timer]);if(token!==generation)return;
  lib.GlobalWorkerOptions.workerSrc=pdfWorkerUrl;
  const task=lib.getDocument({url,isEvalSupported:false,disableFontFace:false,verbosity:0});pdfTask=task;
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
  back.onclick=()=>{if(i>1&&!busy){i--;render()}};next.onclick=()=>{if(i<doc.numPages&&!busy){i++;render()}};await render();
 }catch{
  if(token!==generation)return;
  area.querySelector('.pdfbar').hidden=true;st.textContent='El lector no está disponible. Puedes abrir o descargar el PDF original.';
  if(matchMedia('(min-width:800px)').matches && navigator.pdfViewerEnabled){
   try{
    const res=await fetch(url);if(!res.ok)throw Error();
    const blob=new Blob([await res.arrayBuffer()],{type:'application/pdf'});if(token!==generation)return;
    objectUrl=URL.createObjectURL(blob);const frame=document.createElement('iframe');frame.className='simframe';frame.title='Lector PDF del navegador';frame.src=objectUrl;area.append(frame);st.textContent='Vista con el lector PDF de tu navegador.';
   }catch{}
  }
 }
}

function route(initial=false){
 generation++;if(pdfTask){pdfTask.destroy().catch(()=>{});pdfTask=null;}
 if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=null;}
 const [key,val]=location.hash.slice(1).split('/');
 let nav=key;
 if(key==='ruta')routePage();
 else if(key==='biblioteca')library();
 else if(key==='proyecto')project();
 else if(key==='autor')about();
 else if(key==='modulo'){current(Number(val));nav='ruta';}
 else if(key==='leer'){reader(val);nav='biblioteca';}
 else{home();nav='inicio';}
 document.title=(key&&nav!=='inicio'?((main.querySelector('h1')?.textContent||'Taller')+' | '):'')+'Fundamentos de Data Science con Python';
 for(const a of document.querySelectorAll('.site-head nav a')){
  if(a.hash==='#'+nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
 window.scrollTo(0,0);if(!initial)main.focus({preventScroll:true});
}
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView();});
window.addEventListener('hashchange',()=>route());route(true);
})();
