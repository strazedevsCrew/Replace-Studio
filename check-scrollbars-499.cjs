const {app,BrowserWindow}=require('electron');
const fs=require('fs');
const timeout=setTimeout(()=>app.exit(1),20000);
app.whenReady().then(async()=>{
  const w=new BrowserWindow({show:false,width:640,height:500});
  let html=fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  html=html.replace(/<link\b[^>]*href="([^"]+\.css)"[^>]*>/gi,(_,file)=>'<style>'+fs.readFileSync(file,'utf8')+'</style>');
  await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));
  console.log(await w.webContents.executeJavaScript(`(()=>{
    const ids=['collaboration-dialog','collab-chat-messages','template-list'];
    const results=[];
    for(const id of ids){
      const e=document.getElementById(id);if(!e)throw Error('Missing '+id);
      const style=getComputedStyle(e),thumb=getComputedStyle(e,'::-webkit-scrollbar-thumb'),button=getComputedStyle(e,'::-webkit-scrollbar-button');
      if(style.scrollbarWidth!=='auto'||style.scrollbarColor!=='auto'||button.display!=='none'||parseFloat(thumb.borderTopLeftRadius)<8)throw Error('Scrollbar styling '+id);
      results.push({id,width:style.scrollbarWidth,radius:thumb.borderTopLeftRadius,arrows:button.display});
    }
    return results;
  })()`));
  clearTimeout(timeout);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
