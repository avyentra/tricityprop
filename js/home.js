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
$('#typeCards').innerHTML=types.map((v,i)=>'<button data-type="'+i+'">'+image(['flat','house','villa','plot'][i])+v+'</button>').join('');
$('#cityCards').innerHTML=cities.map((v,i)=>'<button data-city="'+i+'">'+image('city'+[0,1,2,3,4,9][i])+'<span>'+v+'</span></button>').join('');
$('#ranges').innerHTML=budgets.map((v,i)=>'<button data-budget="'+i+'">'+v+'</button>').join('');
let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem('tp-home-saved')||'[]'))}catch{}
let mode='featured', matches=properties, category=0, statusTab=0;
const price=p=>'₹'+(p.price>=100?p.price/100+' crore':p.price+' lakh');
const area=p=>p.area.toLocaleString('en-IN')+(p.bhk?' sq. ft.':' sq. yd.');
function card(p,recent){
 const label=recent?p.title:p.title+' in '+p.city;
 return `<article class="listing">
 <button class="photo" data-view="${p.id}" aria-label="View ${p.title} in ${p.city}">${image(p.image)}</button>
 <strong class="badge">${p.stage}</strong>
 <button class="heart" data-save="${p.id}" aria-label="Save ${label}" aria-pressed="${saved.has(p.id)}">${icon('heart')}</button>
 <div class="copy"><strong>${price(p)}</strong><h3>${label}</h3><p>${recent?p.city+' · '+area(p):area(p)+' · '+p.extra}</p>
 <div class="actions"><a class="outline" href="${propertyUrls[p.id]}">View details</a><button class="primary" data-lead="${p.id}">Enquire now</button></div></div></article>`;
}
function render(list,sel,recent=false){
 $(sel).innerHTML=list.map(p=>card(p,recent)).join('')||'<div class="empty"><h3>'+(mode==='saved'&&!recent?'No saved homes yet. Tap the heart to save one.':'No properties match this selection.')+'</h3><button data-all class="outline">View all properties</button></div>';
}
function tabs(el,names,active){
 $(el).innerHTML=names.map((n,i)=>'<button data-tab="'+i+'" aria-pressed="'+(i===active)+'" class="'+(i===active?'active':'')+'">'+n+'</button>').join('');
}
function refresh(){
 const list=mode==='saved'?properties.filter(p=>saved.has(p.id)):mode==='search'?matches:properties;
 const filtered=category?list.filter(p=>p.type===types[[0,0,3,2,1][category]]):mode==='featured'?list.filter(p=>p.featured):list;
 $('#heading').textContent=({featured:'Featured Properties in Tricity',search:'Search results',saved:'Saved properties',all:'All properties'})[mode];
 $('#tag').textContent=mode==='featured'?'Discover your next home':filtered.length+' '+(filtered.length===1?'match':'matches');
 $('#all').textContent=mode==='all'?'Show featured →':'View all properties →';
 tabs('#typeTabs',['All','Flats','Plots','Villas','Kothis'],category);
 $('#typeTabs').hidden=mode==='search'||mode==='saved';
 render(filtered,'#results');
 tabs('#statusTabs',['All',...stages],statusTab);
 render(properties.filter(p=>!statusTab||p.stage===stages[statusTab-1]).slice(0,4),'#recent',true);
 $('#saved').textContent='Saved'+(saved.size?' ('+saved.size+')':'');
}
function show(modeName){
 mode=modeName;category=0;refresh();$('#properties').scrollIntoView();
}
function search(ready=false){
 const {city,type,budget,size}=f;
 matches=properties.filter(p=>{
   const b=p.price<30?0:p.price<50?1:p.price<75?2:p.price<100?3:p.price<=200?4:5;
   const s=p.bhk?Math.min(p.bhk,5):p.area<100?1:p.area<=200?2:p.area<=300?3:4;
   return (!ready||p.stage===stages[0])&&(!city.value||p.city===city.value)&&(!type.value||p.type===type.value)&&
    (!budget.value||b===budget.selectedIndex-1)&&(!size.value||(!!p.bhk===(type.value!=='Plots')&&size.selectedIndex===s));
 });
 show('search');
}
form.onsubmit=e=>{e.preventDefault();search()};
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
const links=[['Company','About Us','Contact Us','Our Builders','How It Works','FAQs','Blog'],['Properties','Flats','Villas','Plots','Kothis','Builder Floors','Penthouses'],['Locations',...cities],['Contact','Phone Number','WhatsApp','Email','Office Address','Social Media','Google Maps']];
const anchors={'About Us':'about','Contact Us':'contact','Our Builders':'partners','How It Works':'steps'};
$('#links').innerHTML=links.map(([title,...items],j)=>'<div><h3>'+title+'</h3>'+items.map((v,i)=>anchors[v]?'<a href="#'+anchors[v]+'">'+v+'</a>':'<button '+(j===2?'data-city="'+i+'"':j===1&&i<4?'data-type="'+[0,2,3,1][i]+'"':'data-info="'+v+'"')+'>'+v+'</button>').join('')+'</div>').join('');
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');
 if(el?.id==='menu'){menu(!$('#nav').classList.contains('open'));return}
 menu(false);
 if(e.target===popup){popup.close();return}
 if(!el)return;
 const d=el.dataset;
 const p=properties.find(item=>item.id===Number(d.view||d.lead||d.visit));
 if(el.id==='close')popup.close();
 else if(el.id==='saved')show('saved');
 else if('all' in d){e.preventDefault();form.reset();sizes();show(el.id==='all'&&mode==='all'?'featured':'all')}
 else if('save' in d){
   const id=Number(d.save);saved.has(id)?saved.delete(id):saved.add(id);
   try{localStorage.setItem('tp-home-saved',JSON.stringify([...saved]))}catch{}
   refresh();
 }else if(d.view)details(p);
 else if(d.lead||d.visit||el.classList.contains('callback'))lead(p,!!d.visit);
 else if('tab' in d){
   if(el.parentElement.id==='typeTabs')category=+d.tab;else statusTab=+d.tab;
   refresh();
 }else if(['quick','city','type','budget'].some(key=>key in d)){
   form.reset();
   if(d.city)f.city.value=cities[d.city];
   if(d.type)f.type.value=types[d.type];
   if(d.budget)f.budget.value=budgets[d.budget];
   if(d.quick==='plot')f.type.value='Plots';
   if(+d.quick)f.type.value='Flats';
   sizes();
   if(+d.quick)f.size.selectedIndex=+d.quick;
   search(d.quick==='ready');
 }else if(d.info){
 const info={'FAQs':'Choose a listing and select View details to request a site visit. You can save listings using the heart without creating an account.','Privacy Policy':'Saved property IDs stay in this browser. Preview forms do not send personal details.','Terms of Use':'This is a design preview. Prices, reviews and availability are illustrative.','Blog':'No articles have been published yet.','Builder Floors':'No builder floors are listed yet.','Penthouses':'No penthouses are listed yet.'};
 modal(d.info,'<p>'+(info[d.info]||'Company contact details are not configured in this preview.')+'</p>');
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
refresh();

// Reveal at the location section. Native sticky positioning handles the footer.
const locationHeading = document.querySelector('#locations h2');
const callbackSection = document.querySelector('#contact');
const desktopView = window.matchMedia('(min-width: 1024px)');
function updateCallbackVisibility() {
  const visible = !desktopView.matches || locationHeading.getBoundingClientRect().top < window.innerHeight;
  callbackSection.classList.toggle('in-range', visible);
}
window.addEventListener('scroll', updateCallbackVisibility, {passive:true});
window.addEventListener('resize', updateCallbackVisibility);
window.addEventListener('pageshow', updateCallbackVisibility);
document.fonts.ready.then(updateCallbackVisibility);
updateCallbackVisibility();

const incoming=new URLSearchParams(location.search);if(incoming.has('saved'))show('saved');else if(incoming.has('city')||incoming.has('type')){form.reset();if(incoming.has('city'))f.city.value=cities[Number(incoming.get('city'))]||'';if(incoming.has('type'))f.type.value=types[Number(incoming.get('type'))]||'';sizes();search(false);}
