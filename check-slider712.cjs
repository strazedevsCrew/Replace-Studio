const {app,BrowserWindow}=require('electron'),fs=require('fs'),path=require('path');
app.setPath('userData',fs.mkdtempSync(path.join(app.getPath('temp'),'nodus712-')));
app.whenReady().then(async()=>{
 const win=new BrowserWindow({show:false,webPreferences:{offscreen:true,backgroundThrottling:false,preload:path.resolve('preload.js')}});
 win.webContents.on('paint',()=>{}); await win.loadFile('index.html');
 console.log(await win.webContents.executeJavaScript(`(async()=>{
 await new Promise(resolve=>setTimeout(resolve,500)); document.querySelector('#pe').click();
 const s=document.querySelector('.effort-slider'),r=s.parentNode;
 const style=()=>getComputedStyle(r),color=getComputedStyle(r,'::before').backgroundColor;
 const duration=style().transitionDuration;
 s.value=Number(s.max)*.67;s.dispatchEvent(new Event('input'));
 const drag=style().transitionDuration;
 await new Promise(resolve=>setTimeout(resolve,350));
 const pos=Number(style().getPropertyValue('--effort-fill'));
 s.dispatchEvent(new Event('change'));
 if(color!=='rgb(214, 216, 219)'||Math.abs(pos-.67)>.001||!Number.isInteger(s.valueAsNumber)||r.classList.contains('dragging')||!(parseFloat(drag)<parseFloat(duration)||drag==='0s'))throw Error(JSON.stringify({color,duration,drag,pos,snap:s.value,cls:r.className}));
 return {color,duration,drag,pos,snap:s.value}
 })()`));
 app.quit();
});
