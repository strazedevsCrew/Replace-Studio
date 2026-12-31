const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
const start = html.indexOf('/* Dark update surface with warm/cool edge lighting. */');
const end = html.indexOf('.cr #plan-chip{', start);
if (start < 0 || end < 0) throw Error('Update styles missing');
html = html.slice(0,start) + `/* Update dialog: matte surface and centered status. */
#upmodal{background:rgba(8,9,11,.76);backdrop-filter:blur(10px)}
#upmodal #upcard{isolation:isolate;width:min(424px,100%);padding:40px 32px 24px;border:0;border-radius:22px;background:#202124;color:#f5f5f6;box-shadow:0 28px 90px #0008;text-align:center}
#upmodal #upcard::before{content:none}
#uphead{justify-content:center;margin:0 0 24px}
#upmodal #upicon{width:64px;height:64px;border-radius:50%;background:#30333a;color:#c1c9da;box-shadow:none}
#upmodal #upicon svg{width:28px;height:28px;stroke-width:1.7}
#upmodal[data-status="current"] #upicon,#upmodal[data-status="ready"] #upicon{background:#293c34;color:#91dfb1;box-shadow:none}
#upmodal[data-status="error"] #upicon{background:#432e32;color:#f0a7ae;box-shadow:none}
#upmodal #uptitle{font-size:25px;font-weight:600;line-height:1.25;letter-spacing:-.65px;margin:0 0 12px}
#upmodal #uptext{font-size:14px;line-height:1.6;color:#a7a9b1;max-width:320px;margin:0 auto;text-wrap:pretty}
#upmodal #upmeta{justify-content:center;flex-wrap:wrap;gap:6px 12px;margin-top:24px;padding:12px 16px;border:0;border-radius:10px;background:#292a2e;color:#999ca6;font-size:11px;line-height:18px;text-align:center}
#upmodal #upversion{background:none;color:#d8dae1;font-size:11px;font-weight:500;padding:0}
#upmodal #upactions{display:flex;flex-direction:column-reverse;gap:8px;margin-top:24px;padding:0}
#upmodal #upactions button{display:flex;align-items:center;justify-content:center;flex:auto;width:100%;min-height:44px;padding:11px 16px;border:0;border-radius:10px;font-size:13px;font-weight:600;line-height:20px;box-shadow:none;transition:background-color .22s ease,color .22s ease}
#upmodal #upactions button::before{content:none}
#upmodal #upactions #upbtn{background:#d9dce4;color:#202126;box-shadow:none}
#upmodal #upactions #upbtn:hover:not(:disabled){background:#f3f4f8;color:#16171b;filter:none;opacity:1;box-shadow:none}
#upmodal #upactions #upclose{background:#2c2d32;color:#c9cbd3;box-shadow:none}
#upmodal #upactions #upclose:hover:not(:disabled){background:#3c3e45;color:#fff;filter:none;opacity:1;box-shadow:none}
#upmodal #updismiss{top:12px;right:12px;width:28px;height:28px;border-radius:8px;color:#8d909b;transition:background-color .22s ease,color .22s ease}
#upmodal #updismiss:hover{background:#36383f;color:#fff}
#upmodal .install-track{height:4px;background:#35373e}
#upmodal .install-track i{background:#a5b7df}
@media(max-width:380px){#upmodal #upcard{padding:36px 22px 22px;border-radius:18px}#upmodal #uptitle{font-size:23px}}
@media(prefers-reduced-motion:reduce){#upmodal #upactions button,#upmodal #updismiss{transition:none}}
` + html.slice(end);
fs.writeFileSync('index.html',html,'utf8');
fs.writeFileSync('release-notes.json',JSON.stringify({version:'2.0.454',date:'2026-10-30',title:'Die Update-Card neu gestaltet',intro:'Ein komplett neuer Aufbau mit zentriertem Status und klaren Aktionen.',sections:[{title:'Neue Card',text:'Eine matte, randlose Oberfläche, ein runder Statusindikator und ein kompaktes Versionsfeld ersetzen die bisherigen Lichtkonturen und die Punktstruktur.'},{title:'Neue Buttons',text:'Der helle Hauptbutton steht über dem dunklen Schließen-Button. Beide werden beim Hover sanft heller. Außenklick und Escape schließen die Card weiterhin.'}]},null,2)+'\n','utf8');
