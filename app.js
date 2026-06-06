async function init(){
 const data=await fetch('datos.json').then(r=>r.json());
 const avisos=document.getElementById('avisos');
 avisos.innerHTML=data.avisos.map(a=>`<div style="padding:10px;background:#fff3cd;margin:10px">${a.titulo}: ${a.mensaje}</div>`).join('');
 const cards=document.getElementById('cards');
 data.categorias.forEach(cat=>{
  let html=`<div class="card"><h2>${cat.nombre}</h2>`;
  cat.items.forEach(i=>{
   html+=`<div class="item"><b>${i.nombre}</b><br>${i.descripcion||''}<br>
   <a class="btn" href="tel:${i.telefono||''}">Llamar</a></div>`;
  });
  html+='</div>';
  cards.innerHTML+=html;
 });
}
init();
