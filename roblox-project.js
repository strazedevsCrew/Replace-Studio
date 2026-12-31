const path = require('path');
const fs = require('fs/promises');

const project = {
  name: 'Mein Roblox-Spiel',
  tree: {
    $className: 'DataModel',
    ReplicatedStorage: { Shared: { $path: 'src/shared' } },
    ServerScriptService: { Server: { $path: 'src/server' } },
    StarterPlayer: { StarterPlayerScripts: { Client: { $path: 'src/client' } } },
    Workspace: {
      $properties: { FilteringEnabled: true },
      Baseplate: { $className: 'Part', $properties: { Anchored: true, Size: [128, 1, 128], Position: [0, -1, 0] } },
      Spawn: { $className: 'SpawnLocation', $properties: { Anchored: true, Size: [6, 1, 6], Position: [0, 1, 0], Neutral: true } }
    }
  }
};
const files = {
  'default.project.json': JSON.stringify(project, null, 2) + '\n',
  'src/server/init.server.luau': '-- Spiellogik auf dem Server\nlocal Players = game:GetService("Players")\nlocal Config = require(game:GetService("ReplicatedStorage").Shared.Config)\n\nPlayers.PlayerAdded:Connect(function(player)\n\tlocal stats = Instance.new("Folder")\n\tstats.Name = "leaderstats"\n\tstats.Parent = player\n\tlocal coins = Instance.new("IntValue")\n\tcoins.Name = "Coins"\n\tcoins.Value = Config.StartCoins\n\tcoins.Parent = stats\nend)\n',
  'src/client/init.client.luau': '-- Benutzeroberfläche auf dem Client\nlocal Players = game:GetService("Players")\nlocal gui = Instance.new("ScreenGui")\ngui.Name = "Welcome"\ngui.ResetOnSpawn = false\ngui.Parent = Players.LocalPlayer:WaitForChild("PlayerGui")\nlocal label = Instance.new("TextLabel")\nlabel.Size = UDim2.new(0.6, 0, 0, 50)\nlabel.Position = UDim2.new(0.2, 0, 0, 20)\nlabel.Text = "Willkommen in deinem Roblox-Spiel!"\nlabel.TextScaled = true\nlabel.Parent = gui\n',
  'src/shared/Config.luau': 'return {\n\tStartCoins = 0,\n}\n',
  '.gitignore': 'build.rbxlx\nbuild.rbxl\n',
  'AGENTS.md': '# Roblox-Spiel\nEntwickle dieses Spiel in Luau mit Rojo 7. Servercode: src/server; Clientcode: src/client; gemeinsame Module: src/shared. Erhalte die Zuordnung in default.project.json. Spielregeln und Belohnungen auf dem Server prüfen; Clientdaten niemals ungeprüft übernehmen. Keine Zugangsdaten einfügen. Tests in Roblox Studio ehrlich als manuell ausstehend kennzeichnen, wenn Studio nicht verfügbar ist. Projekt bauen: rojo build -o build.rbxlx.\n',
  'README.md': '# Dein Roblox-Spiel\n\nHier in Code Studio kannst du alle Luau-Dateien bearbeiten und Codex im Chat dein Spiel beschreiben. Zum Beispiel: „Baue ein Obby mit Checkpoints und Münzen.“\n\n## Einmal einrichten\n\n1. Roblox Studio installieren und anmelden.\n2. Rojo 7 CLI installieren und zum PATH hinzufügen: https://rojo.space/docs/v7/getting-started/installation/\n3. Code Studio nach der Installation neu starten. Im integrierten Terminal `rojo --version` prüfen und mit `rojo plugin install` das Studio-Plugin installieren.\n\n## In Studio spielen\n\n1. Im Terminal von Code Studio `rojo build -o build.rbxlx` ausführen.\n2. Die erstellte build.rbxlx in Roblox Studio öffnen.\n3. Für laufende Änderungen im Terminal `rojo serve` starten.\n4. In Studio das Rojo-Plugin öffnen und mit localhost:34872 verbinden. Die angezeigten Änderungen prüfen und synchronisieren.\n5. In Studio auf Play klicken. Dateien in Code Studio speichern, damit Rojo sie übertragen kann.\n\nServercode liegt in src/server, Oberfläche und Eingaben in src/client, gemeinsame Module in src/shared. Die Startszene enthält Boden und Spawnpunkt.\n\n3D-Bearbeitung, Spieltests und Veröffentlichung erfolgen in Roblox Studio. Rojo überträgt die im Projekt zugeordneten Dateien; Studio-Änderungen werden nicht automatisch zurück in den Code geschrieben.\n'
};

async function createProject(parent) {
  // A new directory is reserved atomically; existing projects are never overwritten.
  let root;
  for (let i = 0; i < 1000; i++) {
    root = path.join(parent, i ? `Roblox-Spiel-${i + 1}` : 'Roblox-Spiel');
    try { await fs.mkdir(root); break; }
    catch (error) { if (error.code !== 'EEXIST' || i === 999) throw error; }
  }
  for (const [name, content] of Object.entries(files)) {
    const target = path.join(root, name);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, content, { encoding: 'utf8', flag: 'wx' });
  }
  return root;
}
module.exports = { createProject, files };
