// Imita a planilha Google e as APIs para testar o Codigo.gs de verdade, sem gastar cota.
const fs = require('fs'), vm = require('vm'), cr = require('crypto'), path = require('path'), R0 = path.join(__dirname, '../..');
class R { constructor(s, r, c, n, m) { Object.assign(this, { s, r, c, n, m }); }
  getValues() { const o = []; for (let i = 0; i < this.n; i++) { o.push([]); for (let j = 0; j < this.m; j++) o[i].push((this.s.d[this.r - 1 + i] || [])[this.c - 1 + j] ?? ''); } return o; }
  setValues(v) { if (v.length !== this.n || v[0].length !== this.m) throw Error('tamanho'); v.forEach((l, i) => l.forEach((x, j) => { while (this.s.d.length < this.r + i) this.s.d.push([]); this.s.d[this.r - 1 + i][this.c - 1 + j] = x; })); return this; }
  setValue(v) { return this.setValues([[v]]); } }
['setNumberFormat', 'setFontSize', 'setFontWeight', 'setHorizontalAlignment', 'setVerticalAlignment', 'setBorder', 'setWrapStrategy'].forEach(k => R.prototype[k] = function () { return this; });
class S { constructor() { this.d = []; }
  getRange(r, c, n = 1, m = 1) { return new R(this, r, c, n, m); } setFrozenRows() {} setColumnWidth() {}
  getLastRow() { let n = this.d.length; while (n && !(this.d[n - 1] || []).some(x => x !== '' && x !== undefined)) n--; return n; }
  insertRowBefore(l) { this.d.splice(l - 1, 0, []); } }
const ab = {}, pr = {}, ca = {}, u = { ia: true, saida: {} }, ss = { getSheetByName: n => ab[n] || null, insertSheet: n => ab[n] = new S(), toast: t => u.toast = t };
const by = b => [...b].map(x => x > 127 ? x - 256 : x), b64 = b => Buffer.from(b.map(x => x & 255)).toString('base64');
const g = vm.createContext({ console: { log() {}, warn() {}, error: x => u.erro = x }, Logger: { log() {} }, SpreadsheetApp: { getActive: () => ss, BorderStyle: {}, WrapStrategy: {} },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => pr[k] || null, setProperty: (k, v) => pr[k] = v }) },
  CacheService: { getScriptCache: () => ({ get: k => ca[k] || null, put: (k, v) => ca[k] = v, remove: k => delete ca[k] }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) }, ScriptApp: { AuthMode: {}, requireAllScopes() {} },
  ContentService: { MimeType: {}, createTextOutput: t => ({ t, setMimeType() { return this; } }) },
  UrlFetchApp: { fetch: (url, o) => { let t = '', c = 200;
    if (url.endsWith('busca.json')) t = fs.readFileSync(R0 + '/busca.json', 'utf8');
    else if (url.includes('tavily')) { u.busca = JSON.parse(o.payload); t = JSON.stringify({ results: [{ title: 'W', url: 'https://pt.wikipedia.org/wiki/X', content: 'x' }, { title: 'F', url: 'https://falsogov.br/x', content: 'x' }, { title: 'Usucapião', url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406.htm', content: 'texto da lei' }] }); }
    else if (!u.ia) c = 429;
    else { u.pedido = JSON.parse(o.payload); const p = JSON.parse(u.pedido.contents[0].parts[0].text); u.p = p; t = JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ resposta: 'Você pode exigir que ele retire o muro. Primeiro, confira na matrícula do imóvel onde passa a divisa.', passos: ['Compare a medida do terreno com a matrícula.', 'Mande um pedido por escrito.', 'Sem acordo, procure o Juizado Especial.'], onde: 'Defensoria Pública ou Juizado Especial Cível.', documentos: 'Documento, matrícula do imóvel e fotos.', falta: 'Há quanto tempo o muro foi feito?', certeza: 'alta', perigo: false, delicado: false, assunto: 'Vizinhos', resumo: 'Muro do vizinho avançou no terreno', fontes: p.trechos.map(x => x.numero), ...u.saida }) }] } }] }); }
    return { getContentText: () => t, getResponseCode: () => c }; } },
  Utilities: { base64EncodeWebSafe: b => b64(b).replace(/\+/g, '-').replace(/\//g, '_'), getUuid: () => cr.randomUUID(), formatDate: () => '29/12/2026 13:30', DigestAlgorithm: {}, Charset: {},
    computeDigest: (a, t) => by(cr.createHash('sha256').update(t).digest()), computeHmacSha256Signature: (t, k) => by(cr.createHmac('sha256', k).update(t).digest()) } });
vm.runInContext(fs.readFileSync(R0 + '/apps-script/Codigo.gs', 'utf8'), g);
module.exports = { post: o => JSON.parse(g.doPost({ postData: { contents: JSON.stringify(o) } }).t), ab, ca, g, pr, u, R0 };
