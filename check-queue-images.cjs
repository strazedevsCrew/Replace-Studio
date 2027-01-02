const {app,BrowserWindow}=require('electron');
const fs=require('fs'), path=require('path');
app.setPath('userData',fs.mkdtempSync(path.join(app.getPath('temp'),'queue724-')));
app.whenReady().then(async()=>{
  const w=new BrowserWindow({show:false});
  const js=fs.readFileSync(path.join(__dirname,'renderer.js'),'utf8');
  const css=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
  await w.loadURL('data:text/html,<div id="ai"><div id="queue-panel"></div></div>');
  await w.webContents.insertCSS(css);
  const result=await w.webContents.executeJavaScript(`(async()=>{
    const el=(t,c='',s='')=>Object.assign(document.createElement(t),{className:c,textContent:s});
    const icon=()=>el('i','ic'), $=s=>document.querySelector(s), chat={}, queuePaused=false, drawUpdate=()=>{};
    const src=document.createElement('canvas').toDataURL();
    const api={imageRead:async id=>{if(!id)throw Error();return src}};
    const promptQueue=[[],[1],[1,2,3,4],[0]].map(images=>({chat,user:{images,t:'Test'}}));
    ${js.slice(js.indexOf('function queuePreview('),js.indexOf('function teamPrompt('))}
    drawQueue();
    await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode()));
    await new Promise(resolve=>setTimeout(resolve,80));
    return [...document.querySelectorAll('.queue-summary')].map(r=>[r.querySelectorAll('.ic').length,...[...r.querySelectorAll('img')].map(i=>i.width+'x'+i.height),r.textContent]);
  })()`);
  console.log(result);
  require('assert').deepStrictEqual(result,[[1,'Test'],[0,'18x18','Test'],[0,'18x18','18x18','18x18','+1Test'],[1,'Test']]);
  app.quit();
});