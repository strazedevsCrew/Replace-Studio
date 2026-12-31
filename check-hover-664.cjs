const {app,BrowserWindow}=require('electron'),assert=require('node:assert'),fs=require('fs'),path=require('path');
app.setPath('userData',fs.mkdtempSync(path.join(require('os').tmpdir(),'nodus664-')));
app.whenReady().then(async()=>{
 const win=new BrowserWindow({show:false,width:1440,height:900,webPreferences:{backgroundThrottling:false}});
 await win.loadFile('index.html');
 const wc=win.webContents,d=wc.debugger;d.attach('1.3');
 const cmd=(m,p)=>d.sendCommand(m,p),js=s=>wc.executeJavaScript(s);
 await cmd('DOM.enable');await cmd('CSS.enable');
 const {root}=await cmd('DOM.getDocument');
 const selectors=['#account-avatar','#composer-add','#pmo','#pe','#voice-input','#send','.title-logo','.title-menu','#upopen','#window-close','#nf','#chat-account','#codex-limit','#tf'];
 await js("document.querySelector('#send').disabled=false");
 const measure=()=>js('['+selectors.map(s=>'document.querySelector("'+s+(s==='#window-close'?' svg':'')+'")').join(',')+'].map(e=>[getComputedStyle(e).scale,e.offsetLeft,e.offsetWidth,getComputedStyle(e).transitionProperty])');
 const start=await measure();
 async function hover(on){
 for(const selector of selectors){
 const {nodeId}=await cmd('DOM.querySelector',{nodeId:root.nodeId,selector});
 await cmd('CSS.forcePseudoState',{nodeId,forcedPseudoClasses:on?['hover']:[]});
 }
 await measure();await js("document.getAnimations().filter(a=>a.transitionProperty===\u0027scale\u0027).forEach(a=>a.finish())");return measure();
 }
 const end=await hover(true);
 console.log(end.map(e=>e[0]));
 end.forEach(([z,x,w,p],i)=>{assert(+z>1 && p.includes('scale'),selectors[i]);assert.deepEqual([x,w],start[i].slice(1,3))});
 assert.deepEqual(await hover(false),start);
 await js("document.body.classList.add('pref-reduceMotion')");
 assert((await hover(true)).every(([z])=>z==='none'||+z===1));
 console.log('PASS');app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
