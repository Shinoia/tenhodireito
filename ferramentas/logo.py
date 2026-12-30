"""Faz a logo QD, os ícones e a imagem de compartilhamento. Precisa de fonttools e playwright."""
import os,base64
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(R)
f=TTFont('/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf');gs=f.getGlyphSet();cm=f.getBestCmap()
def letras(t,x0,x1,meio,alt):
    k=alt/f['OS/2'].sCapHeight;x=0;p=[]
    for c in t:
        g=gs[cm[ord(c)]];b=BoundsPen(gs);g.draw(b);p.append((g,x-b.bounds[0]));x+=b.bounds[2]-b.bounds[0]+45
    w=(x-45)*k;ox=x0+(x1-x0-w)/2;s=SVGPathPen(gs,ntos=lambda v:f'{v:.1f}')
    for g,dx in p:g.draw(TransformPen(s,(k,0,0,-k,ox+dx*k,meio+alt/2)))
    print('largura',round(w),'de',round(ox),'a',round(ox+w));return s.getCommands()
AZ,AM='#1b2347','#ffd23f'
L=letras('QD',62,206,116,70)
M=f'<g fill="none" stroke="{AM}" stroke-width="20"><path d="M36.7 89.3A78 78 0 0 1 149 48.5"/><path d="M160.1 175.8A78 78 0 0 1 36.7 142.7"/></g><path d="M20 107h24v18H20z" fill="{AM}"/><path d="{L}" fill="{AM}"/>'
open('logo.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 232 232" role="img" aria-label="Qual Direito?"><circle cx="116" cy="116" r="116" fill="{AZ}"/>{M}</svg>')
Q=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 232 232"><rect width="232" height="232" fill="{AZ}"/><g transform="translate(116 116) scale(.9) translate(-116 -116)">{M}</g></svg>'
open('icones/icone.svg','w').write(open('logo.svg').read())
b=lambda n:base64.b64encode(open(f'fontes/{n}.woff2','rb').read()).decode()
H='<style>@font-face{font-family:B;src:url(data:font/woff2;base64,'+b('bricolage-grotesque-latin-700-normal')+')}@font-face{font-family:A;src:url(data:font/woff2;base64,'+b('atkinson-hyperlegible-latin-400-normal')+')}*{margin:0}body{width:1200px;height:630px;background:'+AM+';color:'+AZ+';font:46px/1.35 A;position:relative}svg{position:absolute;left:70px;top:135px;width:360px}div{position:absolute;left:490px;top:118px;width:660px}h1{font:104px/1 B;letter-spacing:-3px;margin-bottom:26px}p+p{margin-top:22px;font:40px B}</style>'+open('logo.svg').read()+'<div><h1>Qual Direito?</h1><p>Pergunte do seu jeito e receba a resposta na hora, em palavras simples.</p><p>Grátis e sem cadastro</p></div>'
with sync_playwright() as p:
    c=p.chromium.launch(args=['--no-sandbox'])
    for n in(180,192,512):
        g=c.new_page(viewport=dict(width=n,height=n));g.set_content(f'<style>*{{margin:0}}svg{{display:block;width:{n}px}}</style>'+Q);g.screenshot(path=f'icones/icone-{n}.png')
    g=c.new_page(viewport=dict(width=1200,height=630));g.set_content(H);g.wait_for_timeout(300);g.screenshot(path='og-qual-direito.png');c.close()
