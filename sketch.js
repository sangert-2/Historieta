// Rutas (respetan mayúsculas, GitHub Pages las distingue)
const FONDOS={cuarto:'Imagenes/CuartoDia.jpeg',noche:'Imagenes/CuartoNoche.jpeg',aula:'Imagenes/Aula.jpeg',
  univalle:'Imagenes/UniValle.jpeg',boulevar:'Imagenes/Boulevar.jpeg'};
const MUSICA={tensa:'tension',neutra:'neutro',esperanza:'inspiracion'};
const POSES=['ojoscerrados','pensativo','sonrisa','sorpresa'];

// Precarga para que no parpadee al cambiar
POSES.forEach(p=>{new Image().src=`Personaje/${p}.png`;});
Object.values(FONDOS).forEach(s=>{new Image().src=s;});

// Lista plana de líneas
const L=[];
ESCENAS.forEach(e=>e.l.forEach((x,j)=>L.push({e,quien:x[0],texto:x[1],pose:x[2]||'pensativo',primera:j===0})));

const $=id=>document.getElementById(id);
const juego=$('juego'),caja=$('caja'),texto=$('texto');
let idx=-1,tipeando=false,timer,mute=false,actual=null,ps={izq:'pensativo',der:'pensativo'};

// Audio (si falta un archivo, la historieta sigue funcionando)
const pistas={};
Object.entries(MUSICA).forEach(([k,f])=>{
  const a=new Audio(`Sonidos/${f}.mp3`);a.loop=true;a.volume=0;pistas[k]=a;});
function fade(a,to,fin){
  clearInterval(a._f);
  a._f=setInterval(()=>{
    const d=to-a.volume;
    if(Math.abs(d)<.03){a.volume=to;clearInterval(a._f);fin&&fin();}
    else a.volume=Math.min(1,Math.max(0,a.volume+Math.sign(d)*.03));
  },60);
}
function musica(n){
  if(n===actual)return;actual=n;
  Object.entries(pistas).forEach(([k,a])=>{
    if(k===n){a.play().catch(()=>{});fade(a,mute?0:.35);}
    else fade(a,0,()=>a.pause());
  });
}
function efecto(n){
  if(!n||mute)return;
  const a=new Audio(`Sonidos/${n}.mp3`);a.volume=.6;a.play().catch(()=>{});
}

function poner(lado,tipo,pose,habla){
  const el=$(lado);
  if(!tipo){el.style.display='none';el.innerHTML='';return;}
  el.style.display='block';
  el.className='pj '+tipo+(habla?'':' apagado');
  el.innerHTML=`<img src="Personaje/${pose}.png" alt="">`;
}
function escribir(t){
  clearInterval(timer);let k=0;tipeando=true;texto.textContent='';
  timer=setInterval(()=>{
    texto.textContent=t.slice(0,++k);
    if(k>=t.length){clearInterval(timer);tipeando=false;}
  },22);
}
function mostrar(){
  const l=L[idx],e=l.e;
  if(l.primera){
    $('fondo').style.backgroundImage=`url("${FONDOS[e.f]}")`;
    $('fondo').style.filter=`grayscale(${1-e.c})`;
    ps={izq:'pensativo',der:'pensativo'};
    musica(e.m);efecto(e.ef);
  }
  // quién habla → su pose cambia en cada clic (narración: personaje de la izquierda)
  const hab={'Santiago':'s','Navegante Saturado':'n','Mejor Versión':'m'}[l.quien];
  const lado=(hab&&e.der===hab&&e.izq!==hab)?'der':'izq';
  ps[lado]=l.pose;
  poner('izq',e.izq,ps.izq,!hab||lado==='izq');
  poner('der',e.der,ps.der,!hab||lado==='der');
  $('nombre').textContent=l.quien;
  texto.className=l.quien?'':'narra';
  $('prog').textContent=`${idx+1} / ${L.length}`;
  $('btnSig').textContent=idx===L.length-1?'Terminar ✔':'Siguiente ▶';
  escribir(l.texto);
}
function avanzar(){
  if(tipeando){clearInterval(timer);texto.textContent=L[idx].texto;tipeando=false;return;}
  if(idx<L.length-1){idx++;mostrar();}
  else{idx=-1;juego.classList.add('inicio');$('portada').hidden=false;caja.hidden=true;$('barra').hidden=true;
    $('btnInicio').textContent='Ver de nuevo';}
}
function atras(){
  if(idx<1)return;
  clearInterval(timer);tipeando=false;idx-=2;avanzar();
}

$('btnInicio').onclick=e=>{
  e.stopPropagation();
  juego.classList.remove('inicio');
  $('portada').hidden=true;caja.hidden=false;$('barra').hidden=false;
  idx=0;mostrar();
};
$('btnMute').onclick=e=>{
  e.stopPropagation();mute=!mute;
  $('btnMute').textContent=mute?'🔇':'🔊';
  Object.entries(pistas).forEach(([k,a])=>{if(k===actual)fade(a,mute?0:.35);});
};
$('btnSig').onclick=e=>{e.stopPropagation();avanzar();};
document.addEventListener('keydown',e=>{
  if(caja.hidden||e.target.id==='btnSig')return;
  if([' ','Enter','ArrowRight'].includes(e.key)){e.preventDefault();avanzar();}
  if(e.key==='ArrowLeft')atras();
});
