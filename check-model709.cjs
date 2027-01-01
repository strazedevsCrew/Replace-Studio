const {app,BrowserWindow}=require('electron')
app.setPath('userData',require('fs').mkdtempSync(require('path').join(app.getPath('temp'),'model709-')))
app.whenReady().then(async()=>{
 const w=new BrowserWindow({show:false}),c=w.webContents
 await w.loadFile('index.html')
 await c.insertCSS('*{transition:none!important}')
 const d=c.debugger;d.attach()
 await d.sendCommand('DOM.enable');await d.sendCommand('CSS.enable')
 const {root}=await d.sendCommand('DOM.getDocument')
 for(const selector of ['#pmo','#pe']){
 const {nodeId}=await d.sendCommand('DOM.querySelector',{nodeId:root.nodeId,selector})
 for(const forcedPseudoClasses of [['hover'],[]]){
 await d.sendCommand('CSS.forcePseudoState',{nodeId,forcedPseudoClasses})
 const value=await c.executeJavaScript("(()=>{const s=getComputedStyle(document.querySelector('"+selector+"'));return [s.backgroundColor,s.filter,s.height,s.borderRadius]})()")
 console.log(selector,value)
 if(forcedPseudoClasses.length)require('assert').deepStrictEqual(value,['rgb(48, 48, 48)','brightness(1.16)','28px','16px'])
 }
 }
 app.quit()
}).catch(e=>{console.error(e);app.exit(1)})
