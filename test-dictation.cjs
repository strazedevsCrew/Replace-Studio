const assert = require('node:assert/strict');
const src = require('fs').readFileSync('renderer.js', 'utf8');
const format = require('node:vm').runInNewContext(src.slice(src.indexOf('function punctuateGerman'), src.indexOf('function previewVoice')) + 'punctuateGerman');
for (const [input, expected] of [
  ['hey servus, kannst du auch programmieren', 'Hey servus, kannst du auch programmieren?'],
  ['ich bin fertig Punkt wie geht es dir', 'Ich bin fertig. Wie geht es dir?'],
  ['geht das.', 'Geht das?'],
  ['du bist da Fragezeichen', 'Du bist da?'],
  ['Das ist ein Punkt', 'Das ist ein Punkt.'],
  ['Ich frage mich, ob das geht', 'Ich frage mich, ob das geht.'],
  ['Hast du Zeit? Ich nutze Node.js', 'Hast du Zeit? Ich nutze Node.js.'],
  ['https://example.org', 'https://example.org'],
  ['Kannst du das Punkt', 'Kannst du das.']
]) assert.equal(format(input), expected);
