'use strict';
const chatIcons = (() => {
  const symbols = {
    '✅':'haken','✔':'haken','✓':'haken','☑':'haken','❌':'kreuz','✖':'kreuz','⚠':'warnung',
    '❗':'meldung','ℹ':'info','💡':'idee','🚀':'rakete','⚡':'blitz','📁':'ordner','📂':'ordner',
    '🔗':'link','🌐':'welt','📥':'download','⬇':'download','💻':'code','🤖':'bot','💬':'chat',
    '⚙':'einstellungen','🛡':'schild','🔒':'schloss_zu_rot','🔓':'schloss_offen_gruen',
    '⭐':'stern','🎉':'gewinnspiel','🎵':'musik','📊':'statistik','📋':'protokoll','📝':'post',
    '🗑':'papierkorb','➕':'plus','➖':'minus','📷':'kamera','🖼':'bilder','🎤':'mikrofon',
    '⏱':'stoppuhr_gelb','🏆':'pokal','🎮':'gaming','📢':'ankuendigung','🚫':'verbot'
  };
  // Match complete emoji sequences before individual text symbols.
  const pattern = /\p{RGI_Emoji}|[✓✔☑✖⚠ℹ⬇⚙🛡🗑🖼⏱]\uFE0F?/gv;
  function image(name, alt = '') {
    const img = document.createElement('img');
    img.src = 'icons-chat/' + name + '.png';
    img.alt = alt;
    img.draggable = false;
    img.style.cssText = 'height:1.45em;width:1.45em;vertical-align:-.34em;object-fit:contain;margin-right:.17em';
    return img;
  }
  function decorate(block) {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      if (!walker.currentNode.parentElement.closest('code,pre,.live-activity')) nodes.push(walker.currentNode);
    }
    let github = false;
    for (const node of nodes) {
      const text = node.data;
      const link = node.parentElement.closest('a');
      const host = link?.hostname || '';
      const isGithub = !github && (/(^|\.)github\.com$/i.test(host) || /\bgithub\b/i.test(text));
      const parts = [];
      if (isGithub) { parts.push(image('github')); github = true; }
      let start = 0;
      for (const match of text.matchAll(pattern)) {
        const key = match[0].replace(/[\uFE0F\p{Emoji_Modifier}]/gu, '');
        const name = symbols[key] || (/^[😊🙂😃😄😁👍👌]$/u.test(key) ? 'haken' : 'chat');
        parts.push(text.slice(start, match.index), image(name));
        start = match.index + match[0].length;
      }
      if (parts.length) node.replaceWith(...parts, text.slice(start));
    }
    if (!github && !block.querySelector('img,pre') && /\b(bestanden|erfolgreich geprüft|tests? erfolgreich|checks? erfolgreich|erfolgreich getestet)\b/i.test(block.textContent)
        && !/\b(nicht|kein\w*|fehlgeschlagen)\b/i.test(block.textContent)) block.prepend(image('haken'));
  }
  function activity(event) {
    const item = event.item || {};
    const action = [item.command, item.server, item.tool].join(' ');
    if (/\b(?:github|gh|git)(?:\.exe)?\b|_github_/i.test(action)) return 'github';
    if (/\b(test|check|lint|pytest|vitest|jest)\b/i.test(action)) return 'protokoll';
    if (/\b(build|dist|compile)\b/i.test(action)) return 'rakete';
    return ({file_change:'ordner',web_search:'welt',mcp_tool_call:'einstellungen'})[item.type] || 'code';
  }
  return { image, decorate, activity };
})();
