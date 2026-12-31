const fs=require('fs');
for(const f of ['preferences.css','collaboration.js','release-notes.json']){
 if(/\uFFFD|Ã¤|Ã¶|Ã¼|ÃŸ/.test(fs.readFileSync(f,'utf8')))throw Error('Encoding '+f);
}
const css=fs.readFileSync('preferences.css','utf8'),js=fs.readFileSync('collaboration.js','utf8');
if(!css.includes('#collaboration-dialog{')||js.includes('dialog.style.cssText')||!js.includes('before(shortcut)'))throw Error('Integration');
JSON.parse(fs.readFileSync('release-notes.json','utf8'));
console.log('PASS: UTF-8, theme styles, shortcut ordering, release notes');
