(function(){
var R=document.documentElement.getAttribute('data-raiz')||'';
function sem(s){return s.toLowerCase().normalize?s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''):s.toLowerCase()}
function abre(){var h=location.hash.slice(1);if(!h)return;var e=document.getElementById(h);if(e&&e.tagName==='DETAILS'){e.open=true;e.scrollIntoView()}}
window.addEventListener('hashchange',abre);abre();
var sair=document.getElementById('sair');
if(sair)sair.addEventListener('click',function(){try{document.body.innerHTML=''}catch(e){}location.replace('https://www.google.com.br/')});
/* caixa de perguntas: a resposta é feita na hora, no Apps Script. Aqui não há resposta pronta. */
var fb=document.getElementById('fb');
if(fb){
 var API=window.TD_API||'',C=document.getElementById('conversa'),q1=document.getElementById('q'),f2=document.getElementById('fb2'),q2=document.getElementById('q2'),HIST=[],ocupado=false;
 var PERIGO=/\b(agre[dg]\w*|agrid\w*|(me|nele|nela|minha \w+|meu \w+|crianca|menin[oa]) (bate[ur]?|batia|batem|batendo)|bate(u|ndo)?( em| n[ao])? (mim|crianca|filh[oa]|mae|pai|menin[oa]|mulher)|me (bat\w*|soc\w*|chut\w*|espanc\w*|empurr\w*|enforc\w*|persegu\w*|machuc\w*|segue|seguindo|tranc\w*|forc\w*|abus\w*)|(vai|quer|querendo|disse que|falou que|falando que)( ele| ela| vai)* me mata\w*|apanh(o|a|ei|ou|ando|amos)|espanc\w*|estupr\w*|molest\w*|violencia|protetiva|persegui\w*|stalk\w*|esfaq\w*|enforc\w*|mexeu n(ele|ela|a minha|o meu)|encost(ou|a|ando) em mim|abus(o|ou|ada|ado|ando)( sexual)?( d[aeo])? (minha|meu|filh\w*|crianca|sexual)|foto\w* intim\w*|nudes?|armad[oa]|control(a|ando) meu (celular|dinheiro)|(filh[oa]|crianca|menin[oa]|idos[oa])( \w+){0,4} (sumiu|desapareceu)|ameac\w*(?!( \w+){0,5} (penhor\w*|despej\w*|descont\w*|demit\w*|demis\w*|toma\w*|corta\w*|process\w*|negativ\w*)))\b/,
  VIDA=/\b(suicid\w*|((quero|vou|queria|vontade de|pens(o|ei|ando|ar)( em)?|penso em|tentei) (me )?(morrer|sumir(?! com)|matar|mata))|(quero|vou|queria|vontade de|em|tentei) me mata\w*|me cortar|tirar? (a )?minha vida|(acabar?|acaba) com (a )?minha vida)\b/,
  SAMU=/\b(dor (forte )?no peito|falta de ar|desmai(ou|ada|ado|ando)|nao (acorda|respira)|convuls\w*|engasg\w*|tomou veneno|overdose|sangrando muito|passando muito mal)\b/;
 var el=function(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
 var aparelho=function(){var i='';try{i=localStorage.getItem('td_ap')||''}catch(e){}if(!i){i=(Math.random().toString(36)+'00000000').slice(2,10);try{localStorage.setItem('td_ap',i)}catch(e){}}return i};
 var pede=function(d,ok,nao){var x=new XMLHttpRequest();x.open('POST',API);x.timeout=150000;x.onload=function(){var j;try{j=JSON.parse(x.responseText)}catch(e){return nao()}var v=document.querySelector('.versao');if(v&&/^\d{4}$/.test(j.versaoPlanilha))v.textContent=v.textContent.replace(/Pla v\d+/,'Pla v'+j.versaoPlanilha.slice(-3));ok(j)};x.onerror=x.ontimeout=nao;x.send(JSON.stringify(d))};
 var google=function(b,p){var k=el('a','','Procurar no Google só em sites oficiais');k.href='https://www.google.com/search?q='+encodeURIComponent(p+' (site:gov.br OR site:jus.br OR site:leg.br OR site:def.br)');k.target='_blank';k.rel='noopener noreferrer';var y=el('p');y.appendChild(k);b.appendChild(y)};
 var fones=function(vida){var u=el('div','urgente');u.setAttribute('role','alert');u.innerHTML=vida==='samu'?'<b>É urgência de saúde? Ligue <a href="tel:192">192 (SAMU)</a>.</b> É de graça, 24 horas. Ou vá agora à UPA ou ao pronto-socorro.':vida?'<b>Você não precisa passar por isso em silêncio.</b> Converse agora com alguém: <a href="tel:188">188 (CVV)</a>, de graça, a qualquer hora. Se há risco agora, ligue <a href="tel:192">192</a>.':'<b>Em perigo agora? Ligue <a href="tel:190">190</a>.</b> Mulher: <a href="tel:180">180</a>. Criança, idoso ou pessoa com deficiência: <a href="tel:100">100</a>. São de graça, 24 horas.';return u};
 var bloco=function(b,t,v){if(!v)return;b.appendChild(el('h3','',t));b.appendChild(el('p','',v))};
 var fim=function(){ocupado=false;document.getElementById('ir').disabled=false;document.getElementById('ir2').disabled=false};
 var mostra=function(b,j,p){
  b.innerHTML='';
  if(!j.ok){b.appendChild(el('p','',j.erro||'A resposta não chegou agora.'));google(b,p);var y=el('p');y.innerHTML='Se precisar de uma pessoa, veja <a href="ajuda/">onde ir e para quem ligar</a>.';b.appendChild(y);return}
  if(j.perigo&&!b.parentNode.querySelector('.urgente'))b.parentNode.insertBefore(fones(false),b);
  b.appendChild(el('p','r1',j.resposta));
  if(j.passos&&j.passos.length){b.appendChild(el('h3','','O que fazer'));var o=el('ol');j.passos.forEach(function(x){o.appendChild(el('li','',x))});b.appendChild(o)}
  bloco(b,'Onde resolver sem pagar',j.onde);bloco(b,'O que levar',j.documentos);
  if(!j.certo)b.appendChild(el('p','cuidado','Não encontramos confirmação completa numa fonte oficial. Confirme antes de decidir.'));
  if(j.fontes&&j.fontes.length){b.appendChild(el('h3','','De onde veio'));var u=el('ul','fontes');j.fontes.forEach(function(f){if(!/^https:\/\//.test(f.url))return;var li=el('li'),k=el('a','',f.nome+(f.titulo?': '+f.titulo:''));k.href=f.url;k.rel='noopener';k.target='_blank';li.appendChild(k);u.appendChild(li)});b.appendChild(u)}
  if(window.TD&&TD.podeFalar){var v=el('button','botao claro','Ouvir a resposta');v.type='button';var txt=b.innerText;v.addEventListener('click',function(){if(TD.falando)return TD.cala();TD.fala(txt,function(on){v.textContent=on?'Parar de ouvir':'Ouvir a resposta'})});b.appendChild(v)}
  HIST.push({p:p,r:j.resposta+(j.falta?' '+j.falta:'')});
  f2.hidden=false;document.getElementById('lq2').textContent=j.falta||'Quer perguntar mais alguma coisa?';
  document.getElementById('restam').textContent=j.restam===1?'Resta 1 pergunta hoje neste aparelho.':'Restam '+j.restam+' perguntas hoje neste aparelho.'};
 var pergunta=function(cx){
  var p=cx.value.replace(/\s+/g,' ').trim(),t=sem(p);if(ocupado)return;if(p.length<3){cx.focus();return}
  var a=el('article','fala'),b=el('div','resposta');a.appendChild(el('h2','suap',p));C.appendChild(a);
  if(VIDA.test(t)){a.appendChild(fones(true));cx.value='';a.scrollIntoView();return}
  if(SAMU.test(t))a.appendChild(fones('samu'));if(PERIGO.test(t))a.appendChild(fones(false));
  a.appendChild(b);
  if(!API){mostra(b,{erro:'A caixa de perguntas ainda está sendo ligada. Volte em breve.'},p);a.scrollIntoView();return}
  ocupado=true;document.getElementById('ir').disabled=true;document.getElementById('ir2').disabled=true;
  b.appendChild(el('p','espera','Procurando nas fontes oficiais. Pode levar até meio minuto.'));a.scrollIntoView();
  setTimeout(function(){var w=b.querySelector('.espera');if(w)w.textContent='Ainda procurando. Hoje está demorando mais, não feche a página.'},25000);
  pede({acao:'perguntar',pergunta:p,aparelho:aparelho(),conversa:HIST.slice(-3)},function(j){fim();mostra(b,j,p);if(j.ok)cx.value=''},function(){fim();mostra(b,{erro:'Sem resposta. Confira a internet e tente de novo.'},p)})};
 fb.addEventListener('submit',function(e){e.preventDefault();HIST=[];C.innerHTML='';f2.hidden=true;pergunta(q1)});
 f2.addEventListener('submit',function(e){e.preventDefault();pergunta(q2)});
 document.getElementById('nova').addEventListener('click',function(){HIST=[];C.innerHTML='';f2.hidden=true;q1.value='';if(window.TD)TD.cala();q1.focus()});
 /* perguntar falando: só aparece onde o navegador permite */
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(SR)[['voz',q1],['voz2',q2]].forEach(function(z){var b=document.getElementById(z[0]),r=null,nome=b.textContent;b.hidden=false;b.addEventListener('click',function(){if(r){r.stop();return}if(window.TD)TD.cala();r=new SR();r.lang='pt-BR';r.onresult=function(e){z[1].value=(z[1].value+' '+e.results[0][0].transcript).trim().slice(0,500)};r.onend=function(){r=null;b.textContent=nome;z[1].focus()};r.onerror=function(e){if(e.error==='not-allowed')b.hidden=true};b.textContent='Ouvindo… toque para parar';try{r.start()}catch(e){r=null;b.textContent=nome}})});
 if(API)pede({acao:'aviso'},function(j){var v=document.getElementById('aviso');if(j.ok&&(j.aviso||!j.ligada)){v.textContent=j.ligada?j.aviso:'A caixa de perguntas está em manutenção. Veja os assuntos abaixo.';v.hidden=false}},function(){});
}
/* perguntas dos benefícios */
var fq=document.getElementById('perguntas');
if(fq){
 fq.hidden=false;
 fq.addEventListener('submit',function(e){e.preventDefault();
  var v=function(n){var a=fq.querySelector('[name='+n+']:checked');return a?a.value:''},c=function(n){return !!fq.querySelector('[value='+n+'].m:checked')};
  var id=v('idade'),rd=v('renda'),er=document.getElementById('erro');
  if(!id||!rd){er.hidden=false;er.scrollIntoView();return}er.hidden=true;
  var r=+rd,i=+id,S=[],T=[];/* S = pode ter; renda 1<=218 2<=1/4sm 3<=1/2 4<=1 5<=3 6 acima */
  var a=function(k){if(S.indexOf(k)<0)S.push(k)};
  if(r===1)a('bolsa');
  if((i===4||c('pcd'))&&r<=2)a('bpc');
  if(c('bpcj')){a('luz');if(c('pcd'))a('inclusao')}
  if(r<=3){a('luz');a('agua');a('gas');a('concurso');a('eventual');a('cnh')}
  if(r===4)a('luz2');
  if(c('demit')){a('seguro');a('fgts')}
  if(c('clt')){a('pis');a('fgts');if(c('filho')&&r<=4)a('salfam')}
  if(c('bebe'))a('maternidade');
  if(c('doente'))a('doenca');
  if(c('sequela'))a('acidente');
  if(c('perdeu'))a('morte');
  if(c('preso'))a('reclusao');
  if(c('medio')&&r<=3&&i<=2)a('pedemeia');
  if(c('medio')||r<=3)a('enem');
  if(c('fac')){if(r<=5){a('prouni');a('fies')}}
  if(i===2&&r<=4){a('idjovem')}
  if(i===2&&r<=4||i>=35||i===4||c('medio')||c('fac')||c('pcd'))a('meia');
  if(i===4||i===35){if(r<=5)a('idoso');a('vaga')}
  if(i===4)a('onibus65');
  if(c('pcd')){a('vaga');a('carropcd');if(r<=4)a('passe')}
  if(c('grave'))a('ir');
  if(c('remedio')){a('farmacia');a('caro')}
  if(c('semcasa')&&r<6)a('casa');
  a('farmacia');a('esquecido');
  var n=0,ds=document.querySelectorAll('#lista details');
  for(var j=0;j<ds.length;j++){var ok=S.indexOf(ds[j].id)>=0;ds[j].hidden=!ok;if(ok)n++;ds[j].open=false}
  document.getElementById('tit').textContent=n+' benefícios para você conferir';
  document.getElementById('sub').textContent='Pelas suas respostas, vale a pena ver estes. Quem decide é o órgão que paga, depois de olhar seus documentos.';
  document.getElementById('todos').hidden=false;document.getElementById('tit').scrollIntoView();document.getElementById('tit').focus()});
 document.getElementById('todos').addEventListener('click',function(){var ds=document.querySelectorAll('#lista details');for(var j=0;j<ds.length;j++)ds[j].hidden=false;this.hidden=true;document.getElementById('tit').textContent='Todos os benefícios';document.getElementById('sub').textContent=''});
}
/* estado */
var uf=document.getElementById('uf');
if(uf){var mostra=function(){var ds=document.querySelectorAll('[data-uf]');for(var j=0;j<ds.length;j++)ds[j].hidden=ds[j].getAttribute('data-uf')!==uf.value;try{if(uf.value)localStorage.setItem('td_uf',uf.value)}catch(e){}};
 try{var g=localStorage.getItem('td_uf');if(g)uf.value=g}catch(e){}uf.addEventListener('change',mostra);mostra()}
})();
