const fs=require('fs'),vm=require('vm'),assert=require('assert');
const source=fs.readFileSync('renderer.js','utf8');
const ta={value:Array(80).fill('  text').join('\n'),selectionStart:0,clientHeight:200,clientWidth:600,scrollTop:0,scrollLeft:0};
const context=vm.createContext({ta,lineH:()=>21,getComputedStyle:()=>({paddingTop:'12px',paddingLeft:'12px',paddingRight:'12px'}),selectionMeasure:{style:{},getBoundingClientRect:()=>({width:10})},editorReducedMotion:{matches:true},prefs:{},editorHorizontalFrame:0,cancelAnimationFrame(){},syncEditorScroll(){}});
vm.runInContext(source.slice(source.indexOf('function easeNewlineScroll'),source.indexOf('// Smooth discrete')),context);
function caret(row){ta.selectionStart=ta.value.split('\n').slice(0,row).reduce((n,s)=>n+s.length+1,0);vm.runInContext('easeNewlineScroll(0)',context);const top=12+row*21;assert(top>=ta.scrollTop);assert(top+21<=ta.scrollTop+ta.clientHeight);}
caret(74);assert(ta.scrollTop>0);const before=ta.scrollTop;caret(75);assert(ta.scrollTop>before);caret(10);const middle=ta.scrollTop;caret(11);assert.equal(ta.scrollTop,middle);caret(0);assert.equal(ta.scrollTop,0);
assert(source.includes('if (paired) ta.setSelectionRange'));assert(source.indexOf('easeNewlineScroll(scrollLeft)',source.indexOf('ta.onkeydown'))>source.indexOf('if (paired) ta.setSelectionRange'));
console.log('PASS: caret follows consecutive newlines, reveals upward, preserves visible position, paired insertion uses final caret');
