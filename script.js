(() => {
  'use strict';
  const WHATSAPP='27677574436';
  const menu=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav');
  menu?.addEventListener('click',()=>{const open=nav?.classList.toggle('open')??false;menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');menu.textContent=open?'×':'☰'});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu){menu.textContent='☰';menu.setAttribute('aria-label','Open navigation')}}));
  const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
  const money=a=>`R${Number(a).toLocaleString('en-ZA',{maximumFractionDigits:0})}`;
  const extras=[...document.querySelectorAll('.addon')],dialog=document.getElementById('order-dialog');let selected=null;
  const extraTotal=()=>extras.filter(i=>i.checked).reduce((s,i)=>s+Number(i.dataset.price||0),0);
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v};
  const update=()=>{const total=extraTotal();set('extra-total',money(total));if(selected&&dialog?.open){set('dialog-plan',selected.name);set('dialog-total',money(selected.price+total));set('dialog-deposit',money(Math.ceil((selected.price+total)/2)))}};
  extras.forEach(i=>i.addEventListener('change',update));update();
  document.querySelectorAll('.plan-button').forEach(button=>button.addEventListener('click',()=>{const card=button.closest('.plan');if(!card||!dialog?.showModal)return;selected={name:card.dataset.plan||'Website package',price:Number(card.dataset.price||0)};update();dialog.showModal()}));
  document.querySelector('.close-dialog')?.addEventListener('click',()=>dialog?.close());dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  document.getElementById('send-order')?.addEventListener('click',()=>{if(!selected)return;const chosen=extras.filter(i=>i.checked).map(i=>`${i.dataset.name} (${money(i.dataset.price)})`);const total=selected.price+extraTotal();const name=document.getElementById('client-name')?.value.trim()||'Not provided';const message=[`Hi AbantuWeb.Designer, I'd like to get started.`,`Name: ${name}`,`Package: ${selected.name} (${money(selected.price)})`,`Extras: ${chosen.length?chosen.join(', '):'None'}`,`Estimated total: ${money(total)}`,`Indicative 50% deposit: ${money(Math.ceil(total/2))}`,'Please contact me to confirm the brief and next steps.'].join('\n');window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer')});
})();
