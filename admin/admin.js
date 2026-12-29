(function(){
var API=window.TD_API||'',$=function(i){return document.getElementById(i)},S=null,P=$('painel');
try{S=JSON.parse(sessionStorage.getItem('td_adm')||'null')}catch(e){}
var guarda=function(){try{S?sessionStorage.setItem('td_adm',JSON.stringify(S)):sessionStorage.removeItem('td_adm')}catch(e){}};
var e=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var pede=function(d,cb){if(!API)return cb({erro:'O Apps Script ainda não foi ligado ao site.'});if(S){d.nick=d.nick||S.nick;d.token=S.token}
 fetch(API,{method:'POST',body:JSON.stringify(d)}).then(function(r){return r.json()}).then(function(j){if(j.sair)sai(j.erro);else cb(j)}).catch(function(){cb({erro:'Sem resposta. Confira a internet e tente de novo.'})})};
var sai=function(m){S=null;guarda();P.hidden=true;P.innerHTML='';$('login').hidden=false;$('el').textContent=m||''};
document.addEventListener('change',function(ev){var v=ev.target.getAttribute('data-ver');if(v)v.split(' ').forEach(function(i){$(i).type=ev.target.checked?'text':'password'})});
$('login').addEventListener('submit',function(ev){ev.preventDefault();$('el').textContent='Entrando…';pede({acao:'entrar',nick:$('u').value,senha:$('s').value},function(j){if(!j.ok){$('el').textContent=j.erro;return}$('s').value='';$('el').textContent='';S={nick:j.nick,token:j.token};guarda();abre()})});
var tab=function(c,ls){return ls.length?'<div class="tab"><table><tr>'+c.map(function(x){return'<th scope="col">'+x+'</th>'}).join('')+'</tr>'+ls.map(function(l){return'<tr>'+l.map(function(x){return'<td>'+e(x)+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>':'<p>Ainda não há perguntas.</p>'};
function abre(){pede({acao:'painel'},function(j){if(!j.ok){sai(j.erro);return}
 var a=j.ajustes,sup=j.perfil==='SUPREME';$('login').hidden=true;P.hidden=false;
 P.innerHTML='<p>Você entrou como <b>'+e(j.nick)+'</b> ('+e(j.perfil)+'). <button type="button" class="botao claro" id="sairadm">Sair</button></p>'+
 (j.chaves.ia?'':'<p class="cuidado">Falta a chave GEMINI_KEY. Sem ela, a caixa não responde.</p>')+(j.chaves.pesquisa?'':'<p class="cuidado">Falta a chave TAVILY_KEY. Sem ela, a caixa não pesquisa na internet.</p>')+
 '<h2>Uso</h2><ul class="nums"><li><b>'+j.hoje+'</b>perguntas hoje (teto '+a.teto+')</li><li><b>'+j.aparelhos+'</b>aparelhos hoje</li><li><b>'+j.total+'</b>perguntas guardadas</li><li><b>'+(j.situacoes.RESPONDIDA||0)+'</b>com fonte confirmada</li></ul>'+
 '<h2>O que o povo mais pergunta</h2>'+tab(['Assunto','Perguntas'],j.assuntos)+
 '<h2>Sem resposta ou sem certeza</h2>'+tab(['Data','Assunto','Resumo','Situação'],j.pendentes)+
 (sup?'<h2>Ajustes da caixa</h2><form id="aj"><label class="ver"><input type="checkbox" id="a1"'+(a.ligada?' checked':'')+'> Caixa de perguntas ligada</label><div class="campo"><label for="a2">Perguntas por aparelho, por dia</label><input id="a2" type="number" min="1" max="50" value="'+a.porAparelho+'"></div><div class="campo"><label for="a3">Teto do site por dia</label><input id="a3" type="number" min="1" max="450" value="'+a.teto+'"></div><div class="campo"><label for="a4">Aviso acima da caixa</label><input id="a4" maxlength="200" value="'+e(a.aviso)+'"></div><button class="botao">Salvar ajustes</button><p id="ea" role="status"></p></form>':'')+
 '<h2>Trocar minha senha</h2><form id="ts"><input type="text" autocomplete="username" value="'+e(j.nick)+'" hidden><div class="campo"><label for="t1">Senha atual</label><input id="t1" type="password" autocomplete="current-password" required></div><div class="campo"><label for="t2">Senha nova</label><input id="t2" type="password" autocomplete="new-password" minlength="8" required></div><label class="ver"><input type="checkbox" data-ver="t1 t2"> Mostrar senhas</label><button class="botao">Trocar senha</button><p id="et" role="status"></p></form>';
 $('sairadm').onclick=function(){sai()};
 if(sup)$('aj').onsubmit=function(ev){ev.preventDefault();pede({acao:'ajustar',ligada:$('a1').checked,porAparelho:$('a2').value,teto:$('a3').value,aviso:$('a4').value},function(r){$('ea').textContent=r.ok?'Ajustes salvos.':r.erro})};
 $('ts').onsubmit=function(ev){ev.preventDefault();pede({acao:'senha',senha:$('t1').value,nova:$('t2').value},function(r){if(r.ok){S.token=r.token;guarda();$('t1').value=$('t2').value=''}$('et').textContent=r.ok?'Senha trocada.':r.erro})};
})}
if(S)abre();
})();
