const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { createProject, files } = require('./roblox-project');
(async () => {
  const parent = await fs.mkdtemp(path.join(__dirname, '.roblox-check-'));
  try {
    const roots = await Promise.all([createProject(parent), createProject(parent)]);
    assert.notEqual(roots[0], roots[1]);
    for (const root of roots) {
      for (const [name, content] of Object.entries(files)) {
        assert.equal(await fs.readFile(path.join(root, name), 'utf8'), content);
        assert(!content.includes('\uFFFD'), name);
      }
      const project = JSON.parse(await fs.readFile(path.join(root, 'default.project.json'), 'utf8'));
      async function checkPaths(node) {
        if (node.$path) assert((await fs.stat(path.join(root, node.$path))).isDirectory());
        for (const value of Object.values(node)) if (value && typeof value === 'object') await checkPaths(value);
      }
      await checkPaths(project.tree);
      assert.equal(project.tree.Workspace.Spawn.$className, 'SpawnLocation');
    }
    await fs.writeFile(path.join(roots[0], 'README.md'), 'Benutzerdatei');
    await createProject(parent);
    assert.equal(await fs.readFile(path.join(roots[0], 'README.md'), 'utf8'), 'Benutzerdatei');
    console.log('Roblox: parallel creation, mappings, UTF-8 and existing-file preservation passed.');
  } finally { await fs.rm(parent, { recursive: true, force: true }); }
})().catch(error => { console.error(error); process.exitCode = 1; });
