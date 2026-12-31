const {app,BrowserWindow}=require('electron'),fs=require('fs'),assert=require('assert');
app.setPath('userData',fs.mkdtempSync(require('path').join(require('os').tmpdir(),'code-studio668-')));
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false,webPreferences:{offscreen:true}});
 for(const [file,title] of [['index.html','Code Studio'],['mini.html','Code Studio Mini-Chat']]){
  await w.loadFile(file);
  assert.strictEqual(w.getTitle(),title);
  console.log(w.getTitle());
 }
 w.destroy();app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
