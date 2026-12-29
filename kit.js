/* Kit de acessibilidade. Aparece em todas as páginas e guarda as escolhas só neste aparelho. */
(function(){
var H=document.documentElement,K='td_kit',P={};
try{P=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}
var OP=[['noturno','Modo noturno'],['contraste','Alto contraste'],['dislexia','Letra para dislexia'],['espaco','Mais espaço entre linhas'],['links','Destacar links'],['grande','Botões maiores'],['parado','Parar movimentos'],['toque','Ouvir o texto que eu tocar']];
function aplica(){
 OP.forEach(function(o){H.classList.toggle('k-'+o[0],!!P[o[0]])});
 ['verde','azul','cinza'].forEach(function(c){H.classList.toggle('k-cor-'+c,P.cor===c)});
 H.style.setProperty('--z',[1,1.15,1.3,1.5,1.75][P.letra||0]);
}
aplica();
function guarda(){aplica();try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}}
function monta(){
 var fala=window.speechSynthesis&&window.SpeechSynthesisUtterance,d=document.createElement('div');d.className='kit';
 d.innerHTML='<button type="button" class="kit-abre" aria-expanded="false" aria-controls="kit"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="4.5" r="1.6" fill="currentColor"/><path d="M4.5 8.5 12 10l7.5-1.5M12 10v5m0 0-3.5 6M12 15l3.5 6"/></svg><span>Acessibilidade</span></button>'+
 '<div id="kit" role="region" aria-label="Acessibilidade" hidden><div class="kit-topo"><b>Acessibilidade</b><button type="button" data-a="fecha" aria-label="Fechar acessibilidade">Fechar</button></div>'+
 '<p class="kit-t" id="kl">Tamanho da letra</p><div class="kit-linha" role="group" aria-labelledby="kl"><button type="button" data-a="menos" aria-label="Diminuir a letra">A−</button><span id="kn" aria-live="polite"></span><button type="button" data-a="mais" aria-label="Aumentar a letra">A+</button></div>'+
 (fala?'<p class="kit-t">Ouvir</p><button type="button" class="kit-largo" data-a="ouvir">Ouvir esta página</button>':'')+
 '<p class="kit-t">Libras</p><button type="button" class="kit-largo" data-a="libras">Ligar Libras</button>'+
 '<p class="kit-t">Tela</p>'+OP.filter(function(o){return o[0]!=='toque'||fala}).map(function(o){return '<button type="button" class="kit-op" role="switch" data-o="'+o[0]+'"><span>'+o[1]+'</span><i aria-hidden="true"></i></button>'}).join('')+
 '<label class="kit-t" for="kc">Cores para daltônicos</label><select id="kc"><option value="">Cores normais</option><option value="verde">Dificuldade com verde e vermelho</option><option value="azul">Dificuldade com azul e amarelo</option><option value="cinza">Sem cores (cinza)</option></select>'+
 '<button type="button" class="kit-largo" data-a="limpa">Voltar ao normal</button></div>';
 document.body.appendChild(d);
 var ab=d.querySelector('.kit-abre'),cx=d.querySelector('#kit');
 function mostra(){d.querySelector('#kn').textContent=['Normal','Maior','Grande','Muito grande','Enorme'][P.letra||0];d.querySelector('#kc').value=P.cor||'';[].forEach.call(d.querySelectorAll('.kit-op'),function(b){b.setAttribute('aria-checked',P[b.getAttribute('data-o')]?'true':'false')})}
 function abre(s){cx.hidden=!s;ab.setAttribute('aria-expanded',s?'true':'false');(s?cx.querySelector('[data-a=fecha]'):ab).focus()}
 ab.addEventListener('click',function(){abre(cx.hidden)});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!cx.hidden)abre(false)});
 d.querySelector('#kc').addEventListener('change',function(){P.cor=this.value;guarda()});
 cx.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var o=b.getAttribute('data-o'),a=b.getAttribute('data-a');
  if(o){P[o]=!P[o];if(o==='contraste'&&P[o])P.noturno=false;if(o==='noturno'&&P[o])P.contraste=false;if(o==='toque'&&!P[o])TD.cala();guarda();mostra()}
  if(a==='fecha')abre(false);
  if(a==='mais'||a==='menos'){P.letra=Math.max(0,Math.min(4,(P.letra||0)+(a==='mais'?1:-1)));guarda();mostra()}
  if(a==='limpa'){P={};TD.cala();guarda();mostra()}
  if(a==='libras')TD.libras(b);
  if(a==='ouvir'){if(TD.falando){TD.cala()}else{TD.fala(document.getElementById('conteudo').innerText,function(on){b.textContent=on?'Parar de ouvir':'Ouvir esta página'})}}
 });
 mostra();
 document.addEventListener('click',function(e){if(!P.toque||e.target.closest('.kit'))return;var t=e.target.closest('p,li,h1,h2,h3,dt,dd,summary,label,td,th,legend');if(t)TD.fala(t.innerText)});
}
/* leitura em voz alta: em pedaços, porque alguns celulares param em textos longos */
var TD=window.TD={falando:false,fim:null,vez:0,
 podeFalar:!!(window.speechSynthesis&&window.SpeechSynthesisUtterance),
 cala:function(){TD.vez++;TD.falando=false;if(TD.podeFalar)speechSynthesis.cancel();if(TD.fim){var f=TD.fim;TD.fim=null;f(false)}},
 fala:function(t,cb){if(!TD.podeFalar)return;TD.cala();var v=TD.vez,ps=(t||'').replace(/\s+/g,' ').match(/[^.!?;:]{1,180}(?:[.!?;:]+|\s|$)|\S{1,180}/g)||[],i=0;TD.falando=true;TD.fim=cb||null;if(cb)cb(true);
  (function prox(){if(v!==TD.vez)return;if(i>=ps.length)return TD.cala();var u=new SpeechSynthesisUtterance(ps[i++]);u.lang='pt-BR';u.rate=.95;var vs=speechSynthesis.getVoices().filter(function(x){return /^pt[-_]br/i.test(x.lang)});if(vs[0])u.voice=vs[0];u.onend=prox;u.onerror=function(){if(v===TD.vez)TD.cala()};speechSynthesis.speak(u)})()},
 libras:function(b){if(TD.lb)return;TD.lb=true;b.textContent='Abrindo Libras…';var w=document.createElement('div');w.setAttribute('vw','');w.className='enabled';w.innerHTML='<div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div>';document.body.appendChild(w);
  var s=document.createElement('script');s.src='https://vlibras.gov.br/app/vlibras-plugin.js';
  s.onload=function(){try{new window.VLibras.Widget('https://vlibras.gov.br/app');if(document.readyState==='complete'&&typeof window.onload==='function')window.onload();b.textContent='Libras ligado: toque no ícone azul'}catch(e){}};
  s.onerror=function(){w.remove();TD.lb=false;b.textContent='Libras não abriu. Tente de novo'};document.head.appendChild(s)}
};
window.addEventListener('pagehide',function(){TD.cala()});
if(document.body)monta();else document.addEventListener('DOMContentLoaded',monta);
})();
