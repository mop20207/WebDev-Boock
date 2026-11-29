document.addEventListener("DOMContentLoaded", async () => {
 const params=new URLSearchParams(location.search),categoryId=params.get("tema"),itemIndex=Number(params.get("item"));
 const title=document.getElementById("articleTitle"),lead=document.getElementById("articleLead"),body=document.getElementById("articleBody");
 const categoryURL="js-categoria.html?tema="+encodeURIComponent(categoryId||"");
 const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el};
 const back=()=>["backToCategory","footerBack"].forEach(id=>{const a=document.getElementById(id);if(a)a.href=categoryURL});
 try{
  const response=await fetch("../data/js-articulos.json");if(!response.ok)throw Error("No se pudo cargar el catálogo de artículos.");
  const db=await response.json(),article=db.articles.find(a=>a.categoryId===categoryId&&a.id===categoryId+"-"+itemIndex);
  if(!article){title.textContent="Tema no encontrado";lead.textContent="Volvé a la categoría y elegí un tema disponible.";body.replaceChildren(make("p","article-error","No encontramos el contenido solicitado."));back();return}
  document.title=article.title+" | JavaScript | WebDev Book";title.textContent=article.title;lead.textContent=article.summary;
  const crumb=document.getElementById("categoryCrumb");crumb.textContent=article.categoryTitle;crumb.href=categoryURL;document.getElementById("articleCrumb").textContent=article.title;back();
  const frag=document.createDocumentFragment();
  const codeBlock=(code,lang="javascript")=>{const pre=make("pre","article-code"),node=make("code","language-"+lang,code);pre.append(node);return pre};
  const renderDomCreateVisual=()=>{
   const section=make("section","article-section dom-create-visual");
   const intro=make("div","dom-create-visual-intro");
   intro.append(
    make("span","dom-create-eyebrow","MAPA VISUAL DEL DOM"),
    make("h2","","De un nodo nuevo a un elemento visible"),
    make("p","article-paragraph","Crear un elemento y hacerlo parte del documento son dos pasos distintos. Seguí el recorrido de arriba hacia abajo: crear, preparar e insertar.")
   );

   const figure=make("figure","dom-create-figure");
   // SVG estático del concepto; no incorpora texto proporcionado por el usuario.
   figure.innerHTML='<svg viewBox="0 0 760 690" role="img" aria-labelledby="domCreateSvgTitle domCreateSvgDesc" xmlns="http://www.w3.org/2000/svg"><title id="domCreateSvgTitle">Tres pasos para crear y agregar un elemento al DOM</title><desc id="domCreateSvgDesc">Primero document.createElement crea un nodo. Después se configura su textContent. Por último lista.append inserta el nodo como último hijo de la lista.</desc><defs><linearGradient id="domCreateGold" x1="0" x2="1"><stop stop-color="#c39a3b"/><stop offset="1" stop-color="#e7c66a"/></linearGradient><marker id="domCreateArrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#8ca6ce" stroke-width="1.2"/></marker></defs><rect x="24" y="16" width="712" height="150" rx="18" fill="#121e30" stroke="#40536f"/><circle cx="66" cy="57" r="20" fill="#3b5275"/><text x="66" y="64" text-anchor="middle" fill="#fff" font-size="19" font-weight="800">1</text><text x="101" y="55" fill="#d9b85e" font-size="16" font-weight="800" letter-spacing="2">CREAR</text><text x="66" y="101" fill="#f0f4fb" font-family="Consolas,monospace" font-size="23">const item = document.createElement(\"li\");</text><text x="66" y="137" fill="#a9b9d1" font-size="16">Nace un nodo nuevo en memoria. Todavía no está en la página.</text><path d="M380 169V195" stroke="#8ca6ce" stroke-width="3" marker-end="url(#domCreateArrow)"/><rect x="24" y="204" width="712" height="150" rx="18" fill="#121e30" stroke="#40536f"/><circle cx="66" cy="245" r="20" fill="#315c67"/><text x="66" y="252" text-anchor="middle" fill="#fff" font-size="19" font-weight="800">2</text><text x="101" y="243" fill="#78cdb5" font-size="16" font-weight="800" letter-spacing="2">PREPARAR</text><text x="66" y="289" fill="#f0f4fb" font-family="Consolas,monospace" font-size="23">item.textContent = \"Aprender DOM\";</text><text x="66" y="325" fill="#a9b9d1" font-size="16">El elemento ya tiene contenido, pero aún no tiene un padre.</text><path d="M380 357V383" stroke="#8ca6ce" stroke-width="3" marker-end="url(#domCreateArrow)"/><rect x="24" y="392" width="712" height="278" rx="18" fill="#121e30" stroke="#557b75"/><circle cx="66" cy="433" r="20" fill="#276c5a"/><text x="66" y="440" text-anchor="middle" fill="#fff" font-size="19" font-weight="800">3</text><text x="101" y="431" fill="#78cdb5" font-size="16" font-weight="800" letter-spacing="2">INSERTAR</text><text x="66" y="475" fill="#f0f4fb" font-family="Consolas,monospace" font-size="23">lista.append(item);</text><text x="66" y="507" fill="#a9b9d1" font-size="16">Ahora el nodo queda al final de la lista:</text><rect x="66" y="526" width="628" height="116" rx="12" fill="#1b2a40" stroke="#465e7d"/><text x="91" y="559" fill="#91b4ff" font-family="Consolas,monospace" font-size="18">ul#tareas</text><path d="M99 571V584" stroke="#7792b8" stroke-width="2"/><rect x="115" y="585" width="570" height="42" rx="8" fill="#203e48" stroke="#4a9c87"/><text x="136" y="612" fill="#c5f0df" font-family="Consolas,monospace" font-size="17">li · Aprender DOM</text></svg>';
   figure.append(make("figcaption","dom-create-caption","La referencia item se conserva: podés modificar el nodo después de insertarlo."));
   const facts=make("div","dom-create-facts");
   const fact=(label,title,detail)=>{
    const card=make("article","dom-create-fact");
    card.append(make("span","dom-create-fact-label",label),make("h3","",title),make("p","",detail));
    return card;
   };
   facts.append(
    fact("CREAR ≠ INSERTAR","createElement()","Devuelve un elemento nuevo. No lo agrega automáticamente al documento."),
    fact("AL FINAL","append()","Inserta uno o varios nodos o cadenas al final del contenedor."),
    fact("MOVER, NO COPIAR","Nodo existente","Si el nodo ya tiene otro padre, append() lo mueve a la nueva ubicación.")
   );
   section.append(intro,figure,facts);
   frag.append(section);
  };
  if(article.id==="dom-7")renderDomCreateVisual();

  const sectionIcon=(kind)=> {
   const paths={
    warning:'<path d="M12 3 2.8 19h18.4L12 3Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 9v4.5m0 2.5h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    check:'<path d="M12 2.8a9.2 9.2 0 1 0 0 18.4 9.2 9.2 0 0 0 0-18.4Z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m7.5 12.2 3 3 6-6.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    target:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'
   };
   const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");svg.innerHTML=paths[kind]||paths.check;return svg;
  };
  const renderListSection=(box,items,kind)=>{
   const list=make("ul","article-list icon-list "+kind);
   items.forEach((item,index)=>{const li=make("li","icon-list-item");const icon=sectionIcon(kind==="error-list"?"warning":kind==="goal-list"?"target":"check");const copy=make("span","icon-list-copy",item);li.append(icon,copy);list.append(li)});
   box.append(list);
  };
  const copyButtons=root=>root.querySelectorAll("pre.article-code").forEach(pre=>{const bar=make("div","code-toolbar"),label=make("span","code-language","JAVASCRIPT"),btn=make("button","code-copy","Copiar código");btn.type="button";btn.addEventListener("click",async()=>{const text=pre.querySelector("code").textContent;try{await navigator.clipboard.writeText(text);btn.textContent="¡Copiado!"}catch{btn.textContent="No se pudo copiar"}setTimeout(()=>btn.textContent="Copiar código",1500)});bar.append(label,btn);pre.before(bar)});
  article.sections.forEach(section=>{
   const box=make("section","article-section");
   const isErrors=section.title.toLowerCase().includes("errores frecuentes");
   const isPractices=section.title.toLowerCase().includes("buenas prácticas");
   if(isErrors)box.classList.add("article-errors");
   if(isPractices)box.classList.add("article-practices");
   box.append(make("h2","",section.title));
   if(section.body)box.append(make("p","article-paragraph",section.body));
   if(section.code)box.append(codeBlock(section.code,section.language));
   if(section.list)renderListSection(box,section.list,isErrors?"error-list":isPractices?"practice-list":"");
   frag.append(box);
  });
  const learning=article.learning;
  const goals=make("section","article-section article-goals");goals.append(make("h2","","Qué vas a aprender"));renderListSection(goals,learning.goals,"goal-list");goals.append(make("p","article-note","Nivel sugerido: "+learning.level+" · Tiempo estimado: "+learning.estimatedMinutes+" minutos"));frag.append(goals);
  const examples=make("section","article-section");examples.append(make("h2","","Ejemplos para estudiar"));learning.exampleVariants.forEach(v=>{const details=make("details","example-details");details.append(make("summary","",v.title),make("p","article-paragraph",v.description),codeBlock(v.code));examples.append(details)});frag.append(examples);
  const lab=learning.lab,labSection=make("section","article-section"+(article.id==="dom-7"?" dom-create-lab":""));labSection.append(make("h2","",lab.title),make("p","article-paragraph",lab.instructions));
  if(article.id==="dom-7")labSection.append(make("p","dom-create-lab-note","Objetivo: crear un li nuevo, completar su contenido y conectarlo a la lista con append()."));
  const grid=make("div","lab-grid"),edit=make("div","lab-editor-panel"),previewPanel=make("div","lab-preview-panel");
  const field=(label,value,cls)=>{const id="editor-"+cls;const caption=make("label","lab-label",label);caption.htmlFor=id;edit.append(caption);const ta=make("textarea","lab-editor "+cls);ta.id=id;ta.value=value;ta.spellcheck=false;ta.wrap="off";edit.append(ta);return ta};
  const html=field("HTML de la demostración",lab.html,"lab-html"),css=field("CSS editable",lab.css,"lab-css"),js=field("JavaScript editable",lab.js,"lab-js");
  const actions=make("div","lab-actions"),run=make("button","lab-run","▶ Ejecutar"),reset=make("button","lab-reset","Restablecer");run.type=reset.type="button";actions.append(run,reset);edit.append(actions);
  previewPanel.append(make("span","lab-label","Resultado en vivo"));const frame=make("iframe","lab-preview");frame.title=article.id==="dom-7"?"Vista previa de la lista creada con el DOM":"Vista previa del laboratorio JavaScript";frame.setAttribute("sandbox","allow-scripts");previewPanel.append(frame);grid.append(edit,previewPanel);labSection.append(grid);
  const execute=()=>{const safeJs=js.value.replace(/<\/script/gi,"<\\/script");frame.srcdoc="<!doctype html><html lang='es'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><style>"+css.value.replace(/<\/style/gi,"<\\/style")+"</style></head><body>"+html.value+"<script>try{"+safeJs+"}catch(error){document.body.insertAdjacentHTML('beforeend','<pre style=\"color:#b42318\">'+String(error).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))+'</pre>')}<\\/script></body></html>"};
  run.addEventListener("click",execute);reset.addEventListener("click",()=>{html.value=lab.starterHtml;css.value=lab.starterCss;js.value=lab.starterJs;execute()});execute();frag.append(labSection);
  const challenge=make("section","article-section");challenge.append(make("h2","",learning.challenge.title),make("p","article-paragraph",learning.challenge.prompt));const hints=make("details","challenge-hints");hints.append(make("summary","","Ver pistas"));const hintList=make("ul","article-list");learning.challenge.hints.forEach(h=>hintList.append(make("li","",h)));hints.append(hintList);const solution=make("details","challenge-solution");solution.append(make("summary","","Consultar una posible solución"),codeBlock(learning.challenge.solution));challenge.append(hints,solution);frag.append(challenge);
  const quiz=make("section","article-section");quiz.append(make("h2","","Comprobá lo que aprendiste"),make("p","article-paragraph",learning.quiz.question));const form=make("form","quiz-form"),feedback=make("p","quiz-feedback");feedback.setAttribute("aria-live","polite");learning.quiz.options.forEach((option,i)=>{const label=make("label","quiz-option"),input=make("input");input.type="radio";input.name="js-answer";input.value=String(i);input.required=true;label.append(input,make("span","",option));form.append(label)});const submit=make("button","lab-run","Comprobar respuesta");submit.type="submit";form.append(submit);form.addEventListener("submit",e=>{e.preventDefault();const selected=form.querySelector('input:checked');const ok=selected&&Number(selected.value)===learning.quiz.correct;feedback.textContent=(ok?"¡Correcto! ":"Todavía no. ")+learning.quiz.explanation;feedback.className="quiz-feedback "+(ok?"is-correct":"is-wrong")});quiz.append(form,feedback);frag.append(quiz);
  const resources=make("section","article-section article-resources");resources.append(make("h2","","Documentación oficial y recursos"));const ul=make("ul","article-list");article.resources.forEach(resource=>{const url=typeof resource==="string"?resource:resource.url;const label=typeof resource==="string"?(url.includes("createElement")?"MDN · Document.createElement()":url.includes("/Element/append")?"MDN · Element.append()":url.includes("createDocumentFragment")?"MDN · Document.createDocumentFragment()":url.includes("cheatsheetseries.owasp.org")?"OWASP · Prevención de XSS basado en DOM":url.includes("Guide")?"Guía de JavaScript en MDN":"Referencia de JavaScript en MDN"):(resource.label||url);const li=make("li"),a=make("a","",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";li.append(a);ul.append(li)});resources.append(ul);frag.append(resources);
  body.replaceChildren(frag);copyButtons(body);if(window.Prism)Prism.highlightAllUnder(body);
 }catch(error){title.textContent="No se pudo cargar el artículo";lead.textContent="Comprobá tu conexión y volvé a intentarlo.";body.replaceChildren(make("p","article-error",error.message));console.error(error)}
});