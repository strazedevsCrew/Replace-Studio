const fs=require('fs');
let h=fs.readFileSync('index.html','utf8');
h=h.replace('<span id="upversion" hidden></span></div>','</div>').replace('<div id="up-progress" hidden>','<div id="upmeta"><span>Nexcode für Windows</span><span id="upversion" hidden></span></div><div id="up-progress" hidden>');
fs.writeFileSync('index.html',h,'utf8');
const notes={version:'2.0.448',date:'2026-10-30',title:'Updates in einem neuen Design',intro:'Der Update-Dialog wurde von Grund auf neu gestaltet.',sections:[{title:'Alles auf einen Blick',text:'Ein großes Statussymbol, zentrierte Texte und eine eigene Versionszeile machen den aktuellen Stand sofort sichtbar.'},{title:'Klare Aktionen',text:'Große, gleichmäßig angeordnete Schaltflächen und eine neue Fortschrittsanzeige begleiten Suche, Download und Neustart. Auf kleinen Fenstern passen sich die Aktionen automatisch an.'}]};
fs.writeFileSync('release-notes.json',JSON.stringify(notes,null,2)+'\n','utf8');
