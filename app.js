const H={"n20": "9d74b359333201eb200c8d07276b4a535b4bc50b5aaaee0fe40b9bc77eef5d1f", "praga": "704708fab2acac0cbb401253ab671e9479b2b84a0c11ed1d428eff814148c97b", "prague": "0e081bab7adb79b425c1a60ef6de7a3a7d8aac8b6dd7f2cf6c42dbb6480a0aa3", "login": "9081a2cb87bb61dc7b3a9d426b2604a864de3a7e3c08c5a181d2b9745169a5fe", "c": ["30bd964a9d5c5981699b36391654723f3ca6bd07cf51ba0626a3941fa2b4ace0", "74ed343948b4149017d7adb6459d0d177fb2e1065223ed5c372f22069412f72c", "a137f0bb6339782623e9dc0b782bb7c13a32f8f8837a8166ad373751292ce131", "5cfabd5c7e42f64b3dfce9ad0b444ad2725767f115d874a99193c527c9fec814"], "q1": "56370330e463da783bb543bccd0c837b416370da3498ce646e902e6865210acf", "q2": "4e438e7f94d79b9f1595e588d8ae495eb793b677136d5f9590ec7415c07a9988"};
const $=s=>document.querySelector(s),go=u=>location.href=u;
const S={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const norm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,'');
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('acertijo:'+norm(s))))].map(b=>b.toString(16).padStart(2,'0')).join('');
window.hashOf=hash;
const T={es:{ok:'Confirmar',bad:'Respuesta incorrecta. Inténtalo de nuevo.',p2a:'Buen trabajo, este era realmente fácil. Veamos el siguiente.',p2b:'¿Cuál ha sido mi lugar favorito de vuestro planeta?',home:'Muy bien hecho. A partir de ahora te doy libertad para que lo resuelvas como quieras.',wip:'Esta sección todavía está en construcción.',foto:'No serás capaz de verlo si no miras en lo <b>MÁS</b> fondo de la imagen',cor1:'Me ha gustado mucho vuestro idioma. Como experimento enseñé a un pueblo de la antigüedad cómo hablarlo.',cor2:'He aquí un tablero que trascendió en el tiempo de dicho pueblo. Creo que contiene palabras en vuestro idioma pero yo no sé leerlo.',dl:'Descargar imagen',l1:'Alemán',l2:'Corchetes',l3:'Foto',l4:'Sudoku'},
en:{ok:'Confirm',bad:'Wrong answer. Try again.',p2a:'Good job, this one was really easy. Let\'s see the next one.',p2b:'What has been my favorite place on your planet?',home:'Well done. From now on I give you the freedom to solve it however you like.',wip:'This section is still under construction.',foto:'You will not be able to see it unless you look at the <b>DEEPEST</b> part of the image',cor1:'I really liked your language. As an experiment, I taught an ancient people how to speak it.',cor2:'Here is a board that survived through the ages of that people. I believe it contains words in your language, but I cannot read it.',dl:'Download image',l1:'German',l2:'Brackets',l3:'Photo',l4:'Sudoku'}};
const FL={es:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#c60b1e"/><rect y="5" width="30" height="10" fill="#ffc400"/></svg>',en:'<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="12"/><path d="M30 0V40M0 20H60" stroke="#c8102e" stroke-width="7"/></svg>'};
let lang=S.get('lang')==='en'?'en':'es';
const P=document.body.dataset.page,prog=+S.get('prog')||0;
const app=!['index','pregunta'].includes(P);
if(P==='hash'){}
else if((P==='index'||P==='pregunta')&&prog>=2)go('inicio.html');
else if(P==='pregunta'&&prog<1)go('index.html');
else if(app&&prog<2)go('index.html');
else if(/^noticia/.test(P)&&!S.get('login'))go('aleman.html');
else if(P==='final'&&!S.get('codigos'))go('codigos.html');
function apply(){
 if(!document.body.dataset.fixed)document.documentElement.lang=lang;
 document.querySelectorAll('[data-t]').forEach(e=>e.title=T[lang][e.dataset.t]);document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=T[lang][e.dataset.i]);
 const tb=$('#tablero');if(tb)tb.src='img/tablero_'+(lang==='en'?'eng':'esp')+'.png';const b=$('#lang');if(b)b.innerHTML=FL[lang]+'<small>▾</small>';
}
const I={home:'<svg viewBox="0 0 24 24"><path d="M12 3 2 12h3v9h5v-6h4v6h5v-9h3z"/></svg>',img:'<svg viewBox="0 0 24 24"><path d="M3 4h18v16H3zm3 13h12l-4-5-3 4-2-2zm2-9a2 2 0 1 0 0 .1z"/></svg>',sud:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="18"/><path d="M9.5 3v18M14.5 3v18M4 9h16M4 15h16"/></svg>'};
const hd=document.createElement('header');
hd.innerHTML=(app?'<a class="brand" href="codigos.html" aria-label="Códigos"><img src="img/logo_stega.png" alt=""></a><nav><a href="inicio.html" aria-label="Inicio">'+I.home+'</a><a href="aleman.html" aria-label="BND"><img src="img/bnd_logo.png" alt=""></a><a href="corchetes.html" aria-label="Corchetes" class="br">{ }</a><a href="foto.html" aria-label="Foto">'+I.img+'</a><a href="sudoku.html" aria-label="Sudoku"><img src="img/sudoku.png" alt=""></a></nav>':'')+'<button id="lang" type="button" aria-label="Idioma / Language"></button>';
if(app)hd.className='bar';else hd.className='min';
document.body.prepend(hd);
$('#lang').onclick=()=>{lang=lang==='es'?'en':'es';S.set('lang',lang);apply()};
document.querySelectorAll(`nav a[href="${/^noticia/.test(P)?'aleman':P}.html"]`).forEach(a=>a.classList.add('on'));
apply();
const f=$('#f'),err=$('#err'),v=n=>f.elements[n].value;
const bad=()=>{err.hidden=false;err.textContent=P==='aleman'?'Benutzername oder Passwort falsch.':T[lang].bad;f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake')};
if(f)f.onsubmit=async e=>{e.preventDefault();err.hidden=true;
 if(P==='index'){if(await hash(v('a'))===H.n20&&await hash(v('b'))===H.n20){S.set('prog',1);go('pregunta.html')}else bad()}
 else if(P==='pregunta'){const x=await hash(v('a'));if(x===H.praga||x===H.prague){S.set('prog',2);go('inicio.html')}else bad()}
 else if(P==='aleman'){if(await hash(v('u')+'|'+v('p'))===H.login){S.set('login',1);go('noticias.html')}else bad()}
 else if(P==='codigos'){let ok=true;for(let i=0;i<4;i++)if(await hash(v('c'+i))!==H.c[i])ok=false;if(ok){S.set('codigos',1);go('final.html')}else bad()}
 else if(P==='final'){const i=[H.q1,H.q2].indexOf(await hash(v('a')));if(i<0)return bad();f.hidden=true;$('.q').hidden=true;$('#qr').innerHTML='<img src="img/respect.png" alt="Respect"><p class="code">'+['174','385'][i]+'</p>'}
};
if(P==='codigos'){const chk=async i=>{const el=f.elements['c'+i];S.set('c'+i,el.value);el.closest('.row').dataset.s=!el.value.trim()?'empty':(await hash(el.value))===H.c[i]?'ok':'bad'};
 for(let i=0;i<4;i++){const el=f.elements['c'+i];el.value=S.get('c'+i)||'';el.oninput=()=>chk(i);chk(i)}}
const au=$('#au');if(au){const pb=$('#play');pb.onclick=()=>au.paused?au.play():au.pause();au.onplay=()=>pb.textContent='❚❚';au.onpause=au.onended=()=>pb.textContent='▶'}
