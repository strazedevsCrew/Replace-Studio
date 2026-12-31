const fs = require('fs'), vm = require('vm'), assert = require('assert/strict'), path = require('path');
(async () => {
 const source = fs.readFileSync('main.js','utf8'); const handlers = {};
 const dir = path.resolve('.template-test-profile-' + Date.now());
 const context = { Promise, JSON, Error, fs: require('fs/promises'), path, app: {getPath:()=>dir}, ipcMain:{handle:(name,fn)=>handlers[name]=fn} };
 vm.runInNewContext(source.slice(source.indexOf('let templateWrites ='),source.indexOf("const prettier =")),context);
 assert.equal(await handlers['templates:load'](),null);
 const items=[{id:'one',name:'Änderung prüfen',text:'Eigene Vorlage mit ü und ß'}];
 await handlers['templates:save'](null,items);
 assert.deepEqual(await handlers['templates:load'](),items);
 const fresh={}; context.ipcMain={handle:(n,f)=>fresh[n]=f};
 vm.runInNewContext(source.slice(source.indexOf('let templateWrites ='),source.indexOf("const prettier =")),{...context});
 assert.deepEqual(await fresh['templates:load'](),items);
 assert.throws(()=>fresh['templates:save'](null,[{text:'bad'}]));
 await fresh['templates:save'](null,[]); assert.deepEqual(await fresh['templates:load'](),[]);
 await require('fs/promises').rm(dir,{recursive:true}); console.log('Profile persistence, restart, validation, deletion: OK');
})().catch(e=>{console.error(e);process.exitCode=1});
