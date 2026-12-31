const {app,BrowserWindow}=require('electron'),fs=require('fs');
const timeout=setTimeout(()=>app.exit(1),20000);
app.whenReady().then(async()=>{
 const win=new BrowserWindow({show:false,width:1250,height:800,webPreferences:{sandbox:true}});
 await win.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(fs.readFileSync('index.html','utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')));
 const source=fs.readFileSync('renderer.js','utf8');
 const helpers=source.slice(source.indexOf('function largeEditorSource('),source.indexOf('let cursorWordPaint ='));
 const result=await win.webContents.executeJavaScript(`(()=>{
 const $=s=>document.querySelector(s),ta=$('#ta'),codeLines=$('#code-lines'),errorLines=$('#error-lines');
 const active='big.js',editorPaintCache=new Map(),fileDiagnosticCache=new Map(),errorFix={};
 let cursorVisualRow=0,cursorWordPaint=null;
 function lineH(){return parseFloat(getComputedStyle(ta).lineHeight)||22;}
 function el(tag,cls,text){const e=document.createElement(tag);e.className=cls;if(text!==undefined)e.textContent=text;return e;}
 function syncEditorScroll(){};
 ${helpers}
 $('#empty').hidden=true;
 ta.value='const example = 123;\\n'.repeat(100000);
 paintEditor();
 const start=performance.now();
 for(let i=0;i<30;i++){ta.setRangeText('',ta.value.length-1,ta.value.length,'end');ta.scrollTop=i*40000;paintEditor();}
 if($('#ln').children.length>60)throw Error('Unbounded gutter');
 if(getComputedStyle(ta).webkitTextFillColor==='rgba(0, 0, 0, 0)')throw Error('Invisible text');
 return JSON.stringify({durationMs:performance.now()-start,rows:$('#ln').children.length,textColor:getComputedStyle(ta).webkitTextFillColor});
 })()`);
 console.log(result);clearTimeout(timeout);app.quit();
}).catch(e=>{console.error(e);app.exit(1)});
