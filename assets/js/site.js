/* Progressive enhancement only. Navigation and content remain usable without JS. */
(() => {
  const menu = document.querySelector('[data-menu]');
  if (menu instanceof HTMLDetailsElement) {
    const summary = menu.querySelector('summary');
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) { menu.open = false; summary?.focus(); }
    });
    document.addEventListener('click', event => {
      if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    });
    menu.addEventListener('focusout', () => requestAnimationFrame(() => {
      if (!menu.contains(document.activeElement)) menu.open = false;
    }));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
  }
  const form = document.querySelector('[data-email-draft]');
  if (!(form instanceof HTMLFormElement)) return;
  const requestedService = new URLSearchParams(location.search).get('service');
  const selector = form.querySelector('[name=service]');
  const serviceValues = {direction:'strategy',operations:'operations',positioning:'positioning'};
  if (selector instanceof HTMLSelectElement && requestedService && Object.hasOwn(serviceValues, requestedService)) selector.value = serviceValues[requestedService];
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const body = `Name: ${values.get('name')}\nEmail: ${values.get('email')}\nBusiness: ${values.get('business') || 'Not provided'}\nArea: ${values.get('service')}\n\n${values.get('message')}`;
    const link = document.querySelector('[data-draft-link]');
    const result = document.querySelector('[data-form-result]');
    if (!(link instanceof HTMLAnchorElement) || !(result instanceof HTMLElement)) return;
    link.href = `mailto:${form.dataset.recipient}?subject=${encodeURIComponent('A conversation about ' + values.get('service'))}&body=${encodeURIComponent(body)}`;
    result.hidden = false;
    result.focus();
  });
})();

(() => {const form=document.querySelector('[data-enquiry]');if(!(form instanceof HTMLFormElement))return;const interest=form.querySelector('#interest'),size=form.querySelector('#size'),date=form.querySelector('#date'),fulfilment=form.querySelector('#fulfilment'),query=new URLSearchParams(location.search);const selectAllowed=(select,value)=>{if(value&&[...select.options].some(o=>o.value===value))select.value=value;};selectAllowed(interest,query.get('interest'));if(interest.value==='seasonal-bouquet')selectAllowed(size,query.get('size'));const setFutureMin=()=>{const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);date.min=tomorrow.getFullYear()+'-'+String(tomorrow.getMonth()+1).padStart(2,'0')+'-'+String(tomorrow.getDate()).padStart(2,'0');};setFutureMin();form.querySelector('[data-enquiry-submit]').hidden=false;form.addEventListener('submit',event=>{event.preventDefault();setFutureMin();if(!form.reportValidity())return;const names={Interest:interest,'Bouquet size':size,Fulfilment:fulfilment};const body=[...new FormData(form)].map(([key,value])=>key+': '+(names[key]?names[key].selectedOptions[0].textContent:String(value))).join('\n');const result=document.querySelector('[data-enquiry-result]');result.querySelector('[data-enquiry-link]').href='mailto:'+form.dataset.recipient+'?subject='+encodeURIComponent('Rosa flower enquiry')+'&body='+encodeURIComponent(body);result.hidden=false;result.focus();});})();
(() => {
 const dialog=document.querySelector('[data-viewer]');
 if(!(dialog instanceof HTMLDialogElement) || typeof dialog.showModal!=='function')return;
 const allLinks=[...document.querySelectorAll('a[data-lightbox]')];
 const image=dialog.querySelector('[data-viewer-image]'),caption=dialog.querySelector('[data-viewer-caption]'),counter=dialog.querySelector('[data-viewer-count]');
 let links=[],index=0,trigger=null,previousOverflow='';
 const render=()=>{const link=links[index];image.src=link.href;image.alt=link.dataset.alt||link.querySelector('img')?.alt||'';caption.textContent=link.dataset.caption||image.alt;counter.textContent=`Image ${index+1} of ${links.length}`;};
 allLinks.forEach(link=>link.addEventListener('click',event=>{
  if(event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
  event.preventDefault();links=allLinks.filter(a=>!a.closest('[data-filter-item]')?.hidden);index=links.indexOf(link);trigger=link;render();previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';dialog.showModal();
 }));
 const step=direction=>{index=(index+direction+links.length)%links.length;render();};
 dialog.querySelector('[data-viewer-prev]').addEventListener('click',()=>step(-1));
 dialog.querySelector('[data-viewer-next]').addEventListener('click',()=>step(1));
 dialog.querySelector('[data-viewer-close]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();step(-1);}if(event.key==='ArrowRight'){event.preventDefault();step(1);}});
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;trigger?.focus();});

})();

(() => {const form=document.querySelector('[data-flower-controls]');if(!form)return;const search=form.querySelector('input'),category=form.querySelector('select'),items=[...document.querySelectorAll('[data-flower]')],query=new URLSearchParams(location.search),value=query.get('category');if(value&&[...category.options].some(o=>o.value===value))category.value=value;const term=query.get('search');if(term)search.value=term.slice(0,100);const apply=()=>{let count=0;items.forEach(item=>{item.hidden=(category.value!=='all'&&item.dataset.category!==category.value)||!item.dataset.search.includes(search.value.trim().toLowerCase());if(!item.hidden)count++;});document.querySelector('[data-flower-count]').textContent=count+' '+(count===1?'arrangement':'arrangements')+' shown';document.querySelector('[data-flower-empty]').hidden=count!==0;};form.hidden=false;search.addEventListener('input',apply);category.addEventListener('change',apply);form.addEventListener('submit',e=>{e.preventDefault();apply();});const reset=()=>{search.value='';category.value='all';apply();};form.addEventListener('reset',e=>{e.preventDefault();reset();});document.querySelector('[data-flower-reset]').addEventListener('click',()=>{reset();search.focus();});apply();})();
(() => {const form=document.querySelector('[data-size-form]');if(!form)return;const apply=()=>{const selected=form.querySelector('input[type=radio]:checked');if(!selected)return;form.querySelector('[data-size-label]').textContent=selected.dataset.label;form.querySelector('[data-bouquet-price]').textContent='£'+selected.dataset.price;};form.querySelectorAll('input[type=radio]').forEach(radio=>radio.addEventListener('change',apply));apply();})();
