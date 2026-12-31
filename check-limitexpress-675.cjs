const fs=require('fs'),vm=require('vm'),assert=require('assert')
const s=require('@electron/asar').extractFile('dist/win-unpacked/resources/app.asar','renderer.js').toString()
assert.equal(s,fs.readFileSync('renderer.js','utf8'))
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const code=part('const LIMITEXPRESS =','const allModels')+part('function chooseLimitexpressModel','function setPill')+part('  const earlier = jobChat.msgs','  let durationTimer')+part('    const paths = user.t','    let r;')+';({prompt,effort,model})'
for(const effort of ['low','medium','high']) for(const mode of ['workspace-write','read-only']) for(const user of [{t:'hi'},{t:'debug'},{t:'bild',images:['x']},{t:'a'.repeat(1000000)},{t:'@a @b'}]){
const r=vm.runInNewContext(code,{model:'limitexpress',effort,mode,user,jobChat:{msgs:[user]},jobRoot:'x',jobActive:'',prefs:{projectInstructions:{}},promptMarkdown:m=>m.t,tree:['a','b'],flat:x=>x,x:{},b:{},showActivity(){},updateDurationLabel(){}},{timeout:10000})
assert.equal(r.effort,effort)
assert(r.model.endsWith(effort==='low'?'luna':effort==='high'?'astra':user.t==='hi'?'terra':'sol'))
assert.equal(r.prompt.includes('direkt im Projekt'),mode!=='read-only')
assert(r.prompt.includes(user.t))
}
console.log('30 passed')
