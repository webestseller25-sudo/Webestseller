(()=>{
const box=document.getElementById('consent'),key='wbs-choice-v1',api=document.querySelector('meta[name=service-api]')?.content;
let counted=false,accepted=false;
function measure(){
 if(!api||!accepted||counted)return;
 counted=true;
 fetch(api+'/view',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:document.body.dataset.page})}).catch(()=>{counted=false})
}
function choose(yes){
 accepted=yes;const expiry=new Date();expiry.setMonth(expiry.getMonth()+6);
 try{localStorage.setItem(key,JSON.stringify({yes,until:+expiry}))}catch{}
 box.hidden=true;measure()
}
document.querySelectorAll('[data-state]').forEach(e=>e.textContent=api?'Mesure disponible sur accord.':'Mesure désactivée sur cet hébergement.');
document.querySelectorAll('[data-cookies]').forEach(b=>b.onclick=()=>{box.hidden=false;box.querySelector('button').focus()});
box.querySelectorAll('button').forEach(b=>b.onclick=()=>choose(b.value==='oui'));
let saved;
try{saved=JSON.parse(localStorage.getItem(key));if(!(saved?.until>Date.now()&&typeof saved.yes==='boolean')){localStorage.removeItem(key);saved=null}}catch{}
if(saved){accepted=saved.yes;measure()}else box.hidden=false;
window.addEventListener('storage',e=>{if(e.key===key||!e.key)accepted=false});
const form=document.getElementById('cart-section');
if(!form)return;
let busy=false;const sends=[];
async function authorize(data,err){
 err.textContent='';
 if(busy)return false;
 const now=Date.now();
 while(sends.length&&sends[0]<now-60000)sends.shift();
 if(sends.length>=3){err.textContent='Trois ouvertures en une minute. Patiente un instant.';return false}
 if(data.website)return false;
 sends.push(now);
 if(!api)return true;
 busy=true;
 try{
 const res=await fetch(api+'/validate',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(6000)});
 if(res.ok)return true;
 err.textContent=res.status===429?'Trop de demandes. Réessaie dans une minute.':'Vérifie les champs ou appelle le 06 73 10 29 50.'
 }catch{err.textContent='Validation indisponible. Réessaie ou appelle le 06 73 10 29 50.'}finally{busy=false}
 return false
}
function error(el,msg){
 el.setAttribute('aria-invalid',String(!!msg));
 document.getElementById(el.name+'-error').textContent=msg;return !msg
}
function validate(el){
 const v=el.value.trim();
 if(el.required&&!v)return error(el,'Ce champ est obligatoire.');
 if(el.name==='nom'&&v.length<2)return error(el,'Indique au moins deux caractères.');
 if(el.name==='tel'&&(!/^\+?[0-9 ().-]+$/.test(v)||!/^\d{8,15}$/.test(v.replace(/\D/g,''))))return error(el,'Indique un numéro de 8 à 15 chiffres.');
 if(el.name==='email'&&v&&(el.validity.typeMismatch||!/^\S+@[^@\s]+\.[^@\s]+$/.test(v)))return error(el,'Exemple : nom@entreprise.fr');
 if(el.name==='projet'&&v.length<5)return error(el,'Décris ton projet en au moins cinq caractères.');
 return error(el,'')
}
const fields=[...form.querySelectorAll('[aria-describedby]')];
fields.forEach(el=>el.oninput=()=>validate(el));
form.onsubmit=async e=>{
 e.preventDefault();
 const invalid=fields.filter(el=>!validate(el));if(invalid.length){invalid[0].focus();return}
 const data=Object.fromEntries(new FormData(form));
 const message=['Bonjour WeBestSeller, je souhaite un devis gratuit.',document.getElementById('items').textContent,document.getElementById('plaque').checked?'Plaque NFC offerte':'',document.getElementById('promo').checked?'BIENVENUE −10 %':'',document.getElementById('total').textContent,...fields.map(el=>el.value.trim())].filter(Boolean).join('\n');
 if(await authorize(data,document.getElementById('problem')))location.assign('https://wa.me/33673102950?text='+encodeURIComponent(message))
};
window.openChat=async(msg,trap,err)=>{
 const text=msg.value.trim();
 if(!text){err.textContent='Écris un message avant de continuer.';msg.focus();return}
 if(await authorize({message:text,website:trap.value},err))location.assign('https://wa.me/33673102950?text='+encodeURIComponent(text))
};
})();