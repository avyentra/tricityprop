'use strict';
const $=s=>document.querySelector(s);
const icons={
 pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM12 6a3 3 0 1 0 .01 0',
 home:'M2 11 12 2l10 9M5 9v13h14V9M10 22v-8h4v8',
 wallet:'M2 6h20v15H2ZM2 6l15-4v4M22 11h-7v5h7',
 bed:'M2 4v17m20 0v-9H2m0 5h20M5 12V8h5v4m3 0V6h7v6',
 search:'M10 2a8 8 0 1 0 .01 0M16 16l6 6',
 send:'M2 9 22 2l-7 20-4-9ZM11 13 22 2',
 team:'M3 14v-3a9 9 0 1 1 18 0v6q0 5-8 5M3 12h4v6H3Zm14 0h4v6h-4Z',
 arch:'M2 12 12 4l10 8M2 20l10-8 10 8',tower:'M4 20V9l2-1v12Zm7 0V4l2-1v17Zm7 0V8l2 1v11Z',
 peak:'M1 20 11 3l4 7-7 10ZM14 20l5-8 4 8Z',roof:'M2 9l10-5 10 5M2 14l10-5 10 5M2 19l10-5 10 5',
 heart:'M12 21 3 12C-3 4 7 0 12 7c5-7 15-3 9 5Z'
};
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const form=$('#search'), f=form.elements, popup=$('#popup');
const options=items=>items.map(item=>'<option>'+item+'</option>').join('');
document.querySelectorAll('select[name=city]').forEach(el=>el.innerHTML+=options(cities));
f.type.innerHTML+=options(types);
f.budget.innerHTML+=options(budgets);
function sizes(){
 const plot=f.type.value==='Plots', name=plot?'Plot size':'BHK';
 $('#sizeTitle').textContent=name;
 f.size.setAttribute('aria-label',name);
 f.size.innerHTML='<option value="">Any '+(plot?'plot size':'BHK')+'</option>'+options(plot?['Under 100 gaj','100–200 gaj','201–300 gaj','Above 300 gaj']:['1 BHK','2 BHK','3 BHK','4 BHK','5+ BHK']);
}
sizes();
f.type.onchange=sizes;
const altText={
 flat:'Apartment towers overlooking a landscaped garden',house:'Independent house with a gated entrance',
 villa:'Contemporary villa with a wood-panelled facade',plot:'Open residential plot beside a paved road',
 new:'Residential towers with a shared garden',pool:'Apartment complex with a swimming pool',
 city0:'Airport Road in Mohali',city1:'Aerial view of Baltana, Zirakpur',city2:'Residential street in Sector 17, Panchkula',
 city3:'Mohali–Kharar flyover',city4:'New Chandigarh skyline',city9:'Aerial view of the Derabassi campus'
};
const image=name=>'<img src="images/'+name+'.webp" loading="lazy" decoding="async" alt="'+altText[name]+'">';
let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem('tp-home-saved')||'[]'))}catch{}
let mode='all';
const price=p=>'₹'+(p.price>=100?p.price/100+' crore':p.price+' lakh');
const area=p=>p.area.toLocaleString('en-IN')+(p.bhk?' sq. ft.':' sq. yd.');
function card(p){
 const label=p.title+' in '+p.city;
 return `<article class="listing">
 <div class="card-media"><a class="photo" href="${propertyUrls[p.id]}" aria-label="View ${label}">${image(p.image)}</a>
 <button class="heart" data-save="${p.id}" aria-label="Save ${label}" aria-pressed="${saved.has(p.id)}">${icon('heart')}</button></div>
 <div class="copy"><div class="card-status"><span class="status-dot"></span>${p.stage}</div><strong class="card-price">${price(p)}</strong><h3><a href="${propertyUrls[p.id]}">${p.title}</a></h3><p class="card-location">${icon('pin')}${p.city}</p>
 <div class="card-spec"><span>${icon(p.bhk?'home':'arch')} ${area(p)}</span><span>${p.extra}</span></div>
 <div class="actions"><a class="outline" href="${propertyUrls[p.id]}">View details</a><button class="primary" data-lead="${p.id}">Enquire now</button></div></div></article>`;
}
function render(list,sel,recent=false){
 $(sel).innerHTML=list.map(p=>card(p,recent)).join('')||'<div class="empty"><h3>'+(mode==='saved'&&!recent?'No saved homes yet. Tap the heart to save one.':'No properties match this selection.')+'</h3><button data-all class="outline">View all properties</button></div>';
}
function modal(title,body){
 $('#inside').innerHTML='<h2 id="dialogTitle">'+title+'</h2>'+body;
 if(!popup.open)popup.showModal();
 $('#close').focus();
}
function details(p){
 if(p) location.href=propertyUrls[p.id];
}
function lead(p,visit=false){
 const title=visit?'Request a site visit':p?'Enquire now':'Get a callback';
 const fields=$('#callback').cloneNode(true);
 fields.removeAttribute('id');fields.className='';
 fields.querySelector('h3').remove();
 if(p)fields.querySelector('select').remove();
 fields.querySelector('button').textContent='Preview request';
 if(visit)fields.querySelector('button').insertAdjacentHTML('beforebegin','<label>Preferred date<input type="date" name="date" min="'+new Date().toLocaleDateString('sv-SE')+'" required></label>');
 modal(title,(p?'<p>'+p.title+' in '+p.city+' · TP-100'+p.id+'</p>':'')+'<small>Preview only. Your information stays on this page.</small>');
 $('#inside').append(fields);
}
document.addEventListener('submit',e=>{
 if(e.target===form)return;
 e.preventDefault();
 modal('Request preview','<p>Form validated. No enquiry was sent or saved. This demo is not connected to a sales team.</p>');
 e.target.reset();
});

const q=new URLSearchParams(location.search), stage=$('#stage'), sort=$('#sort'), only=$('#only-saved');
stage.innerHTML+=options(stages);
const stageOptions=$('#stage-options');
for(const option of stage.options){const label=document.createElement('label');const radio=document.createElement('input');radio.type='radio';radio.name='possession-filter';radio.value=option.value;const text=document.createElement('span');text.textContent=option.textContent;label.append(radio,text);stageOptions.append(label);radio.addEventListener('change',()=>{stage.value=radio.value;refresh()});}
for(const key of ['city','type','budget']){const v=q.get(key); if(v!==null) f[key].value=v; if(f[key].selectedIndex<0)f[key].selectedIndex=0;}
sizes(); f.size.value=q.get('size')||'';if(f.size.selectedIndex<0)f.size.selectedIndex=0;
stage.value=q.get('stage')||'';if(stage.selectedIndex<0)stage.selectedIndex=0;only.checked=q.has('saved');sort.value=q.get('sort')||'new';if(sort.selectedIndex<0)sort.value='new';
function refresh(){
 const filters=$('#active-filters');filters.replaceChildren();
 const values=[...['city','type','budget','size'].map(key=>[key,f[key].value]),['stage',stage.value],['saved',only.checked?'Saved only':'']];
 for(const [key,value] of values){if(!value)continue;const chip=document.createElement('button');chip.type='button';chip.textContent=value+' ×';chip.setAttribute('aria-label','Remove '+value+' filter');chip.onclick=()=>{if(key==='saved')only.checked=false;else if(key==='stage')stage.value='';else{f[key].value='';if(key==='type')sizes()}refresh()};filters.append(chip)}
 filters.hidden=!filters.childElementCount;

 stageOptions.querySelectorAll('input').forEach(r=>r.checked=r.value===stage.value);
 const {city,type,budget,size}=f;
 let list=properties.filter(p=>{const b=p.price<30?0:p.price<50?1:p.price<75?2:p.price<100?3:p.price<=200?4:5;const s=p.bhk?Math.min(p.bhk,5):p.area<100?1:p.area<=200?2:p.area<=300?3:4;return (!city.value||p.city===city.value)&&(!type.value||p.type===type.value)&&(!budget.value||b===budget.selectedIndex-1)&&(!size.value||(!!p.bhk===(type.value!=='Plots')&&size.selectedIndex===s))&&(!stage.value||p.stage===stage.value)&&(!only.checked||saved.has(p.id));});
 if(sort.value==='new')list.sort((a,b)=>b.id-a.id);if(sort.value==='low')list.sort((a,b)=>a.price-b.price);if(sort.value==='high')list.sort((a,b)=>b.price-a.price);if(sort.value==='area')list.sort((a,b)=>(b.area*(b.bhk?1:9))-(a.area*(a.bhk?1:9)));
 $('#result-title').textContent=only.checked?'Saved properties':(type.value||'Properties')+(city.value?' in '+city.value:' in Tricity');$('#count').textContent=list.length+' '+(list.length===1?'property':'properties')+' found · Sample inventory';mode=only.checked?'saved':'all';render(list,'#results');$('#saved').textContent='Saved'+(saved.size?' ('+saved.size+')':'');
 const params=new URLSearchParams();for(const k of ['city','type','budget','size'])if(f[k].value)params.set(k,f[k].value);if(stage.value)params.set('stage',stage.value);if(only.checked)params.set('saved','1');if(sort.value!=='new')params.set('sort',sort.value);try{history.replaceState(null,'','properties.html'+(params.size?'?'+params:''))}catch{}
}
function reset(){form.reset();sizes();stage.value='';only.checked=false;sort.value='new';refresh()}
form.onsubmit=e=>{e.preventDefault();refresh()};f.type.onchange=()=>{sizes();refresh()};for(const k of ['city','budget','size'])f[k].onchange=refresh;stage.onchange=sort.onchange=only.onchange=refresh;
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>{const el=e.target.closest('button,a');if(el?.id==='menu'){menu(!$('#nav').classList.contains('open'));return}menu(false);if(e.target===popup){popup.close();return}if(!el)return;const d=el.dataset,p=properties.find(x=>x.id===Number(d.view||d.lead));if(el.id==='close')popup.close();else if(el.id==='reset'||('all' in d)){e.preventDefault();reset()}else if(el.id==='saved'){reset();only.checked=true;refresh()}else if('save' in d){const id=Number(d.save);saved.has(id)?saved.delete(id):saved.add(id);try{localStorage.setItem('tp-home-saved',JSON.stringify([...saved]))}catch{}refresh()}else if(d.view)details(p);else if(d.lead||el.classList.contains('callback'))lead(p);else if('city' in d||'type' in d){reset();if('city' in d)f.city.value=cities[d.city];if('type' in d)f.type.value=types[d.type];sizes();refresh();window.scrollTo(0,0)}else if(d.info)modal(d.info,'<p>Information is not configured in this preview.</p>')});refresh();
