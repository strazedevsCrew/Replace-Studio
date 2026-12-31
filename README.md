# Nodus

Code-Editor mit Dateibaum, Chatverlauf, Suche, Terminal und Codex-Assistent (Anmeldung mit ChatGPT-Konto, kein API-Key).

## Installieren wie ein normales Programm
**Windows:** Rechtsklick auf `Installieren-Windows.bat` → „Als Administrator ausführen“.
**Mac:** Doppelklick auf `Installieren-Mac.command` (falls blockiert: Rechtsklick → Öffnen).

Danach startest du Nodus über die Suche (Windows-Taste, „Nodus“ tippen) und kannst es an die Taskleiste anheften.
Voraussetzung: Node.js (LTS) von https://nodejs.org

## Erster Start
Rechts oben im Codex-Bereich auf „Anmelden“ klicken (Browser öffnet sich). Nach der Anmeldung verschwindet der Knopf,
stattdessen erscheint die Anzeige deiner Nutzungslimits. Dann „Ordner öffnen“.

## Tastenkürzel
Strg+P Datei öffnen · Strg+Umschalt+F Projektsuche · Strg+F In Datei suchen · Strg+J Terminal · Strg +/- Schriftgröße

## Schrift
IBM Plex Sans Hebrew wird beim Start online geladen. Offline oder für festen Einsatz die Schrift einmal installieren:
https://fonts.google.com/specimen/IBM+Plex+Sans+Hebrew

## Zum Entwickeln
`npm install` und `npm start`

## Updates bereitstellen
Installierte Versionen prüfen beim Start und anschließend alle 15 Minuten auf Updates. Über **Updates** kann man auch selbst prüfen. Neue Versionen werden sofort im Hintergrund heruntergeladen. Ist der Download fertig, kann Nodus direkt neu gestartet werden; andernfalls wird das Update beim nächsten Beenden installiert.

Der Installer ist für öffentliche Releases unter https://github.com/strazedevsCrew/Replace-Studio konfiguriert. Update-Feed und Veröffentlichung verwenden weiterhin den Repository-Namen `Replace-Studio`. Das Repository und seine Releases müssen ohne Anmeldung erreichbar sein.

Für ein neues Windows-Update diesen Befehl im Projektordner ausführen:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Publish-Update.ps1
```

Das Skript erhöht die Patch-Version, baut den Installer, prüft die Prüfsumme und veröffentlicht ein neues GitHub-Release mit Installer, `latest.yml` und Blockmap. Am Ende gibt es einen direkten Download-Link aus. Dafür muss GitHub Desktop mit einem Konto angemeldet sein, das Releases in diesem Repository veröffentlichen darf. Alternativ kann `GH_TOKEN` für den laufenden Prozess gesetzt werden.

Ein bereits gebauter, noch unveröffentlichter Stand kann mit demselben Befehl und `-UseExistingBuild` hochgeladen werden. Jeder Release-Tag bekommt einen eigenen Installer; ein vorhandenes Release wird nicht überschrieben.

Die lokale Installationsdatei lässt sich auch mit `Installieren-Windows.bat` erzeugen; das Skript veröffentlicht nichts. Für macOS wird zusätzlich ein signierter Build benötigt. Falls stattdessen ein eigener HTTPS-Server verwendet werden soll, kann beim Bauen `REPLACE_STUDIO_UPDATE_URL` gesetzt werden; diese Adresse muss dann `latest.yml` und die Installationsdateien bereitstellen. Der alte Variablenname wird weiterhin erkannt.
