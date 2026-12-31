const {app, BrowserWindow}=require('electron');
const fs=require('fs');
const path=require('path');
const timeout=setTimeout(()=>app.exit(2),15000);
app.whenReady().then(async()=>{
 const win=new BrowserWindow({show:false,width:900,height:700,webPreferences:{contextIsolation:true}});
 const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
 await win.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent('<style>'+html.match(/<style>([\s\S]*?)<\/style>/)[1]+'</style><button id="account-avatar"><span>JU</span></button><button id="login"></button>'));
 const source=fs.readFileSync(path.join(__dirname,'renderer.js'),'utf8');
 const section=source.slice(source.indexOf('const accountMenu ='),source.indexOf('async function checkCodex()'));
 await win.webContents.executeJavaScript(`
 const $=s=>document.querySelector(s), el=(t,c,x)=>{const n=document.createElement(t);n.className=c||'';if(x)n.textContent=x;return n}, icon=()=>el('span');
 let loggedIn=true, accountProfile={name:'Julian',plan:'Plus'},usage={ok:false};
 const closeSettings=()=>{},setUsageOpen=()=>{},drawUsage=()=>{},refreshUsage=async()=>{},say=()=>{},errMsg=String,api={};
 ${section}
 $('#account-avatar').click();
 if(accountMenu.hidden||accountMenu.querySelectorAll('button').length!==4)throw Error('open/actions');
 accountMenu.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));
 if(document.activeElement.textContent!=='Einstellungen')throw Error('keyboard');
 accountMenu.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
 if(!accountMenu.hidden||document.activeElement!==$('#account-avatar'))throw Error('escape');
 $('#account-avatar').click();
 const r=accountMenu.getBoundingClientRect();if(r.left<0||r.bottom>innerHeight||getComputedStyle(accountMenu).borderTopWidth!=='0px')throw Error('layout');
 `);
 await win.webContents.capturePage().then(img=>fs.writeFileSync(path.join(__dirname,'account-menu-470.png'),img.toPNG()));
 console.log('PASS: menu actions, keyboard navigation, Escape, bounds and borderless surface');clearTimeout(timeout);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
