## 2027-01-02 / 2.0.728

- Installierte npm-CLI im PATH: `codex-cli 0.180.0`; aktueller npm-dist-tag `latest`: `0.180.0`. Kein Upgrade erforderlich. Erste Netzwerkprüfung in der Sandbox scheiterte mit EACCES; erneute Prüfung mit freigegebenem Netzwerkzugriff erfolgreich.
- Offizielle Quellen erneut gelesen, Weiterleitungen verfolgt: https://developers.openai.com/codex/changelog → https://learn.chatgpt.com/docs/changelog, https://developers.openai.com/codex/cli → https://learn.chatgpt.com/docs/codex/cli, https://developers.openai.com/codex/config-reference → https://learn.chatgpt.com/docs/config-file/config-reference sowie https://learn.chatgpt.com/docs/models.
- `check-model-freshness.cjs` am 2027-01-02 erfolgreich: alle sieben offiziellen Modell-IDs sind im Renderer enthalten. Gespeicherte und eigene Modelle bleiben erhalten.
- main.js, preload.js und renderer.js geprüft. `codex exec --help` bestätigt JSON, Sandbox, Modelle, --effort und das weiterhin unterstützte, veraltete -c. Die neue GitHub-Anmeldung verwendet getrennte IPC-Aufrufe. Keine Änderung an Codex-Berechtigungen oder globaler Konfiguration erforderlich. Optionale neue Flags, MCP-Fortschritt und App-Server-Erweiterungen werden für diese Änderung nicht benötigt. Keine Live-Modellanfrage und kein CLI-Update auf anderen Geräten.
- Node-Syntaxprüfungen und vier GitHub-Verbindungstests erfolgreich. Isolierter Electron-Test: Gerätecode, Abbrechen, verbundener Zustand, fehlender Außenrahmen und Fokuswiederherstellung erfolgreich. Erster GUI-Versuch innerhalb der Sandbox scheiterte beim Rendererstart; erneuter Lauf mit Freigabe erfolgreich. Browserfreigabe des echten GitHub-Kontos noch ausstehend; Live-Anmeldung daher noch nicht bestätigt.

- BuildOnly für 2.0.728 erfolgreich: Installer, Blockmap und latest.yml erstellt; Installer-Prüfsumme vom Release-Skript bestätigt. Warteschlangen- und Modellparser-Regressionstests sowie UTF-8-Prüfung bestanden. Git installiert und origin/main ohne Änderungen an der lokalen Arbeitskopie wiederhergestellt. Veröffentlichung wartet auf eine gültige GitHub-CLI-Anmeldung; noch kein öffentlicher Download für diese Version.

## 2027-01-01 / 2.0.725

- Codex CLI 0.180.0 aus der npm-Installation im PATH; npm latest ebenfalls 0.180.0. Kein Upgrade erforderlich. Changelog https://developers.openai.com/codex/changelog, CLI https://developers.openai.com/codex/cli, Konfiguration https://developers.openai.com/codex/config-reference und Modelle https://learn.chatgpt.com/docs/models aktuell mit offiziellen Weiterleitungen gelesen.
- main.js, preload.js und renderer.js geprüft. exec --help bestätigt --json, --sandbox, --effort und das weiterhin akzeptierte, veraltete -c. Die bestehende model_reasoning_effort-Übergabe bleibt für ältere Clients erhalten. Optionale neue Flags, MCP-Fortschritt und App-Server-Änderungen erfordern für die reine Reglerdarstellung keine Anpassung. Gespeicherte Einstellungen und eigene Modelle bleiben erhalten.
- Die erste Netzwerkprüfung in der Sandbox scheiterte; mit freigegebenem Netzwerkzugriff bestätigt check-model-freshness.cjs alle sieben offiziellen Modell-IDs. Node-Syntaxprüfung bestanden. Der isolierte Electron-Test scheiterte zunächst an der Sandbox, bestand außerhalb davon jedoch Geometrie, volle Stufenfarbe, Ziehen, Mausrad und Tastatur. Keine Live-Modellanfrage.
- BuildOnly für 2.0.725 erfolgreich; Installer, Blockmap und latest.yml erstellt, Installer-Prüfsumme durch Publish-Update.ps1 bestätigt.
- Veröffentlichung blockiert: Der bereitgestellte ZIP-Projektordner besitzt keine .git-Metadaten; Git ist nicht im PATH oder den geprüften Standardinstallationen vorhanden. Ohne passenden Commit und Push wird kein Release veröffentlicht.
## 2027-01-01 / 2.0.724

- Lokal und npm latest 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modelle](https://learn.chatgpt.com/docs/models) geprüft. check-model-freshness.cjs bestätigt alle sieben IDs.
- renderer.js verwendet imageRead über preload.js und main.js. codex exec --help bestätigt --image, --sandbox und --json. Die reine Vorschau benötigt keine Änderungen an Berechtigungen, JSON-Ereignissen oder der Konfiguration. Die neue Option --effort und Fortschrittsmeldungen des App-Servers sind für die Anzeige lokaler Bilder nicht erforderlich.
- node --check renderer.js, test-queue-limit.cjs und der isolierte Electron-Test check-queue-images.cjs bestanden. Kein Live-Prompt.

## 2027-01-01 / 2.0.723

- Codex CLI und npm latest 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modelle](https://learn.chatgpt.com/docs/models) abgerufen. check-model-freshness.cjs bestätigt alle sieben IDs.
- renderer.js übergibt die Claude-Auswahl über das vorhandene Feld providerModel in preload.js und main.js. Codex-Argumente und Berechtigungen bleiben unverändert.
- Node-Syntax und Electron-Anbietertest bestanden. Lokale Claude-Statusabfrage meldet ein abgemeldetes Konto. Keine Live-Modellanfrage.

## 2027-01-01 / 2.0.722

- Installierte Codex CLI und npm `latest` stehen auf 0.180.0. [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfiguration](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. Der Modellabgleich meldet alle sieben offiziellen IDs im Renderer.
- Die Anbieteranmeldung verwendet eigene IPC-Aufrufe. Die Prüfung von main.js, preload.js und renderer.js ergab keinen Anpassungsbedarf für die Codex-CLI-Flags, Berechtigungen oder den App-Server.
- Node-Syntaxprüfung und lokale Statusabfragen der installierten Claude- und Copilot-CLIs bestanden. Beide meldeten in der Testumgebung eine fehlende CLI-Anmeldung. Keine Live-Modellanfrage.

## 2027-01-01 / 2.0.719

- Installierte Codex CLI und npm `latest` stehen auf 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. Der Modellabgleich bestätigt alle sieben offiziellen IDs im Renderer.
- Die Limitanzeige verwendet weiterhin `account/rateLimits/read` in main.js und `codex:usage` in preload.js. Die Symbole werden im Renderer aus den vorhandenen Daten bestimmt. Die neuen optionalen CLI-Flags und MCP-Fortschrittsmeldungen erfordern dafür keine Integrationsänderung.
- Renderer-Syntax und Test zur Tokenaggregation bestanden. Keine Live-Modellanfrage.

## 2027-01-01 / 2.0.716

- Codex CLI und npm latest stehen auf 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. Der Modellabgleich bestätigt alle sieben IDs im Renderer.
- main.js, preload.js und renderer.js geprüft. Die CLI-Hilfe bestätigt --effort und --json. Die bestehende Übergabe über model_reasoning_effort bleibt für ältere Clients erhalten. Die lokale Konfigurationsprüfung akzeptierte high. Die direkte Auswahl im Renderer benötigt keine Änderung an Sandbox, JSON-Ereignissen oder App-Server.
- Syntax, Modelltest und Regler-Test bestanden. Electron bestätigte bei gedrückter Maustaste die gespeicherte Stufe high und die Anzeige „Hoch“ im Chat sowie die Bedienung mit Mausrad und Tastatur. Keine Live-Modellanfrage.

## 2027-01-01 / 2.0.715

- Die global per npm installierte Codex CLI und npm `latest` stehen auf 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. `node check-model-freshness.cjs` bestätigt alle sieben offiziellen Modell-IDs in `renderer.js`. Der Regressionstest für den Modellabgleich bestand.
- Die CLI-Hilfe bestätigt `exec --json`, die drei Sandbox-Modi und stdio für den App-Server. `-c` gilt als veraltet, bleibt für ältere CLI-Versionen aber vorerst erhalten. Die lokale Konfigurationsprüfung mit `features list` akzeptierte alle fünf Denkstufen und `service_tier=fast`. Die neuen Optionen `--effort` und `--service-tier` erfordern für die Reglerbedienung keine Umstellung. Die MCP-Fortschrittsmeldungen betreffen die Kontoabfragen nicht.
- `main.js`, `preload.js` und `renderer.js` geprüft. Der Regler behält die modellabhängigen Stufen und die bisherigen IPC-Daten bei. Keine Änderung an Berechtigungen oder globaler Konfiguration und keine Live-Modellanfrage.
- Die Syntaxprüfung und acht Node-Tests bestanden. Im isolierten Electron-Fenster wurden Ziehen, Mausrad, Tastatur, der Modellwechsel von fünf auf drei Stufen und reduzierte Bewegung geprüft. Der Griff misst 20 Pixel und hält in der 24 Pixel hohen Schiene an beiden Enden 2 Pixel Abstand zum Rand.

## 2027-01-01 / 2.0.714

CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference geprüft. Keine CLI-Änderung für die Regleranzeige erforderlich. main.js, preload.js und renderer.js geprüft. codex exec --help bestätigt JSON und Sandbox. Alle sieben Modelle von https://learn.chatgpt.com/docs/models.md im Modellabgleich vorhanden. Renderer-Syntax erfolgreich, keine Live-Anfrage.

## 2027-01-01 / 2.0.712

Installierte CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference abgerufen. Keine Anpassung an exec --json, Sandbox oder Denkaufwand in main.js, preload.js und renderer.js für die CSS-Änderung erforderlich. codex exec --help und Abgleich aller sieben Modelle mit https://learn.chatgpt.com/docs/models.md erfolgreich. Renderer-Syntax und isolierter Electron-Test für Farbe, Übergang und Einrasten bestanden. Keine Live-Anfrage.

## 2027-01-01 / 2.0.710

CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference nach Weiterleitung gelesen. Die neuen optionalen exec-Flags und App-Server-Fortschrittsmeldungen erfordern für die bestehende JSON-Ausgabe, Sandbox und Denkaufwand-Konfiguration in main.js, preload.js und renderer.js keine Änderung. codex exec --help und Abgleich aller sieben Modelle mit https://learn.chatgpt.com/docs/models.md erfolgreich. Syntax und isolierter Electron-Menütest erfolgreich trotz fehlender IPC-Dienste im Testfenster. Keine Live-Anfrage.

## 2027-01-01 / 2.0.705

CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference abgerufen. https://learn.chatgpt.com/docs/models.md gegen sieben Modelle geprüft. codex exec --help bestätigt --json und --sandbox. Für die Menüänderung kein Anpassungsbedarf an main.js, preload.js oder der Renderer-IPC. Syntax und isolierter Electron-Test mit erzwungenem Hover und Kopieraktion erfolgreich. Keine Live-Anfrage.

## 2027-01-01 / 2.0.704

Installiert und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference geprüft. Sieben Modelle gegen https://learn.chatgpt.com/docs/models.md bestätigt. exec unterstützt JSONL und Sandbox weiterhin. Keine IPC-Umstellung erforderlich. Persistent für GPT-6.3 Astra im Renderer und in main.js ergänzt. CLI-Konfiguration mit features list und Anbieterwechsel mit Electron geprüft, keine Live-Anfrage.

## 2027-01-01 / 2.0.703

CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference geprüft. Modellprüfung gegen https://learn.chatgpt.com/docs/models.md für sieben Modelle bestanden. exec --help bestätigt JSONL und Sandbox. Die optionale Einstellung --effort erfordert keine Migration. Der CSS-Fix lässt IPC, App-Server und Modellwahl unverändert.

## 2027-01-01 / 2.0.702

Codex CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models geprüft. Alle sieben Modelle im Renderer bestätigt. exec --help bestätigt JSONL und Sandbox. Die optionale --effort-Alternative erfordert keine Umstellung von model_reasoning_effort. Keine Änderungen an IPC, App-Server oder Benutzereinstellungen für den CSS-Verlauf erforderlich.

## 2027-01-01 / 2.0.701

Codex CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models geprüft. Alle sieben Modelle im Renderer bestätigt. Die lokale Hilfe bestätigt JSONL und Sandbox. Die getrennte Copilot-Anbindung erfordert keine Änderungen an den Codex-Modellen, Denkstufen, Berechtigungen oder am App-Server.

## 2026-12-31 / 2.0.682

Codex CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models abgerufen. Modellprüfung für alle sieben Modelle bestanden. CLI-Hilfe bestätigt JSONL und Sandbox. Die lokale Dateisuche nutzt keine Codex-Aufrufe. Keine Anpassungen an Modellen, Denkstufen, Berechtigungen oder app-server erforderlich.

## 2026-12-31 / 2.0.680

Codex CLI und npm latest 0.180.0. Changelog, CLI, Konfigurationsreferenz und Modellkatalog wie bei 2.0.678 erneut abgerufen. Alle sieben Modelle vorhanden. Die Kontokarte verwendet bestehende Nutzungsdaten. Keine Änderungen an CLI, JSONL, Berechtigungen oder app-server erforderlich. Syntax und isolierter Test der Mausereignisse bestanden.

## 2026-12-31 / 2.0.679

Codex CLI und npm latest 0.180.0. Quellen wie bei 2.0.678 erneut geprüft (Changelog, CLI, Konfiguration, Modellkatalog). Alle sieben Modelle vorhanden. Prüfung von main.js, preload.js und renderer.js sowie exec --help (Sandbox, JSONL) ergab keinen Änderungsbedarf für das Schließen-Symbol. Update-Test und isolierter Klick-Handler bestanden.

## 2026-12-31 / 2.0.678

- Installierte Codex CLI und npm latest 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. Alle sieben Modell-IDs im Renderer vorhanden.
- main.js, preload.js und renderer.js geprüft. Lokale CLI-Hilfe bestätigt Sandbox, JSONL und app-server über stdio. Die dokumentierten MCP-Fortschrittsmeldungen betreffen die Darstellung lokaler Dateien und älterer Nachrichten nicht. Keine Anpassung an Modellen, Denkstufen, Rechten oder Ereignissen erforderlich. Prompt-Regression und isolierter Electron-Test mit 5.003 Dateien bestanden.

## 2026-12-31 / 2.0.677

- Installierte CLI und npm latest 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) abgerufen. Alle sieben Modelle im Renderer vorhanden.
- main.js, preload.js und renderer.js geprüft. CLI-Hilfe bestätigt JSONL, Sandbox und app-server über stdio. Die Icons erfordern keine Anpassung von Modellen, Denkstufen, Rechten oder Ereignissen. Vier Update-Tests bestanden.

## 2026-12-31 / 2.0.676

- Codex CLI und npm latest 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modelle](https://learn.chatgpt.com/docs/models) geprüft. Der Katalogtest bestätigt alle sieben Modell-IDs im Renderer.
- main.js, preload.js und renderer.js geprüft. Lokale Hilfe bestätigt Sandbox, JSONL und app-server über stdio. Für den Update-Dialog sind keine Änderungen an Protokoll, Berechtigungen, Modellen oder Denkstufen erforderlich. Alle vier Update-Tests bestanden.

## 2026-12-31 / 2.0.674

- Codex CLI aus npm und npm latest jeweils 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. check-model-freshness.cjs bestätigt alle sieben IDs in renderer.js.
- main.js, preload.js und renderer.js geprüft. Die lokale Hilfe bestätigt JSONL, Sandbox und app-server über stdio. Die Dokumentation zum MCP-Fortschritt erfordert keine Änderung am Kontoabruf. Modellauswahl, Berechtigungen und model_reasoning_effort bleiben erhalten.
- Windows Core Audio lieferte wechselnde Pegelwerte. Electron-Test mit simuliertem Win + H und Pegelereignissen sowie Tests für den automatischen Wechsel bestanden. Kein vollständiger Diktattest mit der Windows-Sprachleiste.

## 2026-12-31 / 2.0.673

- CLI und npm latest jeweils 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. check-model-freshness.cjs bestätigt alle sieben Modell-IDs im Renderer.
- main.js, preload.js und renderer.js mit der Hilfe für exec und app-server abgeglichen. JSONL, Sandbox, reasoning_effort über model_reasoning_effort und stdio sind weiterhin verfügbar. Die Hinweise zum MCP-Fortschritt erfordern für die Kontoverbindung keine Anpassung. Modelle, Berechtigungen und gespeicherte Einstellungen bleiben unverändert.
- check-hover-673.cjs in Electron bestanden. Bei 14 Elementen wurden Geometrie, Rückkehr zum Ausgangszustand und reduzierte Bewegung geprüft. Zwischenstände der Symbolanimation wurden gezielt angesteuert. Keine Messung der Bildrate.

## 2026-12-31 / 2.0.672

- Installierte npm-CLI und stabiles npm-Tag jeweils 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. Online-Abgleich mit dem Renderer für alle sieben Modell-IDs bestanden.
- main.js, preload.js, renderer.js und lokale CLI-Hilfe für exec und app-server geprüft. JSONL, Sandbox, model_reasoning_effort und die Kontoverbindung über stdio bleiben kompatibel. Keine Änderungen an Modellen, Einstellungen oder Codex-Berechtigungen für die Spracheingabe erforderlich.
- Syntax und check-dictation-672.cjs bestanden. check-voice-667.cjs nach GPU-Startfehler außerhalb der Sandbox bestanden. Fehler, Wechsel, Pause und Entwurf mit simulierten Ereignissen getestet. Kein Live-Diktat über Microsoft.

## 2026-12-31 / 2.0.671

- Installierte npm-CLI und npm latest jeweils 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modelle](https://learn.chatgpt.com/docs/models) geprüft. Alle sieben Modelle sind laut check-model-freshness.cjs im Renderer vorhanden.
- main.js, preload.js, renderer.js sowie exec- und app-server-Hilfe geprüft. JSONL, Sandbox und stdio bleiben kompatibel. Das optionale --effort erfordert keinen Wechsel von model_reasoning_effort. Die Mikrofonänderung benötigt keine neuen MCP-Fortschrittsereignisse oder geänderten Berechtigungen.
- Syntaxprüfung, Electron-Test check-voice-667.cjs und Offline-Erkennung einer deutschen WAV-Testdatei bestanden. Kein Live-Mikrofontest.

## 2026-12-31 / 2.0.670

- Codex CLI aus dem npm-Pfad und npm latest jeweils 0.180.0. [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. check-model-freshness.cjs bestätigt alle sieben Modelle im Renderer.
- main.js, preload.js, renderer.js und die CLI-Hilfe zu exec und app-server geprüft. JSONL, Sandbox, modellspezifisches Reasoning und stdio bleiben kompatibel. Keine Änderungen an der CLI oder den gespeicherten Einstellungen erforderlich.
- Syntaxprüfungen und Electron-Test check-chat-icons-670.cjs für GitHub, Prüfungen, Builds, Code und Mini-Chat bestanden.

## 2026-12-31 / 2.0.669

- Installierte Codex CLI und npm latest jeweils 0.180.0. [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. check-model-freshness.cjs bestätigt alle sieben Modelle im Renderer.
- main.js, preload.js und renderer.js sowie die CLI-Hilfe für exec und app-server geprüft. JSONL, Sandbox, Reasoning und stdio erfordern keine Anpassung gegenüber 2.0.668.
- Hinweis bei verfügbarem Update entfernt. Node-Syntaxprüfung und Electron-Test check-update-669.cjs für Text, Platzbedarf, Fehlermeldung und laufende Aufträge bestanden.

## 2026-12-31 / 2.0.668

- Codex CLI und npm latest jeweils 0.180.0. [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modelle](https://learn.chatgpt.com/docs/models) geprüft. check-model-freshness.cjs bestätigt alle sieben IDs.
- main.js, preload.js und renderer.js mit der Hilfe für exec und app-server abgeglichen. JSONL, Sandbox, model_reasoning_effort und stdio bleiben kompatibel. Der Client meldet den neuen Titel Code Studio mit unveränderter interner Kennung.
- Node-Syntaxprüfung und isolierter Electron-Test check-name-668.cjs bestanden. Windows-Produktname, Blockmap und SHA-512 des lokalen Installers geprüft.

## 2026-12-31 / 2.0.667

- Installierte globale npm-CLI und npm latest jeweils 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modelle](https://learn.chatgpt.com/docs/models) geprüft. check-model-freshness.cjs bestätigt alle sieben Modell-IDs.
- main.js, preload.js und renderer.js mit der CLI-Hilfe für exec und app-server abgeglichen. JSONL, Sandbox, model_reasoning_effort und stdio bleiben kompatibel. Keine Änderungen an der Codex-Konfiguration erforderlich.
- Node-Syntaxprüfung und isolierter Electron-Test check-voice-667.cjs bestanden. Simulierte Erkennung, Korrekturen, Linienverlauf und Windows-Auswahl geprüft. Windows-Helfer kompiliert und Fokusabbruch geprüft. Keine Mikrofonaufnahme.

## 2026-12-31 / 2.0.665

- Codex aus dem globalen npm-Verzeichnis und npm latest jeweils 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modelle](https://learn.chatgpt.com/docs/models) geprüft. check-model-freshness.cjs bestätigt alle sieben IDs in renderer.js.
- main.js, preload.js und renderer.js geprüft. Die lokale Hilfe bestätigt exec mit JSONL und Sandbox sowie app-server mit stdio. Für den bestehenden Aufruf mit model_reasoning_effort und die IPC-Schnittstelle ist keine Anpassung erforderlich.
- check-status-665.cjs mit Node auf Syntax geprüft und in Electron ausgeführt. Laufende Anzeige 15 px, abgeschlossene Anzeige 12 px.

## 2026-12-31 / 2.0.664

- Die globale npm-Installation und npm latest stehen auf 0.180.0. [Changelog](https://developers.openai.com/codex/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://developers.openai.com/codex/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. check-model-freshness.cjs bestätigt alle sieben offiziellen Modell-IDs im Renderer.
- main.js, preload.js und renderer.js mit der Hilfe von exec und app-server abgeglichen. JSONL, Sandbox und stdio werden unterstützt. Die optionalen Parameter für Denkaufwand und Ausführlichkeit und die MCP-Fortschrittsmeldungen erfordern für die bestehende Konfiguration mit model_reasoning_effort und die Kontoabfrage keine Umstellung.
- Syntaxprüfungen erfolgreich. Der Electron-Test prüft die Zoomstufen, die Rückkehr zur Ausgangsgröße, die Layoutmaße und reduzierte Bewegung an 14 Elementen.

## 2026-12-31 / 2.0.663

- Globale npm-CLI und npm latest jeweils 0.180.0. [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modelle](https://learn.chatgpt.com/docs/models) geprüft. Der Modellabgleich bestätigt alle sieben IDs.
- main.js, preload.js, renderer.js und die lokale Hilfe für exec und app-server geprüft. model_reasoning_effort bleibt unterstützt. Die optionalen CLI-Parameter für Denkstufe und Ausführlichkeit sowie MCP-Fortschrittsereignisse erfordern keine Änderung an JSON-Ausgabe, Sandbox oder Kontoabfrage.
- Syntax und Statuswechsel zwischen verfügbarer, aktueller und fehlgeschlagener Update-Prüfung im Renderer getestet.

## 2026-12-31 / 2.0.662

- Globale npm-CLI und npm latest jeweils 0.180.0. [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modelle](https://learn.chatgpt.com/docs/models) geprüft. check-model-freshness.cjs bestätigt alle sieben IDs im Renderer.
- main.js, preload.js und renderer.js sowie die CLI-Hilfe für exec und app-server geprüft. Der bestehende exec-Aufruf mit JSONL, Sandbox und expliziter Denkstufe bleibt kompatibel. Optionale Freigabe- und App-Server-Funktionen betreffen das lokale Windows-Diktat nicht. Keine Modell- oder Rechteänderungen.
- Renderer-Syntax und isolierter Electron-Test bestanden. Deutsche synthetische WAV-Datei lieferte Zwischenstände, eine abgelehnte Fehltranskription und einen korrekt erkannten Satz.

## 2026-12-31 / 2.0.661

- Codex CLI und npm latest stimmen mit 0.180.0 überein. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. Alle sieben offiziellen Modell-IDs sind vorhanden.
- main.js, preload.js und renderer.js geprüft. Die neuen optionalen exec-Steuerungen und die automatische Freigabeprüfung erfordern keine Änderung an der Darstellung der JSONL-Ereignisse. Berechtigungen, Modelle und Denkstufen bleiben erhalten. CLI-Hilfe für exec und app-server, Modellabgleich, Renderer-Syntax und isolierter Electron-Test mit Offscreen-Rendering für Meldungswechsel, reduzierte Bewegung und Abbruch bestanden.

## 2026-12-31 / 2.0.658

- Die globale npm-Installation wurde von 0.177.1 auf das stabile npm-Dist-Tag 0.180.0 aktualisiert und mit „codex.cmd --version“ geprüft. npm konnte eine gesperrte Datei der alten Installation nicht entfernen. Der Nodus-Installer enthält die CLI nicht.
- [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI](https://developers.openai.com/codex/cli), [Konfiguration](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modelle](https://learn.chatgpt.com/docs/models) geprüft. Der Modellabgleich bestätigte alle sieben IDs. Die CLI-Hilfe bestätigt exec mit Modell, Sandbox, Bildern und JSONL sowie app-server. Die dokumentierten MCP-Fortschrittsmeldungen erfordern keine Änderung am Update-Dialog. Modellabhängige Denkstufen, Berechtigungen und gespeicherte Einstellungen bleiben unverändert.
- main.js, preload.js und renderer.js geprüft. Syntax, CLI-Starttest, Modelltest, Update-Ereignisse, Startprüfung, Update-Dienst und simulierte Klicks einschließlich Downloadfehler, Speicherschutz und aufgeschobenem Neustart bestanden. Kein echter Neustart einer Benutzersitzung.

## 2026-11-29 / 2.0.643

- Die global über npm installierte Codex CLI meldet 0.166.0. Das npm-Dist-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Die Änderungen an Terminalnavigation, Argumentvervollständigung und Code Mode erfordern für die Antwortleiste kein CLI-Upgrade. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog)
- `main.js`, `preload.js` und `renderer.js` verwenden die bestehende CLI-Anbindung für Modell, Denkaufwand, Sandbox, Bildargumente, JSONL und `app-server`. Die lokale CLI führt die verwendeten Befehle und Optionen. Der aktuelle Modellabgleich bestätigte alle sechs offiziellen Modell-IDs im Modellmenü. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Syntaxprüfung und vier Tests für Modellabgleich, Codex-Start, Chatverlauf und Projektchat bestanden. Ein isolierter Test der Antwortleiste bestätigte das Kopieren, die zeitgesteuerte Rückmeldung und die einzige Schaltfläche. Die CSS-Regeln für den Maus- und Tastaturhinweis wurden geprüft. Die Darstellung in Electron wurde nicht geprüft.
- Der Publisher prüfte den SHA-512-Hash und veröffentlichte v2.0.643. Die Release-Seite, der Installer und die Blockmap sind öffentlich erreichbar. Das öffentliche Manifest entspricht dem lokalen Build. Renderer, HTML und Versionshinweise im App-Archiv stimmen bytegenau mit den Quellen überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-29 / 2.0.641

- Die global per npm installierte Codex CLI meldet 0.166.0. Der stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Die neuen Terminalfunktionen und die gRPC-Umstellung von Code Mode erfordern für die Schriftkorrektur kein CLI-Upgrade. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog)
- Der Abgleich in `main.js`, `preload.js` und `renderer.js` bestätigte die Verwendung von Modell-ID, Denkaufwand, Sandbox, Bildargumenten, JSONL und `app-server`. Die installierte CLI dokumentiert die verwendeten Optionen. Der Live-Abgleich bestätigte alle sechs offiziell gelisteten Modell-IDs im Modellmenü. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die lokale CSS-Korrektur verwendet dieselbe Schrift für alle drei Stufen. Syntaxprüfung sowie die Tests für Modellabgleich und Codex-Start bestanden. Der isolierte Electron-Start endete mit Exitcode 1 ohne Ausgabe. Ein isolierter Chrome-Test mit den produktiven Styles und dem Renderer-Menü bestätigte Schriftfarbe, Schriftfamilie, Schriftgröße, Schriftstärke und Hintergrundmarkierung bei Mausbewegung und Auswahl in beiden Designs.
- Der Publisher prüfte den SHA-512-Hash und veröffentlichte v2.0.641. HTML, Renderer und beide Versionsdateien im App-Archiv stimmen bytegenau mit den Quellen überein. Installer und Blockmap waren öffentlich per Teilabruf erreichbar. Das öffentliche Manifest ist bytegleich mit dem lokalen Build. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-29 / 2.0.639

- Die lokal über npm installierte Codex CLI meldet 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll nennen 0.172.0. Neuerungen an der Terminalbedienung und an der Wiederaufnahme von Sitzungen erfordern für die Scrollleiste keine Änderung der Codex-Anbindung. Die globale CLI liegt außerhalb des beschreibbaren Arbeitsbereichs. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog)
- Der Abgleich von main.js, preload.js und renderer.js bestätigte die Anbindung für Modell, Denkaufwand, Sandbox, Bildargumente, JSONL und app-server. Die installierte CLI bestätigt die verwendeten Befehle und Optionen. Die aktuelle Katalogprüfung bestätigte alle sechs offiziellen Modell-IDs in der Auswahl. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und vier Tests für Modellabgleich, Codex-Start und Electron-Diagnosen bestanden. Die isolierte Electron-Diagnose bestätigte den Scrollbereich bis zum Ende der längsten Zeile, die Ausrichtung an der Minimap, den Cursorwechsel über der horizontalen Leiste und das Ausbleiben des horizontalen Scrollens bei einer kurzen Zeile.
- Der Publisher prüfte den SHA-512-Hash und veröffentlichte v2.0.639. Installer und Blockmap waren öffentlich per Teilabruf erreichbar. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. HTML, Renderer und beide Versionsdateien im App-Archiv entsprechen den lokalen Quellen. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.637

- Lokal ist Codex CLI 0.166.0 über globales npm installiert. Der stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die kleinere Statuszeile benötigt kein CLI-Upgrade. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog)
- Der Abgleich von `main.js`, `preload.js` und `renderer.js` bestätigte die vorhandene Anbindung für `exec --json`, Modell, Denkaufwand, Schnellmodus, Sandbox und Bilder sowie die Kontoabfrage über `app-server`. Die installierte CLI unterstützt die verwendeten `exec`-Optionen. Die Änderungen an der Terminalbedienung und an `exec resume` betreffen die Statuszeile nicht. Der Live-Abgleich bestätigte alle sechs offiziellen Modell-IDs im Modellmenü. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und fünf Tests für Modellkatalog, Codex-Start, Bildargumente und Electron-Diagnosen bestanden. Die isolierte Electron-Diagnose prüfte die Schriftgröße von 14 Pixeln, den 15 Pixel großen Pfeil, den Umbruch bei 125 Pixeln Breite und das Auf- und Zuklappen bei laufenden und abgeschlossenen Antworten.
- `Publish-Update.ps1` veröffentlichte v2.0.637 nach dem SHA-512-Abgleich. HTML, Renderer und beide Versionsdateien im App-Archiv stimmen bytegenau mit den Quellen überein. Installer und Blockmap waren öffentlich per Teilabruf erreichbar, und das öffentliche Manifest entspricht dem lokalen Build. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.633

- Lokal ist Codex CLI 0.166.0 über globales npm installiert. Der stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Die Neuerungen an Terminalnavigation, Schrägstrichbefehlen und Code Mode erfordern für die Hover-Vorschau keine Änderung der Codex-Anbindung. Die globale npm-Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog)
- Der Abgleich von `main.js`, `preload.js` und `renderer.js` bestätigte die Übergabe von Modell, Denkaufwand und Schnellmodus. Die installierte CLI unterstützt die verwendeten Optionen für Konfiguration, JSONL, Sandbox und Bilder. Alle sechs offiziellen Modell-IDs sind im Renderer vorhanden. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Syntaxprüfung und fünf Tests für Modellkatalog, Codex-Start, Bildargumente und Electron-Diagnosen bestanden. Die isolierte Electron-Diagnose bestätigte das Gleiten in beide Richtungen und zurück zur gewählten Stufe, die Übernahme per Klick, die Ausrichtung bei schmaler Darstellung, reduzierte Bewegung und Touch-Verhalten.
- Der Publisher bestätigte den SHA-512-Hash und veröffentlichte v2.0.633. Installer und Blockmap sind öffentlich per Teilabruf erreichbar. Das öffentliche Manifest und die geprüften Dateien im App-Archiv stimmen bytegenau mit den lokalen Dateien überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.632

- Lokal ist Codex CLI 0.166.0 über globales npm installiert. Der stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Terminalnavigation, Schrägstrichbefehle und die gRPC-Umstellung von Code Mode erfordern für die kleinere Statuszeile keine Anpassung der Codex-Anbindung. Die globale CLI-Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog)
- Die Anbindung in `main.js`, `preload.js` und `renderer.js` wurde mit der aktuellen Dokumentation abgeglichen. Die installierte CLI führt die verwendeten Optionen für Modell, Konfiguration, Sandbox, Bilder und JSONL auf. Die Referenz dokumentiert weiterhin die Einstellungen für Denkaufwand und Schnellmodus. Der Live-Abgleich bestätigte alle sechs offiziell gelisteten Modell-IDs in der Auswahl. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Syntaxprüfung und fünf Tests für Modellkatalog, Codex-Start, Bildargumente und Electron-Diagnosen bestanden. Die isolierte Electron-Diagnose bestätigte 15 Pixel Schriftgröße, den 16 Pixel großen Pfeil, den Umbruch bei schmaler Darstellung und das Auf- und Zuklappen bei laufenden und abgeschlossenen Antworten.
- Der Publisher bestätigte den SHA-512-Hash des Installers und veröffentlichte v2.0.632. Installer und Blockmap sind öffentlich per Teilabruf erreichbar. Das öffentliche Manifest und die geprüften Dateien im App-Archiv stimmen bytegenau mit den lokalen Dateien überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.631

- Installiert ist Codex CLI 0.166.0 über globales npm. Der stabile npm-Tag `latest` und das offizielle Änderungsprotokoll nennen 0.172.0. Die Neuerungen an Terminalnavigation und Schrägstrichbefehlen erfordern für die Animation kein CLI-Upgrade. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog)
- Die lokale CLI führt die von `main.js` verwendeten Optionen für Modell, Konfiguration, Sandbox, Bilder und JSONL auf. `preload.js` übergibt den in `renderer.js` gewählten Denkaufwand an den vorhandenen IPC-Aufruf. Der offizielle Modellkatalog enthält sechs IDs, die alle im Modellmenü stehen. Die Konfigurationsreferenz bestätigt weiterhin die unabhängigen Einstellungen für Denkaufwand und Schnellmodus. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Syntaxprüfung und die Tests für Modellabgleich, Codex-Start und CLI-Argumente bestanden. Die isolierte Electron-Prüfung bestätigte die Gleitbewegung in beide Richtungen, die Ausrichtung bei schmaler Auswahl, die Tastaturbedienung, die gespeicherte Auswahl beim Modellwechsel und die App- und Systemeinstellungen für reduzierte Bewegung.
- Der Publisher prüfte den SHA-512-Hash und veröffentlichte v2.0.631. Installer und Blockmap sind öffentlich per Teilabruf erreichbar. Das öffentliche Manifest stimmt bytegenau mit der lokalen Datei überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.630

- Die global über npm installierte Codex CLI meldet 0.166.0. Der stabile npm-Tag `latest` und das offizielle Änderungsprotokoll nennen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die größere Arbeitsanzeige benötigt kein CLI-Upgrade. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog)
- Die Anbindung in `renderer.js`, `preload.js` und `main.js` wurde mit der aktuellen Dokumentation abgeglichen. Die installierte CLI bestätigt die verwendeten Optionen für Modell, Konfiguration, Sandbox, Bilder und JSONL. Die Änderungen zur Terminalnavigation und zu Bedrock berühren die Arbeitsanzeige nicht. Der Live-Abgleich bestätigte alle sechs offiziellen Modell-IDs im Modellmenü. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Syntaxprüfung und Tests für Modellabgleich, Codex-Start und Bildargumente bestanden. Die isolierte Electron-Prüfung bestätigte die Textgröße, die Pfeilgröße, den Umbruch und das Aufklappen bei laufenden und abgeschlossenen Antworten.
- Der Publisher bestätigte den SHA-512-Hash und veröffentlichte v2.0.630. Installer und Blockmap sind öffentlich per Teilabruf erreichbar. Das öffentliche Manifest und die geprüften Dateien im App-Archiv stimmen bytegenau mit den lokalen Dateien überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.628

- Installiert ist Codex CLI 0.166.0 über globales npm. Das offizielle Änderungsprotokoll und der stabile npm-Tag `latest` nennen 0.172.0. Die Änderungen am Modellmenü benötigen kein CLI-Upgrade. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog)
- Der Aufrufpfad durch `renderer.js`, `preload.js` und `main.js` wurde geprüft. Die installierte CLI führt die verwendeten Parameter für Modell, Konfigurationswerte, Bilder, Sandbox und JSON-Ereignisse in ihrer Hilfe auf. Die Referenz dokumentiert weiterhin `model_reasoning_effort` und `service_tier`. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der Live-Abgleich bestätigte alle sechs Modell-IDs aus dem offiziellen Katalog. Syntaxprüfung, Modellkatalogtest und der Test der IPC-Argumente mit dem installierten Codex-Parser bestanden. Die isolierte Electron-Prüfung bestätigte den einzeiligen Limitexpress-Eintrag, die Auswahl der Denkstufen, den Schnellmodus und die Fokussteuerung per Escape. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Der Publisher prüfte den SHA-512-Hash und veröffentlichte v2.0.628. Installer und Blockmap sind öffentlich per Teilabruf erreichbar. Das öffentliche Manifest sowie Renderer, HTML und Versionshinweise im App-Archiv stimmen bytegenau mit den lokalen Dateien überein. Der optionale lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.627

- Installiert ist Codex CLI 0.166.0 über globales npm. Der stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Die Änderungen an Terminalnavigation, Bedrock und Fehlerberichten erfordern für Limitexpress kein CLI-Upgrade. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog)
- Die Integration in `main.js`, `preload.js` und `renderer.js` wurde geprüft. Limitexpress setzt vor dem vorhandenen IPC-Aufruf eine offizielle Modell-ID und den passenden Denkaufwand. Die lokale CLI bestätigt `--model`, `--config`, `--image` und `--json`. Ihr App-Server meldet alle vier verwendeten Modelle mit der vorgesehenen Denkstufe als verfügbar. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der Live-Abgleich bestätigt alle sechs offiziellen Modell-IDs im Modellmenü. Die Rollen von Luna, Terra, Sol und Astra folgen der offiziellen Modellübersicht. [Modellkatalog](https://learn.chatgpt.com/docs/models) · [Modellauswahl](https://developers.openai.com/api/docs/guides/model-selection)
- Syntaxprüfung sowie Tests für Modellkatalog, Codex-Start, Bildargumente und Warteschlange bestanden. Die isolierte Electron-Diagnose bestätigte Menü, Auswahl, Fokus, manuelle Einstellungen und vier Routing-Entscheidungen bis zum simulierten IPC-Aufruf. Für die Diagnose wurden keine Modellanfragen gesendet.
- Der Publisher bestätigte den SHA-512-Hash und veröffentlichte v2.0.627. Installer und Blockmap sind öffentlich per Teilabruf erreichbar. Das öffentliche Manifest stimmt bytegenau mit der lokalen Datei überein. Renderer, HTML, Versionshinweise und Versionsverlauf im App-Archiv entsprechen den Quellen. Der optionale lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.624

- Die global per npm installierte Codex CLI meldet 0.166.0. Die aktuelle stabile Version ist laut npm und OpenAI 0.172.0. Die Änderung an der Modellliste benötigt kein CLI-Upgrade. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog)
- Die Integration in `main.js`, `preload.js` und `renderer.js` wurde geprüft. Die installierte CLI unterstützt die verwendeten Aufrufoptionen für Modell, Sandbox und JSONL sowie `app-server`. Die neuen Terminalfunktionen in 0.172.0 erfordern hier keine Anpassung. Ohne gespeicherte Modellauswahl übergibt die App weiterhin keinen `--model`-Parameter. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der Live-Abgleich bestätigt alle sechs offiziell gelisteten Modell-IDs in der Auswahl. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Syntaxprüfung und Tests für Modellkatalog und Codex-Start bestanden. Ein isolierter Electron-Test bestätigte, dass der Eintrag „Standard“ fehlt und sich vorgegebene Modelle, eigene Modelle und der Denkaufwand weiter auswählen und speichern lassen.
- Der Publisher hat den SHA-512-Hash des Installers geprüft und v2.0.624 veröffentlicht. Installer und Blockmap sind öffentlich per Teilabruf erreichbar. Das öffentliche Update-Manifest und die geprüften Dateien im gebündelten App-Archiv stimmen bytegenau mit den lokalen Dateien überein. Der lokale Update-Hinweis wurde wegen fehlender Schreibrechte außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.619

- Installiert ist Codex CLI 0.166.0 über globales npm. Das npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Die gekürzte Modellauswahl benötigt kein CLI-Upgrade. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die Anbindung in `main.js`, `preload.js` und `renderer.js` wurde mit der aktuellen Dokumentation abgeglichen. Die lokale CLI-Hilfe bestätigt `exec --json`, Modellauswahl, Sandbox, `--ephemeral` und `app-server`. Die Neuerungen bei MCP-Start, Terminalnavigation und Bedrock erfordern für die gekürzte Modellauswahl keine Integrationsänderung. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der Live-Abgleich bestätigt alle sechs Modell-IDs aus den offiziellen Modellkarten. GPT-5.6 Luna bleibt als gewünschter letzter Eintrag der vorgegebenen Modellliste verfügbar. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und die Tests für Modellkatalog und Codex-Start bestanden. Die Prüfung der Renderer-Logik bestätigte die Modellreihenfolge, die Standardauswahl, den Erhalt einer gespeicherten älteren Auswahl und benutzerdefinierte Modelle. In einem isolierten Chrome-Test ließ sich GPT-5.6 Luna als letztes vorgegebenes Modell auswählen und speichern. Renderer, Versionshinweise und Versionsverlauf im App-Archiv stimmen bytegenau mit den Quellen überein.

- Der Publisher hat den SHA-512-Hash des Installers geprüft und v2.0.619 veröffentlicht. Installer und Blockmap sind öffentlich per Teilabruf erreichbar. Das öffentliche Update-Manifest ist bytegleich mit der lokalen Datei. Der lokale Update-Hinweis wurde wegen fehlender Schreibrechte außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.613

- Die global per npm installierte Codex CLI meldet 0.166.0. Das stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Für die Änderungen an der Oberfläche ist kein CLI-Upgrade erforderlich.
- Die CLI-Hilfe und die Anbindung in `main.js`, `preload.js` und `renderer.js` wurden abgeglichen. `exec --json`, Sandbox, `model_reasoning_effort` und `app-server` bleiben für die vorhandenen Aufrufe kompatibel. Die neuen CLI-Funktionen betreffen die beiden Oberflächenänderungen nicht. Der Live-Abgleich bestätigte alle sechs offiziellen Modell-IDs in der Auswahl. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Syntaxprüfung und Tests für Codex-Start, Update-Start und Update-Ereignisse waren erfolgreich. Chrome bestätigte mit dem produktiven HTML und CSS die Farben und den Tastaturfokus des Update-Buttons sowie Eingabe, Zeilenumbruch, Scrollbereich und Sendeanzeige im hellen und dunklen Design.
- Der Publisher prüfte den SHA-512-Hash des Installers und veröffentlichte v2.0.613. Alle drei Dateien sind öffentlich abrufbar. Der Inhalt des öffentlichen Update-Manifests stimmt mit dem lokalen Manifest überein. HTML, Stylesheets und Versionshinweise im App-Archiv stimmen bytegenau mit ihren Quellen überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.599

- Global per npm installiert ist Codex CLI 0.166.0. Das stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Seitenleistenanimation benötigt kein CLI-Upgrade.
- Der Live-Modellabgleich hat alle sechs offiziell gelisteten Modell-IDs in der bestehenden Auswahl bestätigt. Die installierte CLI-Hilfe bestätigt `exec --json`, Sandbox- und Konfigurationsoptionen, `--ephemeral` und `app-server`. Neuerungen bei Terminalnavigation, optionalen MCP-Starts und Bedrock erfordern für diese Änderung keine Anpassung in `main.js`, `preload.js` oder `renderer.js`. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung, Modellabgleich, Codex-Start und Größenänderung der Seitenleiste wurden erfolgreich geprüft. Der Electron-Diagnosestart endete ohne Ausgabe mit Exitcode 1, ebenso schlagen die beiden Tests für den Diagnosestart fehl. Die Prüfung mit den produktiven Styles, den Seitenleistenansichten und der Umschaltfunktion in Chrome bestätigte beide Designs, Fokus, Scrollposition, schnelle Richtungswechsel sowie reduzierte Bewegung in App und System.
- Der Publisher bestätigte die SHA-512-Prüfsumme des Installers. HTML, Renderer und Versionshinweise im App-Archiv entsprechen den Quellen. Installer und Blockmap sind öffentlich per Teilabruf erreichbar. Das veröffentlichte Update-Manifest stimmt bytegenau mit der lokalen Datei überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.596

- Die global per npm installierte Codex CLI meldet 0.166.0. Das npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Seitenleistenanimation benötigt kein CLI-Upgrade.
- Die aktuelle Dokumentation wurde mit der Anbindung in `main.js`, `preload.js` und `renderer.js` abgeglichen. Die installierte CLI-Hilfe bestätigt `exec --json`, die verwendeten Sandbox- und Konfigurationsargumente sowie `app-server`. Die neuen Terminalfunktionen und Remote-Optionen erfordern für diese Änderung keine Anpassung. Der Live-Abgleich bestätigte alle sechs offiziellen Modell-IDs in der Auswahl. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung, Tests für Codex-Start und Modellabgleich sowie der Test für die Größenänderung der Seitenleiste bestanden. Isoliertes Electron prüfte beide Designs, Zwischenbreiten von Seitenleiste und Editor, schnelle Richtungswechsel, Scrollposition, Tastaturfokus, reduzierte Bewegung über App und Betriebssystem sowie gleichzeitiges Schalten der Codex- und Dateiseitenleiste im schmalen Fenster.
- Der Publisher bestätigte die SHA-512-Prüfsumme und veröffentlichte v2.0.596. Installer und Blockmap antworteten ohne Anmeldung auf Teilabrufe mit HTTP 206. Das öffentliche Update-Manifest lieferte HTTP 200 und ist bytegleich mit der lokalen Datei. HTML, Renderer und Versionshinweise im App-Archiv stimmen mit den Quellen überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.593

- Die global über npm installierte Codex CLI meldet 0.166.0. Das npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Die Änderung der Seitenleiste benötigt kein CLI-Upgrade. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die Dokumentation und die Anbindung in `main.js`, `preload.js` und `renderer.js` wurden abgeglichen. Die installierte CLI-Hilfe bestätigt `exec --json`, die Sandbox- und Konfigurationsargumente sowie `app-server`. Die neuen Terminalfunktionen, optionalen MCP-Starts und Bedrock-Anmeldeoptionen erfordern für diese Änderung keine Anpassung. Der Live-Modellabgleich bestätigte alle sechs offiziell gelisteten Modell-IDs in der Auswahl. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung, der Regressionstest zum Modellabgleich und die isolierte Electron-Prüfung bestanden. Geprüft wurden Suchfeld, Dateiliste und Suchtreffer bei Hover, Klick, Auswahl und Tastaturfokus im hellen und dunklen Design.
- Der Publisher hat die SHA-512-Prüfsumme des Windows-Installers bestätigt. Die gebündelten HTML-, CSS- und Versionshinweisdateien stimmen mit den Quellen überein. Installer, Blockmap und Update-Manifest sind öffentlich abrufbar. Das öffentliche Manifest stimmt mit der lokalen Datei überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.589

- Die global über npm installierte Codex CLI meldet 0.166.0. Das npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Die Update-Karte benötigt kein CLI-Upgrade. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die offiziellen Dokumente wurden mit der Anbindung in `main.js`, `preload.js` und `renderer.js` verglichen. Die installierte CLI-Hilfe bestätigt `exec --json`, die verwendeten Sandbox- und Konfigurationsargumente sowie `app-server`. Die Neuerungen an Terminal, Remote-Modus und verwalteten Modellvorgaben erfordern für die Update-Karte keine Anpassung. Der Live-Abgleich bestätigte alle sechs offiziellen Modell-IDs in der Auswahl. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und alle vier Update-Tests bestanden. Die isolierte Electron-Diagnose bestätigte den sichtbaren Balken in allen Update-Zuständen, die Fortschrittswerte und Download-Details sowie die Darstellung in beiden Designs und Fensterbreiten.
- Der Windows-Installer wurde per SHA-512 geprüft. Die gebündelten Dateien entsprechen den Quellen. GitHub liefert Installer und Blockmap mit HTTP 206 und das Manifest mit HTTP 200. Das veröffentlichte Manifest stimmt bytegenau mit der lokalen Datei überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.587

- Global über npm installiert ist Codex CLI 0.166.0. Das stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Der Logo-Effekt benötigt keine neuere CLI.
- Die aktuelle Dokumentation wurde mit `main.js`, `preload.js` und `renderer.js` abgeglichen. Die lokale CLI-Hilfe bestätigt `exec --json`, die Sandbox-, Modell- und Konfigurationsargumente und `app-server`. Die neuen Optionen für Terminalnavigation, MCP-Start, `exec resume` und Bedrock erfordern für den Logo-Effekt keine Änderungen an der Anbindung. Der Live-Modellabgleich bestätigt alle sechs offiziellen IDs in der Modellauswahl. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und die Tests für Modellkatalog, Codex-Start und Update-Start waren erfolgreich. Die isolierte Electron-Diagnose mit dem produktiven Renderer und simulierten IPC-Antworten bestätigte den Aufbau aus Schriftzeichen, die weiterlaufende Animation in der Titelleiste, helle und dunkle Logofarben sowie statische Darstellung über die App-Einstellungen und die Systemeinstellung.
- Die Electron-Diagnose bestand auch mit dem gepackten App-Archiv. Die gebündelten Dateien entsprechen den Quellen. Das Release-Skript hat die SHA-512-Prüfsumme bestätigt und v2.0.587 veröffentlicht. Installer und Blockmap waren öffentlich mit HTTP 206 erreichbar. Das öffentliche Manifest lieferte HTTP 200 und war bytegleich mit dem lokalen Manifest. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.586

- Installiert ist Codex CLI 0.166.0 über globales npm. Das stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Der Ladebildschirm benötigt kein CLI-Upgrade.
- `main.js`, `preload.js` und `renderer.js` wurden mit den offiziellen Dokumenten und der installierten CLI-Hilfe abgeglichen. `exec --json`, Sandbox-Optionen, `model_reasoning_effort` und `app-server` bleiben für die bestehende Anbindung kompatibel. Die neuen Terminalfunktionen und die Bedrock-Einrichtung betreffen den Ladebildschirm nicht. Der Live-Abgleich bestätigte alle sechs Modell-IDs aus dem offiziellen Katalog in der Modellauswahl. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung sowie die Tests für Modellabgleich, Codex-Start und Update-Start bestanden. Die isolierte Electron-Diagnose bestätigte die Kontur des R, den animierten Lichtverlauf, die statische Darstellung bei reduzierter Bewegung und die Freigabe des Editors nach dem Ausblenden.
- Die gebündelten Startdateien und Versionshinweise stimmen mit dem Quellstand überein. Der Publisher bestätigte die SHA-512-Prüfsumme. Installer und Blockmap waren auf GitHub ohne Anmeldung mit HTTP 206 verfügbar, das unveränderte Update-Manifest mit HTTP 200. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.583

- Installierte Codex CLI aus der globalen npm-Installation: 0.166.0. Das stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des Arbeitsbereichs. Die Änderungen an Titelleiste und Fensterlinie benötigen keine neuere CLI.
- `main.js`, `preload.js` und `renderer.js` mit der aktuellen Dokumentation und den Hilfetexten der installierten CLI abgeglichen. `exec --json`, Sandbox, `model_reasoning_effort` und `app-server` sind unterstützt. Änderungen an Terminalnavigation, optionalen MCP-Servern und Bedrock erfordern hier keine Anpassung. Der Live-Abgleich bestätigte alle sechs Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und vier Tests zu Modellabgleich, Codex-Start und Updates bestanden. Der isolierte Electron-Test bestätigte ein transparentes R in beiden Designs, den erfolgreichen Windows-DWM-Aufruf zum Ausblenden der Außenlinie und funktionierende Größenänderung, Maximierung und Wiederherstellung. Electron benötigte in dieser Testumgebung `ELECTRON_ENABLE_LOGGING=1`, um verlässlich zu starten und die Diagnose auszugeben.
- Der Publisher hat die SHA-512-Prüfsumme bestätigt und v2.0.583 auf GitHub veröffentlicht. Installer und Blockmap lieferten ohne Anmeldung HTTP 206. Das öffentliche Update-Manifest und die geprüften Dateien im gebündelten App-Archiv stimmen mit dem lokalen Build überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.581

- Lokal installiert ist Codex CLI 0.166.0 über npm. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale npm-Installation liegt außerhalb des Arbeitsbereichs. Update-Dialog und Ladebildschirm benötigen keine neuere CLI.
- `main.js`, `preload.js` und `renderer.js` wurden mit der offiziellen Dokumentation und der installierten CLI-Hilfe abgeglichen. Die CLI unterstützt die verwendeten Optionen für JSON-Ereignisse, Sandbox, Modell und Konfiguration sowie `app-server`. Neuerungen an der Terminalnavigation und optionalen Remote-Sitzungen erfordern für diese Änderungen keine Anpassung. Der Live-Abgleich bestätigte alle sechs offiziellen Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und fünf Tests zum Update-Dienst, manuellen Updates, Ereignissen und Start bestanden. Isoliertes Electron bestätigte eine konstante Kartengröße für neun Update-Zustände in beiden Designs bei drei Fenstergrößen. Geprüft wurden auch der sichtbare Downloadfortschritt, scrollbare Meldungen und die Mindestdauer des Ladebildschirms mit und ohne Animation.
- Die Electron-Prüfung bestand auch mit dem gebündelten App-Archiv. Paketversion, geänderte Quelldateien, UTF-8-Versionshinweise und die SHA-512-Prüfsumme des Installers wurden bestätigt. GitHub führt v2.0.581 öffentlich. Installer und Blockmap lieferten HTTP 206, das Update-Manifest HTTP 200. Das öffentliche Manifest stimmt mit dem lokalen Build überein. Der optionale lokale Update-Hinweis liegt außerhalb des Arbeitsbereichs und wurde übersprungen.

## 2026-11-27 / 2.0.580

- Lokal installiert ist Codex CLI 0.166.0 über npm. Das npm-Tag `latest` liefert 0.172.0. Für die Animation ist kein CLI-Upgrade erforderlich. Die globale npm-Installation liegt außerhalb des Arbeitsbereichs.
- Das [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), die [CLI-Dokumentation](https://learn.chatgpt.com/docs/cli), die [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und der [Modellkatalog](https://learn.chatgpt.com/docs/models) wurden geprüft. Die neuen TUI-Funktionen und der optionale Remote-Modus betreffen die lokale Anbindung mit `exec --json`, Sandbox, `model_reasoning_effort` und `app-server` nicht. Der Live-Abgleich fand alle sechs Modell-IDs des offiziellen Codex-Katalogs in der Auswahl.
- Die Anbindung in `main.js`, `preload.js` und `renderer.js` wurde mit der Hilfe der installierten CLI abgeglichen. Node-Syntaxprüfung und Token-Tests bestanden. Electron bestätigte wiederholtes Öffnen und Schließen im hellen und dunklen Design, flüssige Richtungswechsel, die erhaltene Scrollposition, Tastaturbedienung und reduzierte Bewegung in der App und im Betriebssystem.
- Der SHA-512-Abgleich des Windows-Installers war erfolgreich. GitHub führt alle drei Release-Dateien öffentlich und bestätigte ihre Abrufbarkeit mit HTTP 206. Das öffentliche Update-Manifest und die gebündelten HTML-, Renderer- und Versionshinweisdateien entsprechen den lokalen Dateien. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-26 / 2.0.570

- Lokal installiert ist Codex CLI 0.166.0 über npm. Das npm-Tag `latest` führt 0.172.0 als stabile Version. Der Startbildschirm benötigt keine neuere CLI. Die globale npm-Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Geprüft wurden das [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), die [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), die [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und der [Modellkatalog](https://learn.chatgpt.com/docs/models). Der Live-Abgleich fand alle sechs offiziell gelisteten Modelle im Renderer. Die aktuellen Änderungen an Terminalnavigation, MCP, Bedrock und Code Mode erfordern keine Änderung an der lokalen Integration mit `exec --json`, Sandbox und `model_reasoning_effort` sowie `app-server` zur Kontoabfrage.
- Die Integration in `main.js`, `preload.js` und `renderer.js` wurde mit der installierten Hilfe für `exec` und `app-server` abgeglichen. Node-Syntaxprüfung und die Tests für Codex-Start, Update-Start, Update-Ereignisse und Modellabgleich waren erfolgreich.
- Der isolierte Electron-Test bestätigte das monochrome Motiv, die Wiederherstellung von Projekt und Datei, das Ausblenden vor den Versionshinweisen, die Beachtung reduzierter Bewegung in App und Betriebssystem sowie das Entfernen des Startbildschirms nach einem fehlgeschlagenen Startaufruf.
- Der Publisher hat die SHA-512-Prüfsumme bestätigt und v2.0.570 veröffentlicht. Installer, Blockmap und Manifest liefern öffentlich HTTP 200. Das öffentliche Manifest ist identisch mit der lokalen Datei. Startbildschirm, Startlogik und Versionshinweise im App-Paket entsprechen den geprüften Quelldateien. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-25 / 2.0.569

- Lokal installiert ist Codex CLI 0.166.0 über npm. Das stabile npm-Tag `latest` und das offizielle Änderungsprotokoll weisen 0.172.0 aus. Der Wechsel in der Seitenleiste benötigt keine neuere CLI. Die globale npm-Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Geprüft wurden das [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), die [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), die [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und der [Modellkatalog](https://learn.chatgpt.com/docs/models). Die Änderungen an TUI, `exec resume`, MCP und der Bedrock-Einrichtung erfordern für die Integration mit `exec --json`, explizitem Sandbox-Modus und `model_reasoning_effort` sowie `app-server` zur Kontoabfrage keine Anpassung.
- `main.js`, `preload.js` und `renderer.js` geprüft. Node-Syntaxprüfung sowie die Hilfe der installierten CLI für `exec` und `app-server` waren erfolgreich. Der aktuelle Online-Modellabgleich fand alle sechs offiziell gelisteten Modelle im Renderer.
- Der isolierte Electron-Test bestätigte das Überblenden, den sofortigen Suchfokus, schnelles Umschalten, die erhaltene Scrollposition der Dateiliste und den direkten Wechsel bei reduzierter Bewegung.
- Der Publisher hat die SHA-512-Prüfsumme bestätigt und v2.0.569 veröffentlicht. Installer, Blockmap und Manifest lieferten öffentlich HTTP 200. Das öffentliche Manifest entspricht dem lokalen Build. HTML, Renderer und Versionshinweise im Paket entsprechen den geprüften Quelldateien. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-25 / 2.0.568

- Installierte Codex CLI: 0.166.0 über npm. Stabile npm-Version: 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Für die Korrektur der Bilddatei-Symbole ist kein CLI-Upgrade erforderlich.
- Geprüft wurden das [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), die [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), die [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und der [Modellkatalog](https://learn.chatgpt.com/docs/models). Die neuen TUI-Funktionen und der optionale Remote-Modus erfordern keine Anpassung an der lokalen JSONL-Integration.
- Die Integration in `main.js`, `preload.js` und `renderer.js` wurde mit der installierten Hilfe zu `exec` und `app-server` abgeglichen. Der Online-Modellabgleich hat alle sechs aktuellen Modell-IDs im Renderer gefunden.
- Node-Syntaxprüfung und isolierte Electron-Prüfung erfolgreich. Alle neun Bildformate verwenden ein mittig ausgerichtetes Symbol im Querformat. Explorer- und Tab-Größe wurden geprüft.
- Windows-Release mit SHA-512-Abgleich veröffentlicht. Die öffentliche GitHub-API bestätigte v2.0.568 und alle drei Update-Dateien waren mit HTTP 200 erreichbar. Renderer und Versionshinweise im Paket entsprechen den geprüften Quelldateien. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-25 / 2.0.567

- [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. Der Live-Abgleich bestätigt alle sechs offiziellen Codex-Modell-IDs im Renderer. Der Regressionstest des Modellabgleichs ist erfolgreich.
- Lokal ist Codex CLI 0.166.0 global per npm installiert. Das stabile npm-Tag `latest` meldet 0.172.0. Der globale npm-Pfad liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Änderungen an Terminalnavigation und Befehlsvervollständigung erfordern für die Reglerdarstellung keine Anpassungen. Exec-Argumente, JSON-Ereignisse, Sandbox, Reasoning und App-Server in `main.js`, `preload.js` und `renderer.js` sowie die lokale CLI-Hilfe geprüft.
- Node-Syntaxprüfung und isolierter Electron-Test erfolgreich. Geprüft wurden Mausbewegung innerhalb der ausgewählten Spur, stärkere Hervorhebung beim Ziehen, Einrasten nach dem Loslassen, Tastaturbedienung und reduzierte Bewegung in der App und im Betriebssystem.
- Windows-Installer gebaut und veröffentlicht. Der Publisher hat die SHA-512-Prüfsumme bestätigt. Installer, Blockmap und Manifest liefern öffentlich HTTP 200. Das öffentliche Manifest entspricht dem lokalen Build, und die gebündelten Oberflächendateien und Versionshinweise entsprechen den geprüften Quelldateien. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-25 / 2.0.566

- Die offiziellen OpenAI-Dokumente wurden geprüft. Der aktuelle Modellkatalog und der Regressionstest bestätigen alle sechs offiziellen Codex-Modell-IDs in der Auswahl. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Lokal ist Codex CLI 0.166.0 global per npm installiert. Das stabile npm-Tag `latest` meldet 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Die aktuellen Änderungen an Terminalnavigation und Befehlsvervollständigung betreffen die Modellauswahl im Renderer nicht. Exec-Argumente, JSON-Ereignisse, Sandbox, Reasoning und App-Server in `main.js`, `preload.js` und `renderer.js` geprüft. Die installierte CLI bestätigt die verwendeten Exec-Optionen.
- Node-Syntaxprüfung und isolierter Electron-Test bestanden. Geprüft wurden das animierte Ausklappen nach oben, der ortsfeste Regler, die scrollbare Liste, die Modellauswahl, Escape und Fokus sowie eigene Modelle und reduzierte Bewegung.
- Der Publisher hat die SHA-512-Prüfsumme bestätigt und v2.0.566 veröffentlicht. Installer, Blockmap und Manifest waren öffentlich mit HTTP 200 erreichbar. Das öffentliche Manifest entspricht dem Build. Renderer, HTML, CSS und Versionshinweise im Paket entsprechen den geprüften Quelldateien. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-25 / 2.0.565

- Offizielle Quellen geprüft: [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models). Der aktuelle Modellabgleich bestätigt alle sechs offiziellen Modell-IDs in der Modellauswahl.
- Lokal ist Codex CLI 0.166.0 global per npm installiert. Das stabile npm-Tag `latest` meldet 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Die jüngsten Änderungen an Terminalnavigation und Befehlsvervollständigung erfordern keine Anpassung für die Statusfarben. CLI-Hilfe, Exec-Argumente, Sandbox, Reasoning und App-Server-Anbindung in `main.js`, `preload.js` und `renderer.js` geprüft.
- Node-Syntaxprüfung und Tests für Update-Start, Update-Dienst und Renderer-Ereignisse bestanden. Electron bestätigte Farbzuteilung, Textkontrast, Hover und Statusmeldungen im dunklen und hellen Design sowie bei hohem Kontrast.
- Der Publisher hat die SHA-512-Prüfsumme bestätigt und v2.0.565 auf GitHub veröffentlicht. Installer, Blockmap und Manifest liefern öffentlich HTTP 200. Das öffentliche Manifest entspricht dem Build. Die gebündelte CSS-Datei, der Renderer und die Versionshinweise entsprechen den geprüften Dateien. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-25 / 2.0.563

- Offizielle Quellen geprüft: [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models). Der aktuelle Modellabgleich und sein Regressionstest sind erfolgreich. Alle sechs offiziellen Modell-IDs stehen in der Modellauswahl.
- Lokal ist Codex CLI 0.166.0 global per npm installiert. Das stabile npm-Tag `latest` steht bei 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Änderungen an Terminalnavigation und Befehlsvervollständigung erfordern für diese Menüänderung keine Anpassungen an der Codex-Anbindung. Die JSON-Exec-Argumente, Sandbox, Reasoning, App-Server und Preload-IPC wurden im Quellcode geprüft. Die lokale CLI-Hilfe bestätigt die verwendeten Exec-Optionen.
- Der Renderer hat die Node-Syntaxprüfung bestanden. Ein isolierter Electron-Test hat das Dateimenü geöffnet und bestätigt, dass das Einstellungsuntermenü fehlt und auf „Automatisch speichern“ der Trenner und „Datei neu laden“ folgen. „Editor schließen“ ist weiterhin vorhanden.
- Der Publisher hat die SHA-512-Prüfsumme des Installers verifiziert und das Windows-Update veröffentlicht. Installer, Blockmap und Manifest liefern öffentlich HTTP 200. Das öffentliche Manifest entspricht dem lokalen Build. Renderer und Versionshinweise im Paket entsprechen den Quelldateien. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-25 / 2.0.562

- Offizielle Quellen geprüft: [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models). Der aktuelle Modellabgleich bestätigt alle sechs offiziellen Modell-IDs im Renderer.
- Global per npm installiert ist Codex CLI 0.166.0. Das stabile npm-Tag `latest` weist 0.172.0 aus. Das globale Installationsverzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Änderungen an Terminalnavigation, Befehlsvervollständigung und Code Mode erfordern für die Chatübergänge keine Anpassung an der Codex-Anbindung. JSON-Exec, Sandbox, Reasoning, App-Server und Preload-IPC im Quellcode und anhand der lokalen CLI-Hilfe geprüft.
- Node-Syntax und bestehende Chat-Tests bestanden. Der isolierte Electron-Test bestätigt Pfeilsichtbarkeit, Navigation über Übersicht und Verlauf, den neuen Chat, schnelle Wechsel, Eingabefokus, Entwurfswiederherstellung und reduzierte Bewegung.
- Windows-Installer gebaut und auf GitHub veröffentlicht. Der Installer stimmt per SHA-512 mit dem öffentlichen Manifest überein. Installer, Blockmap und Manifest liefern HTTP 200. Der gebündelte Renderer, das HTML und die Versionshinweise entsprechen den Quelldateien. Der optionale lokale Update-Hinweis wurde übersprungen, weil sein Ziel außerhalb des beschreibbaren Arbeitsbereichs liegt.

## 2026-11-25 / 2.0.561

- Geprüft wurden das offizielle [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), die [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), die [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und der [Modellkatalog](https://learn.chatgpt.com/docs/models). Der aktuelle Modellabgleich bestätigte alle sechs Codex-Modelle in der Modellauswahl.
- Lokal installiert ist Codex CLI 0.166.0 über npm. Das stabile npm-Tag `latest` weist 0.172.0 aus. Das npm-Installationsverzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Änderungen an `exec resume`, der optionalen Bedrock-Einrichtung und der Freigabeprüfung für App-Tools erfordern keine Anpassung für diese CSS-Änderung. `main.js`, `preload.js` und `renderer.js` sowie die Hilfe für `exec` und `app-server` geprüft. Die Node-Syntaxprüfung war erfolgreich.
- In Electron hat die aktive Zeilennummer in allen drei Designs eine vom Rest unterscheidbare Farbe ohne Textschatten. Die Prüfung bestätigte die Darstellung auf Zeile 1 und 2 sowie die Fehlerfarbe in der aktiven Zeile.
- Der Windows-Publisher hat die SHA-512-Prüfsumme bestätigt und v2.0.561 veröffentlicht. Die öffentliche GitHub-API bestätigte das Release und alle drei Dateien waren mit HTTP 200 erreichbar. Das öffentliche Update-Manifest entspricht der lokalen Datei. HTML, CSS und Versionshinweise im Paket entsprechen den Quelldateien. Der lokale Update-Hinweis wurde übersprungen, da sein Ziel außerhalb des beschreibbaren Arbeitsbereichs liegt.

## 2026-11-25 / 2.0.560

- Reviewed the official [Codex changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The live catalog check matched all six Codex model IDs in the renderer.
- Installed npm CLI: 0.166.0. Stable npm CLI: 0.172.0. The global npm prefix is outside the writable workspace. The latest release covers terminal thread links, command completion, and preview fixes. Reviewed the exec JSON and sandbox flags, reasoning configuration, preload IPC, and app-server wiring. The installed CLI confirms the relevant exec flags. This CSS change requires no Codex integration update.
- In isolated Electron, the working and completed activity labels changed color over the text and arrow and returned to their base color in the empty area to the right. Checked dark, light, and high-contrast themes.
- The Windows publisher validated the installer SHA-512 and published v2.0.560. All three public assets returned HTTP 200, the public manifest matched the local build, and the packaged HTML and release notes matched their sources. The optional local update hint was skipped because its destination is outside the writable workspace.

## 2026-11-25 / 2.0.558

- Reviewed the official [Codex changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The live check matched all six documented Codex model IDs against the renderer picker.
- The installed user-profile npm CLI is 0.166.0 and npm reports 0.172.0 as stable. The global npm installation directory is outside the writable workspace. The latest changelog covers terminal navigation, command completion and preview fixes. Reviewed exec JSON events, sandbox and reasoning flags, preload IPC and app-server wiring. The installed CLI's help confirms the model, sandbox and JSON flags. The update button typography requires no Codex integration changes.
- Renderer syntax passed. An isolated Electron run checked computed font size and label fit for seven update states, three window widths and three themes.
- The Windows publisher verified the installer SHA-512 and published v2.0.558. The three public assets returned HTTP 200, the public manifest matched the local build, and the packaged stylesheet and release notes matched their sources. The optional local update hint was skipped because its destination is outside the writable workspace.

## 2026-11-22 / 2.0.555

- Reviewed the official [Codex changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). All six official Codex model IDs match the renderer picker.
- Installed user-profile npm CLI: 0.166.0. Stable npm CLI: 0.171.0. The npm global prefix is outside the writable workspace, so the CLI upgrade was deferred. The changelog adds GPT-6.2 Astra and Sol, both already in the picker. Reviewed the exec flags, reasoning settings, preload IPC, and app-server wiring. The local CLI help confirms the model, sandbox, and JSON options. The update UI change requires no Codex integration change.
- Node syntax, update startup and service checks passed. An isolated Electron run confirmed label fit and the transition from waiting to install, the titlebar's ready indicator, and download progress across three window widths and all three themes.
- The legacy manual-install test fixture lacks `untitledFiles` and `saveAllFiles`. Its scenarios passed with those dependencies supplied in memory.
- The Windows publisher verified the installer SHA-512 and published v2.0.555. The installer, blockmap, and manifest are publicly accessible. The manifest matches the local build, and the packaged renderer, stylesheet, and release notes match the tested files. The optional local update hint was skipped because its destination is outside the writable workspace.

## 2026-11-22 / 2.0.553

- Reviewed the official [Codex changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models) during this update. The installed CLI is 0.166.0, and the stable npm tag is 0.171.0. The npm global prefix is outside the writable workspace. Reviewed the exec flags, reasoning settings, IPC and app-server wiring. The settings footer visual change requires no Codex integration changes.
- The installed CLI help confirms the exec flags. Node syntax and an isolated Electron run passed. The test includes a visible status footer, plus the header, sidebar, option and shortcut rows, search field, category selection and close button in all three themes.

- The publisher repeated and passed the live six-model catalog comparison before verifying the installer SHA-512 and publishing v2.0.553. Installer, blockmap and manifest returned HTTP 200 without authentication. The public manifest matched the built installer, and the packaged stylesheet and release notes matched the tested source. The optional local update hint was skipped because its destination is outside the writable workspace.

## 2026-11-22 / 2.0.552

- Reviewed the official [Codex changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The live comparison matched all six Codex model IDs with the renderer picker, including GPT-6.2 Astra and Sol.
- The installed user-profile npm CLI is 0.166.0 and the official stable npm tag is 0.171.0. The npm global prefix is outside the writable workspace. Reviewed the app's exec JSON and sandbox flags, model and reasoning settings, the preload IPC bridge and app-server wiring. The installed CLI help confirms the exec flags. The current CLI's TUI and permission-profile changes require no settings changes for this visual update.
- Node syntax checks and an isolated Electron run passed. Verified the shared background, removed dividers, shortcut rows, search field, category selection and close button in dark, light and high-contrast themes.

- The Windows publisher verified the installer SHA-512 and published v2.0.552. The optional local update hint was skipped because its destination is outside the writable workspace.

## 2026-11-22 / 2.0.548

- Reviewed the official [changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference) and [model catalog](https://learn.chatgpt.com/docs/models). The live model check matched the six published Codex models against the renderer picker. The additions in 0.171.0 include GPT-6.2 Sol and Astra, both already in the picker. Remote exec and TUI changes are outside this update.
- Codex CLI 0.166.0 is installed through npm in the user profile. The stable npm tag is 0.171.0. The global npm destination is outside the writable workspace. Reviewed the current exec settings, JSON parsing and app-server wiring across main, preload and renderer. Installed CLI help confirms the existing sandbox, model, JSON, config and app-server entry points. This typography change needs no CLI integration changes.
- Node syntax checks and an isolated Electron diagnostic passed. Verified live font changes in both themes, settings persistence after reload, preserved legacy code typography, and initial and live font updates in Mini-Chat.

- The older rename-migration test passed the renderer assertions but stopped in its unrelated profile-migration fixture because that VM does not provide process.env.
- The Windows publisher verified the installer SHA-512 and published v2.0.548. The installer, blockmap and manifest returned HTTP 200 without authentication. The public manifest matched the local build and the bundled typography files and release notes matched the tested source. The optional local update hint was skipped because its destination is outside the writable workspace.

## 2026-11-22 / 2.0.545

- Reviewed the official [changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference) and [model catalog](https://learn.chatgpt.com/docs/models). The live model check matched all six published Codex model IDs against the renderer picker, including GPT-6.2 Astra and Sol.
- The user-profile npm installation reports Codex CLI 0.166.0. The stable npm tag reports 0.171.0. The active npm installation is outside the writable workspace. Reviewed the JSON exec arguments, model and reasoning settings and app-server IPC across main, preload and renderer. The installed CLI help confirms the flags used by the app. The shortcut styling change needs no integration changes.
- Node syntax and a focused Electron diagnostic passed. Tested hover colors for the shortcut rows, keycaps and global shortcut in light and dark themes, editing focus and the hover effect in a separate settings category.
- The Windows publisher verified the installer SHA-512 and published v2.0.545. The three public assets returned HTTP 200, the public manifest matches the local build and the packed settings files and release notes match the tested sources. The optional local update hint was skipped because its destination is outside the writable workspace.


## 2026-11-22 / 2.0.542

- Reviewed the official [changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). All six official model IDs passed the live comparison against the app picker.
- CLI installed through npm in the user profile is 0.166.0. The stable npm tag is 0.171.0. Reviewed the JSON exec flags, app-server integration, preload bridge, and model settings. The installed CLI help confirms the flags used by the app. The theme change needs no CLI integration update. The user npm installation is outside the writable workspace.
- Node syntax, model freshness and collaboration checks passed. An isolated Electron run verified light and dark OS changes in System mode, manual theme choices, high contrast, editor syntax, explorer and chat colors, the borderless composer and active send button, and the light update card.
- Published v2.0.542 after verifying the installer SHA-512. The installer, blockmap and manifest returned HTTP 200 without authentication. The public manifest matched the local build, and the packaged application files matched the verified sources. The optional local update hint was skipped because its destination is outside the writable workspace.

## 2026-11-22 / 2.0.541

- Reviewed the official [changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). All six live catalog IDs are present in the renderer. Codex CLI 0.171.0 adds GPT-6.2 Sol and Astra to its catalog. Both are already in the app picker.
- The user npm installation reports Codex CLI 0.166.0. The npm stable tag is 0.171.0. Reviewed the JSON exec arguments, app-server and preload IPC, and model and reasoning settings. The installed CLI help confirms the existing model, JSON, sandbox and config flags. The settings UI change requires no CLI integration change. The CLI upgrade was deferred because the user npm installation is outside the writable workspace.
- Node syntax, model freshness and collaboration checks passed. An isolated run with Electron 33.4.11 verified borderless focus and navigation, anchored theme-colored option lists, mouse and keyboard selection with persistence, Escape, the narrow layout, and backdrop dismissal with focus restoration.
- The publisher verified the installer SHA-512 and published v2.0.541. The installer, blockmap and manifest all returned HTTP 200 without authentication. The public manifest matched the local build and the bundled preferences files and release notes matched the verified sources. The optional AppData update hint was skipped because its destination is outside the writable workspace.

## 2026-11-22 / 2.0.539

- Reviewed the official [Codex changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The live catalog check matched all six official model IDs in the renderer picker.
- Installed user npm CLI: 0.166.0. Current stable npm tag: 0.171.0. Reviewed the exec, reasoning, permissions, and app-server integration in main, preload, and renderer. The disclosure indicator uses no Codex integration changes. The external user npm installation is outside the writable workspace.
- Node syntax, collaboration, and model freshness regressions passed. Isolated Electron verified intermediate opacity in both directions, fixed icon position, quick reversal, and immediate changes with reduced motion.
- The publisher verified the installer SHA-512 and published v2.0.539. All three public release assets returned HTTP 200 and the public manifest matched the local build. The bundled scripts, CSS, and release notes matched the verified source. The optional AppData update hint was skipped because its destination is outside the writable workspace.

## 2026-11-22 / 2.0.535

- Reviewed the official [changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The live catalog check matched all six official model IDs in the renderer picker.
- Installed npm CLI: 0.166.0. Stable npm tag: 0.171.0. Reviewed the JSON exec and app-server integration, preload IPC bridge, and model and reasoning settings. The installed CLI help confirms the existing JSON, sandbox, config and model flags. The dialog change requires no Codex integration changes. The CLI installation is outside the writable workspace, so its upgrade was deferred.
- Node syntax and collaboration tests passed. Isolated Electron verified the half-turn on hover, the return rotation, animated close with a mouse click during a pending project action, and immediate close with reduced motion.
- Published v2.0.535 after the installer SHA-512 check. The public installer and blockmap returned HTTP 200, and the public update manifest matched the local build. The packaged dialog code, stylesheet and release notes matched the tested sources. The local AppData update hint was skipped under workspace-only write permissions.

## 2026-11-22 / 2.0.534

- Reviewed the official [changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The live catalog check matched all six official model IDs in the renderer picker.
- The user npm installation reports Codex CLI 0.166.0 and the stable npm tag is 0.171.0. Reviewed the updated model and reasoning guidance against the JSON exec arguments in main.js, the preload IPC bridge, and renderer settings. The existing CLI help confirms the exec flags in use. The dialog change needs no Codex integration change. The CLI upgrade was deferred because the user npm installation is outside the writable workspace.
- Node syntax and collaboration regressions passed. Isolated Electron verified clicks in the card padding, a drag ending on the backdrop, animated backdrop dismissal, immediate dismissal with reduced motion, the modeless joined chat, and the close button.
- The publisher verified the installer SHA-512 and published v2.0.534. All three public release assets returned HTTP 200, and the public manifest matched the local build. The packaged renderer script matches the tested source. The local AppData update hint was skipped under workspace-only write permissions.

## 2026-11-22 / 2.0.533

- Reviewed the official [Codex changelog](https://learn.chatgpt.com/docs/changelog), [CLI reference](https://learn.chatgpt.com/docs/cli/reference), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The live catalog check matched all six official model IDs in the renderer picker.
- Installed CLI: 0.166.0 via the user npm installation. Latest stable npm tag: 0.171.0. Reviewed the newer terminal and permission behavior against the local JSON exec, reasoning and sandbox arguments and the app-server bridge in main, preload and renderer. The UI change needs no Codex integration change. Installed exec help confirms the flags in use. The external npm installation is outside the writable workspace, so its upgrade was deferred.
- Node syntax and collaboration regressions passed. An isolated Electron run verified the new title, borderless field focus, text-only help hover, brighter project actions, steady dialog dimensions, and the modeless chat and narrow layout.
- The publisher verified the installer SHA-512 and published v2.0.533. The installer, blockmap and manifest all returned HTTP 200 without authentication. The public manifest matches the local build. The optional local AppData update hint was skipped under workspace-only write permissions.

## 2026-11-22 / 2.0.525

- Reviewed the live [Codex changelog](https://learn.chatgpt.com/docs/changelog), [CLI documentation](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [official model catalog](https://learn.chatgpt.com/docs/models). The freshness check matched all six models in the picker: `gpt-6.2-astra`, `gpt-6.2-sol`, `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6.1-terra`, and `gpt-6-luna`.
- Installed PATH CLI: 0.166.0. Latest stable npm release: 0.171.0. Reviewed the newer workspace and exec options, supported models and reasoning, sandbox settings, JSON execution and app-server integration in main, preload and renderer. The installed CLI still accepts the local exec flags used by the app. The menu update needs no integration change. The npm installation lives outside the writable workspace, so the update installer does not upgrade it.
- Node syntax, model freshness, collaboration, editor suggestion and updater regression checks passed. Isolated Electron verified a 760-pixel-wide title bar, borderless menus, keyboard navigation, opening and saving files and workspaces, untitled text documents, editing multiple matches, moving lines, replacing project text, Emmet expansion, running JavaScript, word wrap and a browser window opening a local page without the editor preload. The older standalone editor context-menu fixture has a stale source boundary and passed with that boundary adjusted in memory.
- The Windows publisher verified the installer SHA-512 and published v2.0.525. An unauthenticated check confirmed the release and HTTP 200 for the installer, blockmap and update manifest, with the public manifest matching the local build. The packed app includes the verified source and the Emmet dependency. The optional local AppData marker was skipped under workspace-only write permissions.

## 2026-11-22 / 2.0.524

- Reviewed the current official [Codex changelog](https://learn.chatgpt.com/docs/changelog), [CLI documentation](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The live model check matched all six official IDs against the renderer picker.
- Installed npm CLI: 0.166.0. Current stable npm tag: 0.171.0. Reviewed the GPT-6.2 catalog additions, TUI workspace changes and optional remote exec. Inspected the local exec, JSON events, sandbox, reasoning and app-server integration in `main.js`, `preload.js` and `renderer.js`. Verified the installed local exec flags with `codex exec --help`. The send button transition requires no integration change. The global npm installation is outside the writable workspace and remains on 0.166.0.
- Node syntax and the model freshness regression passed. Isolated Electron verified intermediate icon opacity and button color, a quick reversal, fixed geometry, immediate action labels and both app and system reduced motion. The existing prompt queue regression fixture omits `updateSendButton` (expected 29 completed jobs, got 0). It passed with that dependency stubbed in memory. The UI change edits only CSS in `index.html`.
- The publisher verified the installer SHA-512 and published v2.0.524. The unauthenticated GitHub API confirmed the installer, blockmap and update manifest.

## 2026-11-22 / 2.0.523

- Reviewed the current official [Codex changelog](https://learn.chatgpt.com/docs/changelog), [CLI documentation](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The release check matched all six official model IDs against the renderer picker.
- Installed npm CLI: 0.166.0. Current stable npm tag: 0.171.0. Reviewed the new GPT-6.2 catalog entries, terminal workspace and optional remote exec. Verified the installed local exec flags with `codex exec --help` and reviewed the `main.js`, `preload.js` and `renderer.js` integration. The popover retains its three selectable reasoning levels and existing CLI configuration. Deferred the global CLI upgrade because the active npm installation is outside the writable workspace. No live model request was sent.
- Node syntax check and an isolated Electron diagnostic passed. Verified the popover layout and colors, the model picker, Fast toggle, keyboard selection, reset and Escape closing animation. Visually inspected the rendered popover screenshot.
- The publisher verified the installer SHA-512 and published v2.0.523. Confirmed the installer, blockmap and update manifest through the public GitHub API.

## 2026-11-22 / 2.0.522

- Reviewed the current official [Codex changelog](https://developers.openai.com/codex/changelog), [CLI documentation](https://developers.openai.com/codex/cli), [configuration reference](https://developers.openai.com/codex/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The official freshness check matched all six model IDs against the renderer picker, including GPT-6.2 Sol and Astra.
- Installed npm CLI: 0.166.0. Current stable npm tag: 0.171.0. The newer CLI adds GPT-6.2 catalog entries already in the picker, TUI changes and an optional remote exec flag. Reviewed the existing local exec JSON, sandbox, reasoning overrides, app-server bridge, and preload calls. Verified the installed CLI exec help. Deferred the global npm upgrade because the active installation is outside the writable workspace.
- Node syntax and an isolated Electron check passed for the four rendered icons, the Planmodus action and menu closure. This release changes the add-menu icons.
- The publisher validated the installer SHA-512 and published v2.0.522. The public GitHub API confirmed the installer, blockmap, and update manifest.

## 2026-11-01 / 2.0.497
- Fresh official OpenAI Docs reviewed: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (official redirects followed). Reviewed 0.166.0 Terra catalogs, permission preservation, app-server lifecycle fixes and model-dependent service tiers. Installed npm CLI at AppData/Roaming/npm and latest stable npm tag both 0.166.0. Exec help verified. Inspected main.js exec JSON/sandbox/reasoning/service tier/app-server, preload and renderer integration. No required compatible integration change for this visual update; unrelated TUI features deferred, user settings preserved.
- Redesigned collaboration dialog with numbered setup, violet accents, chat surface, prominent actions, animated emblem, shimmer, light line, status pulse and join spinner. Hover preserves vertical positions; reduced motion respected.
- Node syntax, project-chat and collaboration regressions pass. Fresh bounded Electron diagnostic passes desktop/mobile overflow, borderless surface, steps, Git actions, join and loading reset. Desktop screenshot inspected with entrance animations disabled for capture.
## 2026-11-01 / 2.0.495
- Publication succeeded: publisher validated installer SHA512 and uploaded installer, latest.yml and blockmap. Public release independently verified through unauthenticated GitHub API with all three assets.
- Fresh official OpenAI Docs changelog, CLI and configuration reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 Terra catalogs, permission preservation, app-server lifecycle fixes and model/client-dependent reasoning. Inspected main.js exec JSON/sandbox/service_tier/app-server and preload/renderer bridges. No compatible integration change required for this CSS update; unrelated TUI features deferred, user settings preserved.
- Installed npm PATH CLI and fresh npm dist-tags stable both 0.166.0; actual exec help verified, no upgrade needed.
- Added staggered dialog entrance, expanding-help content entrance, rotating disclosure arrows and close icon, button hover/press and input focus transitions. Reduced-motion override included. Existing collaboration and project-chat tests passed. No visual runtime verification performed. German release notes saved as UTF-8.

## 2026-10-31 - App-Version 2.0.471
- OpenAI Docs freshly read: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (official redirects followed).
- Installed npm PATH CLI and npm stable latest: 0.166.0. No upgrade needed. Reviewed transcript selection, Terra catalogs, queue resume, network doctor, permission preservation, app-server lifecycle and reasoning accounting fixes. TUI/experimental adoption deferred; no integration change required for update polling.
- Inspected main.js exec JSON/sandbox/reasoning/service tier and app-server integration, preload.js IPC and renderer.js. Installed exec/app-server help succeeded. User models and settings preserved; no model request or account RPC performed. Installer does not upgrade the external CLI.
- Verification: Node syntax checks for main.js, renderer.js and update-service.js; update-service regressions including silent background checks and retained offline notices; actual scheduler extracted into VM verifies immediate check, 10000ms polling, focus throttle and automatic-check preference. Existing button label and highlight already follow available/ready states.

- Release verification: Publish-Update.ps1 completed with installer SHA512 validation. Public unauthenticated GitHub API confirms v2.0.471 draft=false and all three assets; installer HEAD returns HTTP 200. Installed GUI restart not performed.

## 2026-10-31 - App-Version 2.0.466
- OpenAI Docs checked: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed).
- Installed npm CLI: 0.166.0; fresh npm dist-tags latest: 0.166.0. No upgrade required. Reviewed current CLI and configuration guidance; existing JSON exec, images, reasoning, sandbox and app-server integration retained. User models, login and configuration preserved. No experimental features enabled.
- Fixed stale reference to removed preparingUpdate state in main.js. The update service owns preparation; installingUpdate remains the installation guard. codex:check returns concrete startup errors; renderer retries recognition before rejecting a new request and avoids misleading installation advice for internal failures.
- Verified: main.js and renderer.js syntax; two fresh VM contexts run the actual startup handler against installed CLI; update installation guard and startup errors; update-service regression; actual CLI image argument parsing. No model request made. Release publication and installed restart verification recorded below after completion.

# Codex-Pruefung

## 2026-10-28 - App-Version 2.0.408
- Minimap background now fades continuously from alpha .92 at the top to zero at the bottom across the full editor height.
- Fresh official CLI and configuration reference read following redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog blocked by web content-size limit; redirected Markdown fallback returned 404. Full changelog verification unavailable.
- Installed npm PATH CLI 0.164.0, fresh npm stable 0.165.0. Installation at AppData/Roaming/npm outside writable workspace; upgrade deferred due filesystem policy. Installer does not upgrade CLI.
- Reviewed main exec JSON/sandbox/reasoning/service tier and app-server integration, preload bridge and renderer. Installed exec/app-server help verified. No required compatible integration change established for this CSS update; user settings preserved.
- Node syntax checks main/renderer/preload passed. Hidden Electron diagnostic exited without producing its result; visual verification unavailable. Gradient source and release notes checked before build.

## 2026-10-28 - App-Version 2.0.407
- OpenAI Docs skill used. Fresh official sources: https://developers.openai.com/codex/changelog (web size limit; Node fetch HTTP 200, redirect to https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed).
- Installed npm PATH CLI: 0.164.0; fresh npm dist-tags latest: 0.165.0. Global upgrade cannot be performed under the workspace-only write permissions (installation is in AppData/Roaming/npm). Deferred and reported; app installer does not upgrade the CLI.
- Reviewed 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached thread forks and reasoning changes. No required compatible integration change for this CSS hover fix. Experimental API adoption deferred; custom models and user configuration preserved. Inspected main.js exec JSON/sandbox/reasoning/app-server, preload bridge and renderer; installed exec help succeeds.
- Plan icon and close icon now crossfade with a subtle scale over 180ms; tooltip opacity over 150ms. Fixed button geometry and existing click handler retained. System and app reduced-motion preferences respected. Renderer syntax, HTML/CSS parser and release-notes validation pass. No visual GUI verification performed.

## 2026-10-27 - App-Version 2.0.335
- OpenAI Docs skill used. Fresh official sources: https://developers.openai.com/codex/changelog (web size limit; Node fetch HTTP 200, redirected to https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed). Reviewed 0.164.0 presets, inline model/permissions and image previews. No required integration change for this CSS update; TUI additions deferred.
- Installed PATH CLI: 0.164.0; fresh npm dist-tags latest: 0.164.0. No upgrade required. Inspected main.js exec JSON, reasoning/sandbox and app-server, preload bridge and renderer settings. Installed exec help confirms JSONL support. User configuration preserved.
- Replaced final grey editor selection override with yellow #f5d85c and dark #171717 text, including text-fill override. Source cascade and release-notes validation passed. No visual GUI check performed.


## 2026-10-27 - App-Version 2.0.330
- OpenAI Docs skill used. Fresh official CLI and configuration reference opened at https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference with redirects followed. Changelog web retrieval exceeded size limit; Node fetch of https://developers.openai.com/codex/changelog succeeded (HTTP 200, https://learn.chatgpt.com/docs/changelog). Reviewed stable 0.164.0 presets, inline settings, compaction/resume fixes and Windows proxy authentication.
- Installed npm PATH CLI: 0.164.0. Fresh npm dist-tags latest: 0.164.0. No upgrade required. Inspected main.js exec JSON/sandbox/reasoning and app-server integration, preload bridge and renderer. Installed exec help succeeds. No compatible integration change required for this local editor feature; experimental and TUI features deferred, user configuration preserved.
- Added local missing-equals HTML attribute diagnostics and a green clickable correction below the current red error line. No remote/model request. Only deterministic missing-equals corrections are offered; other syntax diagnostics retain their existing behavior.
- Verification: Node syntax check, editor assistance regression and HTML attribute regression pass (multiple attributes, line offsets, void tags, comments, raw text and valid quoted values). Electron executable exits with status 1 before startup without stderr even for --version; visual GUI verification unavailable.
- Publish-Update.ps1 completed successfully: installer build, SHA-512 verification, installer/manifest/blockmap upload and public v2.0.330 release.

## 2026-10-27 - App-Version 2.0.328
- OpenAI Docs applied. Official CLI and configuration reference freshly opened at https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed). Changelog web retrieval exceeded size limit; Node fetch succeeded with HTTP 200 at https://learn.chatgpt.com/docs/changelog. Reviewed stable 0.164.0 presets, inline settings, resume/compaction fixes and Windows proxy authentication.
- Installed PATH CLI: 0.164.0; fresh npm dist-tags latest: 0.164.0. No upgrade needed. Inspected main.js exec JSON/sandbox/reasoning and app-server integration, preload bridge and renderer. Installed exec help confirms JSON support. No required integration change for this CSS update; experimental/TUI features deferred, user configuration preserved. No model call or account RPC executed.
- UI: dark borderless Codex selection button, Segoe UI 13px/600, 9px corner radius, preserved two-star SVG at 16px, hover/active and keyboard focus retained. No behavior change.
- Verification: source checks and release-notes JSON validation. Isolated Electron diagnostic exited with status 1 before script startup without stderr. No visual GUI verification claimed. Temporary diagnostic removed.
- Publish-Update.ps1 completed successfully: installer build, SHA-512 verification, all three uploads and release publication. Initial Node inline source check failed due to PowerShell argument quoting; corrected PowerShell source and UTF-8 validation passed.

## 2026-10-27 - App-Version 2.0.327
- OpenAI Docs skill applied. Fresh official sources fetched: https://developers.openai.com/codex/changelog (web size limit; Node fetch HTTP 200, redirected to https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (HTTP 200; official redirects followed).
- Installed PATH CLI and fresh npm stable: 0.164.0. No upgrade needed. Reviewed 0.164.0 presets, inline settings, compaction/resume fixes and Windows proxy authentication. Inspected main.js exec/app-server integration, preload bridge and renderer settings; installed exec help confirms JSON, sandbox, images, ephemeral and configuration flags. User models/settings preserved; TUI and experimental additions deferred. iPad uses the existing PC Codex integration and login.
- Added an opt-in authenticated LAN browser transport, per-start access links, same-origin RPC checks, explicit channel/static asset allowlists, streaming output, stop/revocation and touch navigation with keyboard viewport resizing. No listener at startup. PC must remain running; HTTP requires a trusted LAN. Paired clients have PC file and command authority. OS dialogs, login, updates, Discord and desktop actions remain on PC. Chats/settings remain browser-local.
- Node syntax and transport integration passed: unauthorized access, pairing, origin rejection, channel allowlist, generated preload VM, typed image bytes, event stream, stop and token/session rotation. Browser GUI diagnostic could not launch: project Electron exits with status 1 before script startup, without stderr, including a no-sandbox diagnostic retry. No visual GUI or physical iPad/Safari verification claimed. Browser diagnostic retained in tests/ipad-browser.cjs. Version 2.0.326 build was interrupted before confirmed publication after source review found the desktop grid needed an explicit flex override in tablet mode; v2.0.327 includes that fix.
- Publish-Update.ps1 completed: Windows installer build, SHA-512 manifest check, three asset uploads and publication succeeded. Packaged iPad files match verified source. Fresh unauthenticated GitHub API and HEAD requests verify the public stable release and all three downloads (installer, latest.yml, blockmap).

## 2026-10-24 - App-Version 2.0.197

- Frisch geprueft: globale npm-CLI C:\Users\julia\AppData\Roaming\npm\codex.cmd, installiert 0.164.0; npm.cmd view @openai/codex dist-tags --json: latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference; Weiterleitungen zu https://learn.chatgpt.com/docs/changelog, /docs/codex/cli und /docs/config-file/config-reference. Changelog-Webtool scheiterte am Groessenlimit, Markdown-Abruf mit 404; HTML am Weiterleitungsziel erfolgreich gelesen.
- Relevant in 0.164.0: TUI-Presets, Inline-Modell-/Berechtigungswahl, Terminal-Bildvorschau sowie Windows-Proxy- und Kompaktierungsfixes. Keine erforderliche Aenderung fuer die bestehende exec-Integration festgestellt. Zusaetzliche modellabhaengige Reasoning-Stufen ohne gezielte Modellpruefung vertagt; Benutzerkonfiguration und eigene Modelle bleiben erhalten.
- main.js, preload.js und renderer.js geprueft: exec --json, stdin nach --, --image, Sandbox-/Reasoning-Validierung, Ereignisse und app-server-stdio. exec --help und app-server --help erfolgreich. Kein echter Modellaufruf oder Konto-RPC; Protokoll statisch geprueft. Installer aktualisiert die externe CLI nicht.
- UI: X-Schriftzeichen durch symmetrisches 16px-SVG ersetzt; Schliessen-Button explizit mit Flexbox horizontal und vertikal zentriert.
- Verifikation: Original-CSS und Neuigkeiten-Dialog in Electron/Chromium bei 800 und 360px Fensterbreite; Mittelpunktabweichung auf beiden Achsen 0px. PNG visuell geprueft. Klick auf SVG-Pfad schliesst den Dialog (Reduced Motion). Testfixture nach Clone-/Animations- und Syntaxfehlern korrigiert, abschliessender Lauf erfolgreich. Keine Codex-Funktionsaenderung.

## 2026-10-23 - App-Version 2.0.191

- Frisch geprueft: globale npm-Installation C:\Users\julia\AppData\Roaming\npm\codex.cmd; codex.cmd --version: 0.164.0; npm.cmd view @openai/codex dist-tags --json: latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen erneut gelesen und Weiterleitungen verfolgt: https://developers.openai.com/codex/changelog -> https://learn.chatgpt.com/docs/changelog; https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli; https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference.
- Relevant: GPT-5.5 ist bei ChatGPT-Anmeldung zurueckgezogen; vorhandene Modellauswahl enthaelt GPT-6.1 Sol und keinen GPT-5.5-Eintrag. Composer Predictions und Ultrafast sind client-/planabhaengig. Weitere Reasoning-Stufen bleiben ohne gezielte Modell-/Clientpruefung vertagt. Sandbox-Modi und model_reasoning_effort bleiben dokumentiert; keine erforderliche kompatible Integrationsaenderung festgestellt. Benutzerwerte, eigene Modelle und globale Konfiguration unveraendert.
- main.js, preload.js und renderer.js erneut geprueft: externe CLI, exec --json, stdin, Bilder, Sandbox-/Reasoning-Validierung, JSON-Ereignisse und app-server-Kontoanbindung. codex.cmd exec --help und codex.cmd app-server --help erfolgreich; verwendete Flags und stdio verfuegbar. Kein echter Modellaufruf oder Konto-RPC; Ereignisse und Kontoprotokoll nur statisch geprueft. Installer aktualisiert die externe CLI nicht.
- UI: ausdruecklich gewuenschte Composer-Aussenlinie bleibt sichtbar, mit 12 Prozent Weiss normal und 28 Prozent bei Fokus, 16px Rundung und 220ms Uebergang; bisheriger aeusserer Fokusring entfernt, Schatten abgeschwaecht. Fokusregel jetzt auch im leeren Chat gleich spezifisch. Keine Codex-Funktionsaenderung und daher keine entsprechende Verbesserung in den Release Notes behauptet.
- Verifikation: isolierte Fixture mit Original-Composer-HTML und Original-CSS in echtem Electron/Chromium; berechnete Kontur, Rundung, Schatten und Uebergang fuer leeren/bestehenden Chat mit/ohne Fokus bestaetigt, kein horizontaler Ueberlauf bei 344px Chatbreite. Reduced-Motion per Chromium-Protokoll bestaetigt. PNG visuell geprueft; Exitcode 0.
## 2026-10-23 - App-Version 2.0.190

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API ohne Anmeldung bestaetigt draft=false und alle drei Assets (Installer, latest.yml, Blockmap).

- Frisch geprueft: globale npm-Installation C:\Users\julia\AppData\Roaming\npm\codex.cmd; installierte CLI 0.164.0, npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen erneut abgerufen und Weiterleitungen verfolgt: https://developers.openai.com/codex/changelog -> https://learn.chatgpt.com/docs/changelog, https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli, https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference.
- Relevant: GPT-5.5-Rueckzug bei ChatGPT-Anmeldung; vorhandene Auswahl bietet GPT-6.1 Sol und keinen GPT-5.5-Eintrag. Composer Predictions und Ultrafast sind client-/planabhaengig. Weitere Reasoning-Stufen ohne gezielte Modellpruefung vertagt. Keine notwendige kompatible Integrationsaenderung festgestellt; gespeicherte Modelle, Einstellungen und globale Benutzerkonfiguration unveraendert.
- main.js, preload.js und renderer.js geprueft: externe CLI aus PATH, exec --json, stdin, Bilder, Sandbox/Reasoning und app-server-Kontoanbindung. codex.cmd exec --help und app-server --help erfolgreich; verwendete Flags und stdio vorhanden. JSON-Ereignisse und Konto-RPC nur statisch geprueft, kein echter Modellaufruf. Installer aktualisiert die externe CLI nicht.
- UI: Dateien-/Suche-Navigation als zwei dauerhafte, rahmenlose Cards mit 12px-Rundung, hellerer aktiver Ansicht, dezentem Hover und erhaltenem Tastaturfokus. Keine Codex-Funktionsaenderung, daher keine entsprechende Verbesserung in Release Notes behauptet.
- Verifikation: isolierte Fixture mit Original-CSS, Original-Icons und originaler showSide-Funktion in echtem Electron/Chromium. Bei 180, 236 und 320px Seitenleistenbreite keine abgeschnittenen Beschriftungen; 0px-Rahmen und kein Schatten. Wechsel Dateien/Suche, Panel-Sichtbarkeit, ARIA-Zustaende und Suchfeldfokus erfolgreich. CSS-Hover per Chromium-Protokoll und 2px focus-visible-Outline bestaetigt. PNG visuell geprueft. Test-Harness anfangs mit falschem Electron-Import gestartet; korrigierter Lauf erfolgreich, Exitcode 0.


## 2026-10-23 - App-Version 2.0.188

- Release-Verifikation: Publish-Update.ps1 erfolgreich samt SHA512-Abgleich; oeffentliche GitHub-API ohne Anmeldung bestaetigt draft=false und alle drei Dateien (Installer, latest.yml, Blockmap).

- Frisch geprueft: globale npm-Installation unter C:\Users\julia\AppData\Roaming\npm\codex.cmd; installierte CLI 0.164.0, npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen erneut abgerufen, Weiterleitungen verfolgt: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli und https://learn.chatgpt.com/docs/config-file/config-reference.
- Relevant: GPT-5.5-Rueckzug bei ChatGPT-Anmeldung; vorhandene Auswahl bietet GPT-6.1 Sol und keinen GPT-5.5-Eintrag. Composer Predictions sind client-/planabhaengig; weitere Reasoning-Stufen modell-/clientabhaengig und ohne gezielte Modellpruefung vertagt. Keine erforderliche kompatible Integrationsaenderung festgestellt, keine Benutzerwerte oder globale Konfiguration geaendert.
- main.js, preload.js und renderer.js erneut geprueft: externe CLI aus PATH, exec --json, stdin, Bilder, Sandbox und Reasoning sowie app-server-Kontoanbindung. exec --help und app-server --help erfolgreich, genutzte Optionen und stdio-Transport verfuegbar. JSON-Ereignisse und Konto-Protokoll nur statisch geprueft; kein echter Modellaufruf oder Konto-RPC. Installer aktualisiert die externe CLI nicht.
- UI: Neuigkeiten-Schliessen-Button anfangs blau (#08a6d3), beim Hover weiss; Glow auf eine dezente Schicht reduziert (10px/15% blau, 12px/19% weiss).
- Verifikation: Original-CSS, Dialog und whats-new.js in echtem Electron/Chromium mit simulierten Release-Notes. Bei 800px und 360px Fensterbreite jeweils Blau, Weiss beim erzwungenen CSS-Hover und Rueckkehr zu Blau bestaetigt; Fokus bleibt anfangs auf Dialog, Kartenrahmen 0px, kein horizontaler Ueberlauf. GPU-Cache meldet Zugriffsfehler; Rendering und Pruefungen erfolgreich, Exitcode 0. Keine Codex-Funktionsaenderung, daher keine entsprechende Verbesserung in Release Notes behauptet.

## 2026-10-23 - App-Version 2.0.187

- Erneut geprueft: globale npm-Installation C:\Users\julia\AppData\Roaming\npm\codex.cmd, codex-cli 0.164.0; npm.cmd view @openai/codex dist-tags --json nennt latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch gelesen: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli und https://learn.chatgpt.com/docs/config-file/config-reference (Weiterleitungen von developers.openai.com).
- Relevant: GPT-5.5-Rueckzug fuer ChatGPT-Anmeldung; vorhandene Auswahl bietet GPT-6.1 Sol und keinen GPT-5.5-Eintrag. Composer Predictions und Ultrafast sind client-/planabhaengig. Weitere Reasoning-Stufen haengen von Modell und Client ab und werden ohne gezielte Modellpruefung nicht pauschal aktiviert. Keine gespeicherten Einstellungen oder globale Konfiguration geaendert.
- main.js, preload.js und renderer.js erneut geprueft: externe CLI aus PATH, exec --json, stdin, Bilder, Sandbox, Reasoning und app-server-Kontoanbindung. codex.cmd exec --help und codex.cmd app-server --help erfolgreich; verwendete Optionen und stdio weiterhin verfuegbar. Keine erforderliche Integrationsaenderung festgestellt. Keine echten Modellaufrufe oder Konto-RPCs ausgefuehrt; JSON-Ereignisse nur statisch geprueft. Installer aktualisiert die externe CLI nicht.
- UI: gemeinsame rahmenlose Aussenkante fuer 19 Karten-/Menue-/Hinweisflaechen, insbesondere Datei-Kontextmenue. Dauerhafte Gestaltungsvorgabe in AGENTS.md ergaenzt.
- Verifikation: isolierte Fixtures mit Original-CSS in echtem Electron/Chromium bestaetigen an allen vier Seiten 0px fuer alle 19 Flaechentypen. Eingabefeld behaelt 1px-Rahmen; CSS-Regel fuer Tastatur-Fokus am Neuigkeiten-Button weiter vorhanden. Kontextmenue-PNG visuell geprueft. Keine Verhaltens- oder Codex-Aenderung, daher keine Codex-Verbesserung in Release Notes behauptet.

## 2026-10-23 - App-Version 2.0.186

- Frisch geprueft: installierte globale npm-CLI unter C:\Users\julia\AppData\Roaming\npm\codex.cmd meldet codex-cli 0.164.0. npm.cmd view @openai/codex dist-tags --json nennt latest 0.164.0; kein Upgrade erforderlich.
- Offizielle Quellen erneut abgerufen und gelesen: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference (Weiterleitungen von developers.openai.com verfolgt).
- Relevant: GPT-5.5 ist fuer ChatGPT-Anmeldung zurueckgezogen; die App bietet GPT-6.1 Sol bereits an und enthaelt keinen GPT-5.5-Auswahleintrag. Ultrafast und Composer Predictions sind client-/planabhaengig und werden fuer diesen Schriftfix nicht aktiviert. Weitere Reasoning-Stufen nur nach gezielter Modellpruefung; bestehende Benutzerwerte unveraendert.
- main.js, preload.js und renderer.js geprueft: externe CLI, exec --json, stdin, Bilder, Sandbox/Reasoning und app-server-Kontoanbindung. codex.cmd exec --help sowie codex.cmd app-server --help erfolgreich; verwendete Optionen und stdio-Transport verfuegbar. Keine notwendige Integrationsanpassung festgestellt. Kein echter Modellaufruf und keine Konto-RPC-Pruefung; JSON-Ereignisse nur statisch geprueft. Installer aktualisiert die separat installierte CLI nicht.
- UI-Aenderung: Segoe UI im Neuigkeiten-Dialog; Fliesstext 16px/20px, Abschnittsueberschriften 16px/600 in Grossbuchstaben, Titel 20px/600, Datum 16px und normale Laufweite; aeussere Kartenumrandung entfernt. Schriftbild an Vorlage angenaehert, keine identische Originalschrift behauptet.
- Verifikation in echtem Electron/Chromium mit isoliertem Original-Dialog, Original-CSS und whats-new.js sowie simulierten Release-Notes: berechnete Schriftwerte und 0px-Rahmen bestaetigt; kein horizontaler Ueberlauf bei Fensterbreiten 800 und 360px; Startfokus weiterhin auf Dialog. Beide PNG-Vorschauen visuell geprueft (Animation nur fuer die Aufnahme abgeschaltet). Keine Codex-Funktionsaenderung, daher keine Codex-Verbesserung in Release Notes behauptet.
- Release-Verifikation 2.0.186: Publish-Update.ps1 erfolgreich, SHA512-Abgleich erfolgreich; oeffentlicher GitHub-API-Abruf ohne Anmeldung bestaetigt draft=false und alle drei Release-Dateien.

## 2026-10-23 - App-Version 2.0.185

- Erneut geprueft: `codex.cmd --version` liefert `codex-cli 0.164.0`; `npm.cmd view @openai/codex dist-tags --json` nennt `latest: 0.164.0`. Globale npm-Installation unter `C:\Users\julia\AppData\Roaming\npm\codex.cmd`; kein Upgrade erforderlich.
- Aktuelle offizielle Quellen gelesen (Weiterleitungen verfolgt): https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli und https://learn.chatgpt.com/docs/config-file/config-reference.
- Changelog: GPT-5.5 ist fuer ChatGPT-Anmeldung zurueckgezogen; die vorhandene Modellauswahl in `renderer.js` enthaelt dieses Modell nicht und bietet GPT-6.1 Sol bereits an. Keine automatische Aenderung gespeicherter oder eigener Modelle. Ultrafast ist planabhaengig und wird nicht pauschal aktiviert.
- `main.js`, `preload.js` und `renderer.js` geprueft: externe CLI aus PATH, `exec --json`, stdin, Bilder, Sandbox-Modi, Reasoning low/medium/high und app-server-Kontoabfragen. `codex.cmd exec --help` sowie `codex.cmd app-server --help` erfolgreich; verwendete CLI-Optionen weiterhin verfuegbar. Referenz nennt modellabhaengige weitere Reasoning-Stufen; deren Freischaltung ohne gezielte Modellpruefung bewusst vertagt. Kein erkennbarer notwendiger Integrationswechsel fuer diesen Dialogfix.
- Keine globale Konfiguration geaendert. Keine echten Modellaufrufe oder Konto-RPCs ausgefuehrt; JSON-Ereignisse und Account-Protokoll nur im vorhandenen Code geprueft. Installer aktualisiert die externe CLI nicht.
- Dialogpruefung mit echtem Electron/Chromium, isoliertem HTML und simulierten Release-Notes: Startfokus auf Dialog ohne Button-Fokusrahmen, Tab-Reihenfolge, Umschalt+Tab vom Startfokus, Fokusumlauf, Escape, Fokuswiederherstellung und Aufhebung von inert. Tastatur-Fokusrahmen bleibt im CSS erhalten; offscreen-Chromium klassifiziert synthetische Tastaturereignisse nicht als focus-visible, daher dessen visuelle Anzeige nicht automatisiert bestaetigt.
- `node --check whats-new.js` erfolgreich. Aenderung: Startfokus vom Schliessen-Button auf fokussierbare Dialogkarte verlegt; keine Codex-Funktionsaenderung und daher keine entsprechenden Verbesserungen in den Release Notes behauptet.

## 2026-10-23 - Update-Ablauf ergaenzt (App-Version 2.0.184 unveraendert)

- Dauerhafte Vorgabe: Vor jedem App-Update Codex-Version, neue Einstellungen und relevante Aenderungen der Anbindung pruefen; siehe `AGENTS.md`.
- Installierte CLI vorher: `codex-cli 0.163.0`, globale npm-Installation im Benutzerprofil.
- Aktuelle stabile npm-Version zum Pruefzeitpunkt: `0.164.0` (`npm.cmd view @openai/codex dist-tags.latest`).
- Lokal aktualisiert mit `npm.cmd install -g @openai/codex@latest`. Anschliessend bestaetigt: `codex-cli 0.164.0`.
- npm meldete beim Aufraeumen eine gesperrte alte `codex-code-mode-host.exe` in einem temporaeren Paketverzeichnis. Installation erfolgreich (Exitcode 0); die neue CLI startet. Der bereits laufende Host wurde nicht beendet.

### Offizielle Quellen

- https://learn.chatgpt.com/docs/codex/cli (offizielle Weiterleitung der Codex-CLI-Dokumentation)
- https://learn.chatgpt.com/docs/config-file/config-reference (offizielle Konfigurationsreferenz)
- https://learn.chatgpt.com/docs/changelog (offizieller Changelog)

### Befund und Verifikation

- `main.js` startet die externe CLI aus PATH; sie ist keine npm-Abhaengigkeit der App und wird nicht durch den Windows-Installer aktualisiert.
- `codex.cmd exec --help` und `codex.cmd app-server --help` liefen erfolgreich. Die von der App verwendeten Optionen `--json`, `--skip-git-repo-check`, `--sandbox`, `-c`, `-m`, `--image` und die Eingabe ueber stdin sind weiterhin dokumentiert.
- Die offizielle Referenz beschreibt weitere modellabhaengige Reasoning-Stufen. Die App bietet derzeit `low`, `medium` und `high`. Weitere Stufen erfordern eine gezielte Pruefung der Modellunterstuetzung; sie wurden in dieser Aenderung des Update-Ablaufs nicht pauschal freigeschaltet.
- Keine globale Benutzerkonfiguration geaendert. Keine vollstaendige Ende-zu-Ende-Pruefung von Modellantworten, JSON-Ereignissen oder Account-RPCs durchgefuehrt; die Hilfe-Pruefung bestaetigt nur die Verfuegbarkeit der Befehle und Optionen.
- Nur Projektanweisungen und dieses Protokoll geaendert; deshalb kein neuer App-Build und kein leeres Release. Vor dem naechsten App-Release die vollstaendige Pruefung gemaess `AGENTS.md` erneut durchfuehren und dieses Protokoll aktualisieren.

- Release-Verifikation: Publish-Update.ps1 erfolgreich, Windows-Build 2.0.185 samt SHA512-Abgleich abgeschlossen. GitHub-Release v2.0.185 ohne Anmeldung sichtbar, draft=false, Installer, latest.yml und Blockmap vorhanden.

- Release-Verifikation 2.0.187: Publish-Update.ps1 erfolgreich samt SHA512-Abgleich. Oeffentlicher GitHub-API-Abruf ohne Anmeldung bestaetigt draft=false sowie Installer, latest.yml und Blockmap.


## 2026-10-23 - App-Version 2.0.189

- Frisch geprueft: globale npm-Installation C:\Users\julia\AppData\Roaming\npm\codex.cmd, installierte CLI 0.164.0; npm.cmd view @openai/codex dist-tags --json nennt latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen erneut gelesen, Weiterleitungen verfolgt: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli und https://learn.chatgpt.com/docs/config-file/config-reference.
- Relevant: GPT-5.5-Rueckzug fuer ChatGPT-Anmeldung; vorhandene Modellauswahl bietet GPT-6.1 Sol und keinen GPT-5.5-Eintrag. Composer Predictions und Ultrafast sind client-/planabhaengig. Weitere Reasoning-Stufen bleiben bis zur gezielten Modell-/Clientpruefung vertagt. Keine erforderliche kompatible Integrationsaenderung festgestellt; Benutzerwerte, eigene Modelle und globale Konfiguration unveraendert.
- main.js, preload.js und renderer.js erneut geprueft: externe CLI aus PATH, exec --json, stdin, Bilder, Sandbox/Reasoning, JSON-Ereignisse und app-server-Kontoabfragen. codex.cmd exec --help und codex.cmd app-server --help erfolgreich; genutzte Optionen und stdio vorhanden. Kein echter Modellaufruf oder Konto-RPC; Ereignisse und Konto-Protokoll nur statisch geprueft. Installer aktualisiert die externe CLI nicht.
- UI: Updates-Button dauerhaft mit grauer Card-Flaeche #464646 gegenueber Titelleiste #353535, Hover #505050; ohne Aussenlinie.
- Verifikation: isolierter Original-Titelleisten-HTML/CSS in echtem Electron/Chromium bestaetigt Normalfarbe, Hover und Rueckkehr, 0px-Rahmen, unveraenderte 60x23px und blaue Update-bereit-Flaeche. Animationen fuer die Pruefung deaktiviert; Screenshot visuell geprueft, Exitcode 0. Keine Codex-Funktionsaenderung, daher keine Codex-Verbesserung in Release Notes behauptet.

- Release-Verifikation 2.0.189: Publish-Update.ps1 erfolgreich samt SHA512-Abgleich; oeffentliche GitHub-API ohne Anmeldung bestaetigt draft=false sowie Installer, latest.yml und Blockmap.


- Release-Verifikation 2.0.191: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API ohne Anmeldung bestaetigt draft=false und Installer, latest.yml sowie Blockmap.


## 2026-10-23 - App-Version 2.0.192

- Frisch geprueft: globale npm-Installation C:\Users\julia\AppData\Roaming\npm\codex.cmd, installierte CLI 0.164.0; npm.cmd view @openai/codex dist-tags --json nennt latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch gelesen und Weiterleitungen verfolgt: https://developers.openai.com/codex/changelog -> https://learn.chatgpt.com/docs/changelog, https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli, https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference.
- Relevant: GPT-5.5-Rueckzug bei ChatGPT-Anmeldung; vorhandene Auswahl bietet GPT-6.1 Sol und keinen GPT-5.5-Eintrag. Weitere Reasoning-Stufen sind modell-/clientabhaengig und werden ohne gezielte Unterstuetzungspruefung nicht aktiviert. Keine erforderliche kompatible Integrationsaenderung festgestellt; Benutzerwerte, eigene Modelle und globale Konfiguration unveraendert.
- main.js, preload.js und renderer.js erneut geprueft: externe CLI aus PATH, exec --json, stdin, Bilder, Sandbox/Reasoning, JSON-Ereignisse und app-server-Kontoanbindung. codex.cmd exec --help und codex.cmd app-server --help erfolgreich; verwendete Optionen vorhanden. Kein echter Modellaufruf oder Konto-RPC; JSON-Ereignisse und Konto-Protokoll nur statisch geprueft. Installer aktualisiert die externe CLI nicht. Keine Codex-Funktionsaenderung, daher keine entsprechende Verbesserung in Release Notes behauptet.
- UI: Titelsuche mit hellerer Ruhekontur (26%), weicher Fokuslinie (70%), 7px-Rundung und 180ms-Uebergaengen. Linke Titelleistenflaeche empfaengt Klicks; Klick ausserhalb von Titelsuche/Suchdialog entfernt Fokus und schliesst die Schnellsuche. Escape deaktiviert die Titelsuche.
- Verifikation: node --check renderer.js erfolgreich. Isolierte Original-HTML/CSS-Fixture und originale neue Eventhandler in Electron/Chromium mit nativen Eingabeereignissen: Fokus, Rueckkehr zur Ruhekontur, Klick links, Klick im Editor, Escape, Oeffnen durch Texteingabe, Klick innerhalb des Dialogs und Schliessen durch linken Klick erfolgreich. openQO ist in der Fixture simuliert; kein vollstaendiger App-E2E-Test. 180ms-Konfiguration und Reduced-Motion bestaetigt. Farb-Endzustaende mit Reduced-Motion geprueft, weil verstecktes Fenster Animationen nicht zuverlaessig abspielt; erste Harness-Laeufe entsprechend korrigiert. Finale Verifikation Exitcode 0, PNG visuell geprueft.

- Release-Verifikation 2.0.192: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Oeffentlicher GitHub-API-Abruf ohne Anmeldung bestaetigt draft=false sowie Installer, latest.yml und Blockmap.

## 2026-10-23 - App-Version 2.0.193

- Frisch geprueft: globale npm-Installation C:\Users\julia\AppData\Roaming\npm\codex.cmd, installierte CLI 0.164.0; npm.cmd view @openai/codex dist-tags --json nennt latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch geoeffnet und Weiterleitungen verfolgt: https://developers.openai.com/codex/changelog -> https://learn.chatgpt.com/docs/changelog; https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli; https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference.
- Relevant: GPT-5.5-Rueckzug bei ChatGPT-Anmeldung; bestehende Modellauswahl enthaelt GPT-6.1 Sol und keinen GPT-5.5-Eintrag. Composer Predictions sind client-/planabhaengig. Weitere Reasoning-Stufen bleiben ohne gezielte Modell-/Clientpruefung vertagt. Keine erforderliche kompatible Integrationsaenderung festgestellt; Benutzerwerte und globale Konfiguration unveraendert.
- main.js, preload.js und renderer.js geprueft: externe CLI aus PATH, exec --json, stdin, Bilder, Sandbox/Reasoning-Validierung, JSON-Ereignisse und app-server-Kontoanbindung. codex.cmd exec --help und codex.cmd app-server --help erfolgreich, genutzte Optionen und stdio vorhanden. Kein echter Modellaufruf oder Konto-RPC; Ereignisse und Kontoprotokoll nur statisch geprueft. Installer aktualisiert die externe CLI nicht. Keine Codex-Funktionsaenderung, daher keine entsprechende Verbesserung in Release Notes behauptet.
- UI: gemeinsame Explorer-Kopfzeile mit Projektname links und 18px-Aktionsicons rechts, Aktualisieren ergaenzt. Native Schaltflaeche fuer Ein-/Ausklappen ersetzt doppelte Root-Zeile. Rahmenlose Hoverflaechen und sichtbarer Tastaturfokus. Dateiliste von 12 auf 13px, Zeilen von 28 auf 32px und Symbole auf 18px vergroessert. Ohne Projekt sind Erstellung und Aktualisieren deaktiviert.
- Verifikation: node --check renderer.js erfolgreich. Original-HTML/CSS und originale setProj-/drawTree-/reloadTree-Funktionen in isolierter Electron/Chromium-Fixture: 180, 236 und 320px Seitenbreite ohne Ueberlauf oder Ueberlappung, lange Namen gekuerzt, Projektwechsel, Leerzustand, Ein-/Ausklappen, Aktualisieren mit simuliertem API-Listing und Fokusziel erfolgreich; keine doppelte Root-Zeile. PNG visuell geprueft. Baumzeilen fuer Layout simuliert, kein vollstaendiger App-E2E-Test. Erster Harness-Lauf mit falschem Electron-Import korrigiert; nativer Enter-Test im versteckten Fenster nicht verlaesslich und daher nicht als bestanden gewertet. Finaler Fixture-Lauf erfolgreich, Exitcode 0.

- Release-Verifikation 2.0.193: Publish-Update.ps1 erfolgreich samt SHA512-Abgleich. Oeffentliche GitHub-API ohne Anmeldung bestaetigt draft=false sowie Installer, latest.yml und Blockmap.



## 2026-10-24 - App-Version 2.0.194

- CLI aus globaler npm-Installation (Get-Command codex.cmd): installiert 0.164.0; npm.cmd view @openai/codex dist-tags --json: latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch geprueft: https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli; https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference; https://developers.openai.com/codex/changelog. Vollabruf des Changelogs scheiterte am Groessenlimit; aktuelle Eintraege der Zielseite https://learn.chatgpt.com/docs/changelog ueber offizielle Websuche gelesen. 0.164.0 bringt Presets und interaktive Modell-/Berechtigungsargumente; keine erforderliche Aenderung fuer exec --json. Weitere modellabhaengige Reasoning-Stufen und experimentelle Optionen absichtlich nicht aktiviert.
- main.js, preload.js und renderer.js untersucht. exec --help und app-server --help mit installierter CLI erfolgreich; verwendete Optionen vorhanden. Globale Konfiguration und benutzerdefinierte Modelle unveraendert; Installer aktualisiert die externe CLI nicht.
- Fix: stdin-Fehler von CLI und Account-RPC abgefangen; Prozesssperre gegen verspaetetes close gesichert; Ausgabe an geschlossene Fenster abgefangen; stderr-Puffer begrenzt. Warteschlange gibt Zustand auch bei Vorbereitungsfehlern frei; Laufzeit-/Aktivitaetstimer werden in finally bereinigt.
- Verifikation: node --check main.js/renderer.js und node tests/prompt-regression.cjs erfolgreich. Originalfunktionen in VM mit Prozess-/UI-Fixtures: 30 Folgeprompts, serielle Ausfuehrung, Vorbereitungs-/Auftragsfehler, Erholung, spaetes Prozessende, zerstoerter Sender. Reales Node-Kind beendet stdin waehrend 8-MB-Prompt geschrieben wird: kein Hauptprozessabsturz. Kein echter Modellaufruf oder Account-RPC, kein vollstaendiger App-E2E-Test. Gemeldeter Benutzerabsturz nicht eindeutig reproduziert; konkrete unbehandelte Fehlerpfade behoben.

- Zusaetzliche Verifikation: Ohne stdin-Fehlerhandler beendet sich derselbe reale Kindprozess-Test mit unbehandeltem Streamfehler; mit Handler erfolgreich. Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Oeffentliche GitHub-API ohne Anmeldung bestaetigt draft=false und alle drei Dateien fuer v2.0.194.

## 2026-10-24 - App-Version 2.0.195

- Frisch geprueft: globale npm-CLI aus PATH, installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen: https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli; https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference. Changelog-Vollabruf scheitert am Groessenlimit, Markdown-Endpunkt 404; aktuelle Eintraege auf https://learn.chatgpt.com/docs/changelog ueber offizielle Websuche gelesen. 0.164.0: Presets und interaktive Modell-/Berechtigungsargumente, keine erforderliche Aenderung an exec --json. Modellabhaengige/experimentelle Optionen ohne gezielte Clientpruefung vertagt.
- main.js, preload.js und renderer.js statisch geprueft: externe CLI, exec --json, Sandbox/Reasoning und app-server-Kontoanbindung. exec --help und app-server --help ausgefuehrt. Benutzerkonfiguration unveraendert; Installer aktualisiert externe CLI nicht. Kein Modellaufruf oder Konto-RPC getestet.
- UI: unteren Neuigkeiten-Button samt Footer entfernt; 220ms Ausblendung mit dezenter Skalierung/Verschiebung, Reduced Motion beruecksichtigt. Fokus und Fehlermeldung bleiben erhalten. Buchstaben-Overlay samt Animation und Handlern entfernt; Hoehenanpassung und Erwaehnungen bleiben aktiv.
- Verifikation: node --check renderer.js und whats-new.js erfolgreich; keine Referenzen auf entfernte Elemente/Funktionen. Original-HTML/CSS und whats-new.js in isolierter Electron-Fixture: Button entfernt, Ausblendung aktiv, Dialog waehrend Animation offen, danach hidden, Bestaetigung einmalig, inert aufgehoben, Fokus wiederhergestellt und Escape erfolgreich. Kein vollstaendiger App-E2E-Test. Harness-Import und nicht gerendertes verstecktes Fenster korrigiert; finaler Lauf im ausserhalb des Bildschirms gerenderten Fenster Exit 0. Wiederholte Syntaxpruefung zunaechst mit falschem relativen Pfad, danach korrigiert.

- Release-Verifikation: Publish-Update.ps1 erfolgreich mit SHA512-Abgleich. Oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.195.

## 2026-10-24 - App-Version 2.0.196

- Frisch geprueft: globale npm-Installation C:\Users\julia\AppData\Roaming\npm\codex.cmd; installierte CLI 0.164.0; npm.cmd view @openai/codex dist-tags --json latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen: https://developers.openai.com/codex/changelog (mit curl -L gelesen, Browserabruf wegen Groessenlimit gescheitert), https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli und https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference. Zusaetzlich non-interactive-mode und image-inputs auf learn.chatgpt.com gelesen.
- Changelog 0.164.0: Terminal-Presets, Inline-Modell-/Berechtigungsauswahl, Terminal-Bildvorschau und Enterprise-MCP-Anmeldung erfordern hier keine Anpassung. Keine neuen experimentellen Optionen aktiviert. Vorhandene Modelle, Reasoning und Benutzereinstellungen bleiben erhalten.
- main.js, preload.js und renderer.js auf CLI-Aufruf, IPC, Bildanhaenge und JSON-Ereignisse geprueft. exec --help und app-server --help gelesen. Bildoption akzeptiert mehrere Werte: fehlender Optionsterminator fuehrte dazu, dass der stdin-Sentinel - als weiteres Bild gelesen wurde. Jetzt wird -- vor - uebergeben.
- Verifikation: tests/image-arguments.cjs prueft den echten IPC-Handler und installierten Codex-Parser mit null/einem/zwei Bildern ohne Modellaufruf. tests/prompt-regression.cjs und node --check main.js erfolgreich. Echter Electron-Start mit isoliertem userData: Hauptprozess und Renderer geladen. Erster Smoke-Aufruf hatte falsches App-Verzeichnis und kollidierenden Cache; korrigierter isolierter Test erfolgreich.
- Screenshot-Fehler betrifft geloeschtes temporaeres .verify-news.cjs; kein laufender Prozess fuer dieses Skript gefunden, kein Bestandteil der Installer-Dateiliste. Keine dauerhafte Produktursache fuer diesen konkreten Pruefskriptfehler nachweisbar. Kein Konto-RPC oder Modellaufruf getestet; Installer aktualisiert externe CLI nicht.
- Release-Verifikation: Publish-Update.ps1 erfolgreich, SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API ohne Anmeldung bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.197.

## 2026-10-24 - App-Version 2.0.198

- Frisch geprueft: npm-CLI C:\Users\julia\AppData\Roaming\npm\codex.cmd, installiert 0.164.0, npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen: https://developers.openai.com/codex/changelog (curl -L erfolgreich, Webabruf zu gross), https://learn.chatgpt.com/docs/changelog, https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli, https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference.
- main.js CLI-Argumente, preload.js IPC und renderer.js Modell-/Reasoning-Uebergabe inspiziert; exec --help der installierten CLI geprueft. 0.164.0 Presets und Inline-Argumente betreffen die Terminaloberflaeche; keine fuer diese CSS-Aenderung erforderliche Protokollanpassung festgestellt. Modelle und Benutzereinstellungen unveraendert; kein Modellaufruf getestet.
- Chatliste auf 16px und 44px Mindestzeilenhoehe vergroessert, Alle-anzeigen auf 14px. Echter Electron-Layoutcheck bei 327px Breite erfolgreich: 16px, 44px, 14px, kein horizontaler Ueberlauf. node --check renderer.js erfolgreich.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.198.

## 2026-10-24 - App-Version 2.0.199

- Frisch geprueft: globale npm-Installation C:\Users\julia\AppData\Roaming\npm\codex.cmd; installiert 0.164.0, npm.cmd view @openai/codex dist-tags --json: latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen: https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli und https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference frisch geoeffnet. Changelog-Vollabruf wegen Groessenlimit fehlgeschlagen; aktuelle Eintraege von https://learn.chatgpt.com/docs/changelog ueber offizielle Websuche gelesen (Markdown-Endpunkt 404).
- CLI 0.164.0: interaktive Presets und Inline-Modell-/Berechtigungswahl, Wiederaufnahme- und Proxykorrekturen. Keine erforderliche kompatible Aenderung an der bestehenden exec-Integration festgestellt. main.js, preload.js und renderer.js auf exec --json, stdin, Bilder, Sandbox/Reasoning, Ereignisse und app-server-Kontoanbindung untersucht. exec --help und app-server --help erfolgreich. Modellabhaengige weitere Reasoning-Stufen und experimentelle Optionen bewusst nicht aktiviert; Benutzereinstellungen und globale Konfiguration erhalten. Installer aktualisiert externe CLI nicht.
- UI: ctitle-Element, zugehoerige CSS-Regeln und beide Renderer-Zuweisungen entfernt. Chatnamen bleiben in gespeicherten Chats und im Verlauf erhalten.
- Verifikation: keine ctitle-Referenz in HTML/Renderer mehr vorhanden; node --check fuer main.js, preload.js und renderer.js erfolgreich. Kein echter Modellaufruf oder Account-RPC; Integration nur statisch und anhand lokaler CLI-Hilfe geprueft. Kein vollstaendiger App-E2E-Test.

- Release-Verifikation 2.0.199: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Oeffentliche GitHub-API ohne Anmeldung bestaetigt draft=false und alle drei Dateien (Installer, latest.yml, Blockmap).

## 2026-10-24 - App-Version 2.0.200

- Frisch mit OpenAI-Docs-Anleitung geprueft: globale npm-CLI C:\Users\julia\AppData\Roaming\npm\codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Node HTTPS HTTP 200; Webtool-Groessenlimit umgangen), https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli und https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference.
- 0.164.0: Presets, Inline-Modell-/Berechtigungswahl, Bildvorschauen, MCP-Anmeldung, Kompaktierungs-/Resume-/Windows-Proxykorrekturen. main.js exec-Argumente, renderer.js Ereignisse/Modelluebergabe und preload.js IPC inspiziert; installierte exec --help erfolgreich. Keine fuer diesen UI-Fix notwendige Protokollaenderung festgestellt. Weitere modellabhaengige Reasoning-Stufen und experimentelle Optionen bewusst nicht aktiviert; Benutzereinstellungen erhalten. Kein Modellaufruf oder Konto-RPC getestet; Installer aktualisiert externe CLI nicht.
- Updates-Hover-Karte samt HTML, CSS, Renderer-Zuweisungen, Escape-/Fokus-Listenern und aria-describedby entfernt. Klickdialog und Button-Fortschritt erhalten.
- Verifikation: keine update-hover-/hover-dismissed-/update-product-/update-release-date-Referenzen in HTML und Renderer; node --check fuer renderer.js, main.js und preload.js erfolgreich. Kein visueller App-E2E-Test.
- Zusatzpruefung: drawUpdate isoliert fuer alle neun Update-Zustaende ausgefuehrt; keine fehlenden DOM-Referenzen, Beschriftungen korrekt.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API ohne Anmeldung bestaetigt draft=false und alle drei Dateien fuer v2.0.200.

## 2026-10-24 - App-Version 2.0.201

- Frische Pruefung: globale npm-CLI C:\Users\julia\AppData\Roaming\npm\codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen: https://developers.openai.com/codex/changelog (frisch per Node HTTPS HTTP 200 gelesen, da Webtool-Groessenlimit); https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli; https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference.
- 0.164.0: Presets, Inline-Modell-/Berechtigungswahl, Bildvorschauen, MCP-Anmeldung und Korrekturen bei Kompaktierung, Resume und Windows-Proxys. Integration in main.js, preload.js, renderer.js mit exec --json, Sandbox, Reasoning, Modelluebergabe, JSON-Ereignissen und app-server betrachtet; exec --help und app-server --help erfolgreich. Keine fuer diese Aenderung erforderliche kompatible Integrationsanpassung festgestellt. Experimentelle und modellabhaengige Optionen bewusst zurueckgestellt; Einstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Dateien-aktualisieren-Button aus der Ordnerleiste sowie Klick-Anbindung und Eintrag in der Deaktivierungslogik entfernt. reloadTree fuer bestehende Dateiaktionen erhalten.
- Verifikation: keine tree-refresh-Referenzen in HTML/Renderer, verbleibende drei Ordneraktionen und reloadTree vorhanden. node --check fuer main.js, preload.js, renderer.js erfolgreich. Kein visueller App-E2E-Test oder Modell-/Account-RPC.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API mit frischer Abfrage bestaetigt draft=false und alle drei Release-Dateien fuer v2.0.201.

## 2026-10-24 - App-Version 2.0.202

- Frische Pruefung mit OpenAI-Docs-Anleitung: globale npm-CLI C:\Users\julia\AppData\Roaming\npm\codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen frisch gelesen: https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli und https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference. https://developers.openai.com/codex/changelog per Node fetch gelesen, da Webtool-Groessenlimit.
- 0.164.0: Presets, Inline-Modell-/Berechtigungswahl, Terminal-Bildvorschauen, MCP-Anmeldung sowie Kompaktierungs-, Resume- und Proxykorrekturen. main.js exec --json, Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Ereignisse und Modelluebergabe inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese CSS-Aenderung notwendige Integrationsanpassung festgestellt. Experimentelle und modellabhaengige Optionen zurueckgestellt; Einstellungen erhalten. Installer aktualisiert externe CLI nicht. Kein Modellaufruf oder Konto-RPC getestet.
- Ordnerleiste: 36px Hoehe, linksbuendiger Ordnername in Segoe UI 12px/600, 16px Aktionssymbole mit gleichmaessigen Abstaenden. Drei bestehende Aktionen erhalten, Aktualisieren bleibt entfernt.
- Verifikation: node --check main.js, preload.js und renderer.js erfolgreich. Original-CSS/Ordnerleiste in isoliertem Electron-Fenster bei 292px Breite: Hoehe 36px, Schrift 12px/600, drei Aktionen, kein horizontaler Ueberlauf. Kein vollstaendiger visueller App-E2E-Test.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.202.

## 2026-10-24 - App-Version 2.0.203

- Frische Pruefung mit OpenAI-Docs-Anleitung: globale npm-CLI C:\Users\julia\AppData\Roaming\npm\codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen frisch gelesen: https://developers.openai.com/codex/changelog per Node fetch HTTP 200 (Webtool-Groessenlimit), Weiterleitung https://learn.chatgpt.com/docs/changelog; https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli; https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference.
- 0.164.0: Presets, Inline-Modell-/Berechtigungswahl, Bildvorschauen, MCP-Anmeldung sowie Resume-, Kompaktierungs- und Proxykorrekturen betrachtet. main.js exec --json, Sandbox/Reasoning, Ereignisse und app-server, preload.js IPC sowie renderer.js Ereignisse inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese UI-Aenderung notwendige Integrationsanpassung festgestellt. Experimentelle und modellabhaengige Optionen bewusst zurueckgestellt; Benutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht. Kein Modellaufruf oder Konto-RPC getestet.
- Update-Button: Download-SVG, 28px Hoehe, 8px Rundung, blauer Verlauf bei bereitem Update, dezente Schatten und Hover-/Klickfeedback. Fokusindikator und reduzierte Bewegung beruecksichtigt; Fortschrittslinie bei fertigem Download ausgeblendet.
- Verifikation: node --check main.js, preload.js, renderer.js erfolgreich. Isoliertes Electron-Fenster mit Original-CSS/HTML: Standard-, Bereit- und Ladezustand jeweils 88x28px ohne Textueberlauf und mit Symbol. Screenshot geprueft. Kein vollstaendiger App-E2E-Test.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API mit frischer Abfrage bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.203.

## 2026-10-24 - App-Version 2.0.204

- Frische Pruefung mit OpenAI-Docs-Anleitung: globale npm-CLI C:\Users\julia\AppData\Roaming\npm\codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen frisch gelesen: https://developers.openai.com/codex/changelog per Node fetch HTTP 200 (Webtool-Groessenlimit), Weiterleitung https://learn.chatgpt.com/docs/changelog; https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli; https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference.
- 0.164.0: Presets, Inline-Modell-/Berechtigungswahl, Bildvorschauen und MCP-Anmeldung betrachtet. main.js exec --json, Sandbox/Reasoning und app-server, preload.js Codex-IPC sowie renderer.js Chatdarstellung inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese CSS-Aenderung erforderliche Integrationsanpassung festgestellt. Experimentelle/modellabhaengige Optionen zurueckgestellt, Benutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht. Kein Modell-/Konto-RPC getestet.
- Gemeinsame CSS-Variablen fuer 17px Schrift und mindestens 44px hohe Zeilen im Chatstart und Verlauf; Titel, Chatnamen, Zeitangaben, Suche, Filter und Alle-anzeigen angepasst.
- Verifikation: node --check main.js, preload.js und renderer.js erfolgreich. Isoliertes Electron-Fenster mit Original-CSS bei 300, 380 und 700px: sieben gepruefte Selektoren jeweils 17px; Chatstart-Zeilen jeweils 44px hoch. Kein vollstaendiger visueller App-E2E-Test.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.204.

## 2026-10-24 - App-Version 2.0.205

- Frische Pruefung: globale npm-CLI C:\Users\julia\AppData\Roaming\npm\codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog per Node fetch HTTP 200 nach Webtool-Groessenlimit, Weiterleitung https://learn.chatgpt.com/docs/changelog; https://developers.openai.com/codex/cli -> https://learn.chatgpt.com/docs/codex/cli; https://developers.openai.com/codex/config-reference -> https://learn.chatgpt.com/docs/config-file/config-reference.
- Release 0.164.0: Presets, Inline-Modell-/Berechtigungswahl, Bildvorschauen, MCP-Anmeldung sowie Kompaktierungs-, Resume- und Proxykorrekturen betrachtet. Integration in main.js, preload.js und renderer.js hinsichtlich exec, app-server, Sandbox und Reasoning inspiziert; exec --help und app-server --help erfolgreich. Keine fuer diese CSS-Aenderung erforderliche Integrationsanpassung. Experimentelle/modellabhaengige Optionen bewusst zurueckgestellt; Benutzereinstellungen erhalten. Kein Modell-/Konto-RPC getestet; Installer aktualisiert externe CLI nicht.
- Schrift in Chatstart und Verlauf von 17 auf 15px reduziert, Zeilenhoehe von 44 auf 40px, vertikale Abstaende der Startliste entsprechend verkleinert.
- Verifikation: node --check main.js, preload.js und renderer.js erfolgreich. Isoliertes Electron-Fenster mit Original-CSS bei 300, 380 und 700px: Chatzeile und Alle-anzeigen jeweils 15px Schrift und exakt 40px Hoehe. Kein vollstaendiger visueller App-E2E-Test.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API mit frischer Abfrage bestaetigt draft=false und alle drei Release-Dateien fuer v2.0.205.

## 2026-10-25 - App-Version 2.0.206

- Frische Pruefung mit OpenAI-Docs-Anleitung: globale npm-CLI C:\Users\julia\AppData\Roaming\npm\codex.cmd installiert 0.164.0, npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog per Node fetch HTTP 200 nach Webtool-Groessenlimit, Weiterleitung https://learn.chatgpt.com/docs/changelog; https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen. Release 0.164.0 weiterhin aktuell.
- main.js exec --json, Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Einstellungen und Integration inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese Workspace-UI-Aenderung erforderliche Integrationsanpassung. Experimentelle/modellabhaengige Optionen zurueckgestellt; Benutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht. Kein Modell-/Konto-RPC getestet.
- Workspace-Name mit 12px/600 in Grau, randloser Hover-Card mit Name/Pfad und Klickhinweis. Klick oeffnet bestehende Ordnerauswahl statt Dateibaum einzuklappen; auch ohne Root aktiv.
- Verifikation: node --check main.js, preload.js, renderer.js erfolgreich. Isoliertes Electron-Fenster mit Original-HTML/CSS: 12px, rgb(181,181,181), Button aktiv, Card border 0px, nach Tastaturfokus sichtbar. Klick-Anbindung und Entfernung alter Einklapp-Anbindung im Quelltext geprueft. Kein vollstaendiger visueller App-E2E-Test.
`n- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.206.


## 2026-10-25 - App-Version 2.0.207

- Frische Pruefung mit OpenAI-Docs-Anleitung: globale npm-CLI im PATH installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Node fetch HTTP 200 nach Webtool-Groessenlimit, Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen.
- Release 0.164.0: Presets, Inline-Modell-/Berechtigungswahl, Bildvorschauen, MCP-Anmeldung sowie Resume-, Kompaktierungs- und Proxykorrekturen betrachtet. main.js exec --json, Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Ereignisse inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese CSS-Aenderung erforderliche Integrationsanpassung. Experimentelle/modellabhaengige Optionen zurueckgestellt; Benutzereinstellungen erhalten. Kein Modell-/Konto-RPC getestet. Installer aktualisiert externe CLI nicht.
- Chatlisten-Schrift von 15 auf 13px reduziert.
- Verifikation: node --check main.js, preload.js und renderer.js erfolgreich. Isoliertes Electron-Fenster mit Original-CSS bei 300, 380 und 700px: Chatname und Alle-anzeigen jeweils berechnet 13px. Kein vollstaendiger visueller App-E2E-Test.
`n- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.207.

## 2026-10-25 - App-Version 2.0.208

- OpenAI-Docs-Skill verwendet. Installierte PATH-CLI 0.164.0, npm dist-tags latest 0.164.0; kein Upgrade erforderlich.
- Frisch konsultiert: https://developers.openai.com/codex/changelog (Node fetch HTTP 200, Weiterleitung learn.chatgpt.com/docs/changelog nach Webtool-Groessenlimit), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen. 0.164.0 Presets, Inline-Modell/Berechtigungen, Bilder und MCP-Anmeldung betrachtet. Installierte exec --help und app-server --help erfolgreich.
- main.js exec JSON-Ereignisse und Prozesslebenszyklus, preload.js IPC sowie renderer.js Warteschlange und Update-Sperren inspiziert. Abschluss bei turn.completed/turn.failed sowie exit-Fallback mit 1500ms Karenz, idempotentes Aufraeumen und sofortige Freigabe bei Abbruch. Folgeereignisse abgeschlossener Prozesse ignoriert. Dateisystem/Konto-Refresh blockiert Warteschlange nicht mehr. Einstellungen erhalten, experimentelle Optionen zurueckgestellt. Installer aktualisiert externe CLI nicht.
- Screenshot-Dialog stammt aus temporaerem Electron-Test yekeez-chat-font-check.cjs; keine entsprechende Datei im Projekt. AGENTS.md um korrekte Electron-Testumgebung, Fehlerbehandlung und begrenzte Laufzeit ergaenzt. Keine globale Unterdrueckung echter App-Fehler.
- Verifikation: Node-Syntaxpruefungen main.js/renderer.js/preload.js erfolgreich. Isolierte VM-Tests mit simulierten ChildProcess-Ereignissen: close, exit ohne close, turn.completed ohne exit, turn.failed, Abbruch und Startfehler; jeweils Prozesssperre frei und Folgeauftrag erfolgreich. Kein echter kostenpflichtiger Modellaufruf und kein vollstaendiger GUI-E2E-Test.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.208.

## 2026-10-25 - App-Version 2.0.209

- OpenAI-Docs-Anleitung verwendet. Installierte globale npm-PATH-CLI 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Frisch gelesen: https://developers.openai.com/codex/changelog (Node fetch HTTP 200 nach Webtool-Groessenlimit, Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen. Presets, Inline-Modell/Berechtigungen, Bildvorschauen, MCP-Anmeldung und Resume-/Kompaktierungskorrekturen betrachtet. main.js exec --json/Sandbox/Reasoning und app-server sowie preload.js IPC und renderer.js Integration inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese Darstellungsanpassung erforderlichen Integrationsaenderungen; experimentelle Optionen zurueckgestellt, Benutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Kompakter zweizeiliger Kopf, drei Chatzeilen, blaue Antwortpunkte und Zeitangaben sowie Vergroessern/Einklappen umgesetzt.
- Verifikation: Node-Syntaxpruefungen erfolgreich. Isolierter Electron-CSS-Render: 30px Zeilen, 13px Schrift, 64px Kopf; Screenshot geprueft. Erster Diagnoseversuch mit falschem Electron-Import fehlgeschlagen, Prozess beendet; korrigierter Versuch erfolgreich mit Timeout. Kein vollstaendiger GUI-E2E- oder Modellaufruf.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.209.

## 2026-10-25 - App-Version 2.0.210

- OpenAI-Docs-Anleitung verwendet. PATH-CLI 0.164.0; frische npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch abgerufen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit; Node fetch HTTP 200 mit Weiterleitung learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen. 0.164.0 Presets, Inline-Modell/Berechtigungen, Bilder, MCP-Anmeldung und Resume-Korrekturen betrachtet.
- main.js exec --json/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Integration inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese Composer-Aenderung erforderliche Protokollanpassung. Benutzereinstellungen erhalten; experimentelle Optionen zurueckgestellt. Installer aktualisiert externe CLI nicht.
- Gemeinsame Ziel-/Modellabfrage in Composer verlegt; Leerantworten gesperrt, Entwurf bleibt erhalten, Enter bestaetigt, Shift+Enter erlaubt Zeilenumbrueche, Escape und Ueberspringen schliessen.
- Verifikation: Node-Syntaxpruefungen erfolgreich. Isolierter Electron-Check mit Original-HTML/CSS: sichtbares Composer-Fragefeld, Leerantwortsperre, Enter, Entwurfserhalt und Ueberspringen erfolgreich. Erster Diagnosestart hatte falschen Electron-Import, korrigiert und erneut erfolgreich ausgefuehrt; begrenzte Laufzeit. Kein Modellaufruf oder vollstaendiger App-E2E-Test.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Frische oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.210.

## 2026-10-25 - App-Version 2.0.211

- OpenAI-Docs-Anleitung verwendet. Globale npm-PATH-CLI 0.164.0; frische npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Frisch gelesen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit, Node fetch HTTP 200 mit Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen. 0.164.0 Presets, Inline-Modell/Berechtigungen, Bildvorschauen, MCP-Anmeldung und Kompaktierungskorrekturen betrachtet.
- main.js exec --json/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Bildintegration inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer Bildkopieren erforderliche Protokollanpassung. Benutzereinstellungen erhalten; experimentelle Optionen zurueckgestellt. Installer aktualisiert externe CLI nicht.
- Bildkopieren per Kontextmenue und Strg+C fuer Composer, gesendete Bilder und Vorschau; nativer Electron-Clipboard-IPC mit vorhandener ID-Validierung und Fehleranzeige.
- Verifikation: Node-Syntaxpruefungen erfolgreich. Renderer-VM prueft Kontextmenue, Strg+C und Fehleranzeige. Isolierter zeitbegrenzter Electron-Test prueft echte Windows-Bildzwischenablage, Bildabmessungen und ungueltige ID; vorheriges Zwischenablagebild wiederhergestellt. Kein vollstaendiger App-E2E- oder Modellaufruf.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.211.

## 2026-10-25 - App-Version 2.0.212

- OpenAI Docs verwendet. Frische PATH-Pruefung: globale npm-CLI 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch abgerufen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit; Node fetch HTTP 200, Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (offizielle Weiterleitungen). 0.164.0 Presets, Inline-Modell/Berechtigungen, Bildvorschau und MCP-Anmeldung geprueft.
- main.js exec --json, Sandbox, Reasoning und app-server; preload.js IPC und renderer.js Skizzenintegration inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese CSS-Korrektur erforderliche Integrationsaenderung. Neue Terminalfunktionen und experimentelle Optionen nicht aktiviert; Benutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Ursache: allgemeiner button:hover-Selektor ueberschreibt hellen pri-Hintergrund, dunkle Schrift bleibt. Spezifische Skizzen-Selektoren sichern Kontrast auch bei Hover; 36px Mindesthoehe, Abstaende und Fokusmarkierung.
- Verifikation: Node-Syntaxpruefungen erfolgreich; isolierter zeitbegrenzter Electron-Check mit Original-HTML/CSS bestaetigt Hintergrund rgb(237,237,237), Schrift rgb(32,32,32), Hoehe 36px, randlosen Dialog und weissen Hover. Screenshot gerendert und visuell kontrolliert. Kein Modellaufruf oder kompletter App-E2E-Test.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.212.

## 2026-10-25 - App-Version 2.0.213

- OpenAI Docs genutzt; offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Webtool-Limit, Node fetch HTTP 200 zur offiziellen Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen.
- Installiert: globale npm-CLI auf PATH, codex-cli 0.164.0. npm dist-tags latest: 0.164.0. Kein Upgrade erforderlich.
- Changelog 0.164.0: Presets, Inline-Modell/Berechtigungen, Terminal-Bildvorschau, MCP-Anmeldung und Fehlerkorrekturen geprueft. main.js exec --json/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js inspiziert. exec --help und app-server --help erfolgreich. Keine erforderliche Integrationsanpassung fuer diese CSS-Korrektur. TUI-Funktionen und experimentelle Optionen bewusst nicht erweitert; Einstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Update-Button: Symbol in der schmalen Titelleiste ausgeblendet, Text zentriert; Fortschrittsbalken nur bei laufendem Download. Kein heller Schattenstrich im Bereitschaftszustand.
- Verifikation: Node-Syntaxpruefung main.js/preload.js/renderer.js erfolgreich. Isolierter Electron-Check mit Original-CSS und Button: Idle/Download/Bereit horizontal und vertikal mittig (Abweichung maximal 0.008px); Fortschritt nur beim Download sichtbar. Screenshot visuell geprueft. Kein vollstaendiger App-E2E-Test und kein Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Frische oeffentliche GitHub-API bestaetigt draft=false und alle drei Assets fuer v2.0.213.

## 2026-10-25 - App-Version 2.0.214

- OpenAI Docs genutzt. PATH-CLI 0.164.0; frische npm dist-tags latest 0.164.0; kein Upgrade erforderlich.
- Offizielle CLI- und Konfigurationsreferenz frisch via Webtool gelesen (offizielle Weiterleitungen). Changelog wegen Webtool-Groessenlimit per Node fetch HTTP 200 zur offiziellen Weiterleitung https://learn.chatgpt.com/docs/changelog abgerufen. Quellen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- main.js exec JSON-Ereignisse und app-server, preload.js IPC sowie renderer.js inspiziert; installierte exec --help und app-server --help ausgefuehrt. Presets und TUI-Optionen erfordern fuer diese Navigation keine Integrationsaenderung. Benutzerkonfiguration erhalten; experimentelle Erweiterungen zurueckgestellt. Installer aktualisiert externe CLI nicht.
- Separate persistente Aktivitaetsleiste mit Dateien, Projektsuche und Zahnrad; gespeicherte Anzeigeoptionen fuer Schriftgroesse, Minimap, Zeilennummern und kompakte Dateiliste.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Begrenzter isolierter Electron-Test mit Original-HTML/CSS und extrahierten Original-Handlern prueft 48px-Leiste, Position, Ansichtswechsel, Einklappen, Dialog und Option. Erster Test auf data-URL wegen fehlendem localStorage gescheitert, auf lokale Datei korrigiert. Kein kompletter App-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive Hashabgleich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Assets fuer v2.0.214. Layout gerendert und visuell geprueft. Wiederholter Optionstest vorab auf definierten Checkboxzustand gesetzt (gespeicherter Zustand wurde korrekt wiederhergestellt).

## 2026-10-25 - App-Version 2.0.215

- OpenAI Docs verwendet. Global installierte npm-PATH-CLI: 0.164.0; frisch abgefragte npm dist-tags latest: 0.164.0. Kein Upgrade erforderlich.
- Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit; Node fetch HTTP 200 zur offiziellen Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (offizielle Weiterleitungen).
- Presets, Inline-Modell/Berechtigungen, Bildvorschau, MCP-Anmeldung und Resume-/Konfigurationskorrekturen der 0.164.0 geprueft. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Einstellungen inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese Buttonentfernung erforderliche Integrationsaenderung; TUI- und experimentelle Funktionen bewusst zurueckgestellt. Benutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Codex-Einstellungsbutton im Chatkopf sowie seinen Klick-Handler entfernt.
- Verifikation: Node-Syntaxchecks fuer renderer.js, main.js und preload.js erfolgreich; keine verbliebenen chat-settings-Referenzen in HTML/Renderer. Verlauf, neuer Chat, Modell, Denkaufwand, Modus und App-Einstellungen weiterhin vorhanden. Kein vollstaendiger App-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.215.

## 2026-10-25 - App-Version 2.0.216

- OpenAI Docs verwendet. Globale npm-PATH-CLI 0.164.0; frische npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen frisch abgerufen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit, Node fetch HTTP 200 zur offiziellen Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen.
- Presets, Inline-Modell/Berechtigungen, Bildvorschau, MCP-Anmeldung sowie Resume-/Konfigurationskorrekturen betrachtet. main.js exec --json/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Integration inspiziert. Installierte exec --help und app-server --help erfolgreich. Fuer den Symbolwechsel keine Integrationsanpassung erforderlich. Experimentelle/TUI-Optionen zurueckgestellt; Benutzerkonfiguration erhalten. Installer aktualisiert externe CLI nicht.
- Neuer-Chat-Button verwendet vorhandenes message-plus-SVG statt pencil; aria-label ergaenzt.
- Verifikation: Node-Syntaxchecks main/preload/renderer sowie statische Kontrolle der Iconzuordnung und unveraenderten Klickbindung erfolgreich. Kein GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Veroeffentlichung abgeschlossen; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.216.

## 2026-10-25 - App-Version 2.0.217

- OpenAI Docs verwendet. Globale npm-PATH-CLI 0.164.0; frische npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit; Node fetch HTTP 200 zur offiziellen Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen.
- Presets, Inline-Modell/Berechtigungen, Bildvorschau, MCP-Anmeldung sowie Resume-/Konfigurationskorrekturen betrachtet. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Navigation inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese CSS-Anpassung erforderliche Integrationsaenderung; experimentelle/TUI-Erweiterungen zurueckgestellt. Benutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Aktivitaetsleisten-Symbole mittig in ihrem 24px-Wrapper; weisse gemeinsame Auswahlmarkierung gleitet 48px zwischen Dateien und Suche; beide Ansichten blenden sanft ein. Reduzierte Bewegung beruecksichtigt.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Zeitbegrenzter Electron-Check mit Original-HTML/CSS prueft horizontale und vertikale Symbolzentrierung aller drei Buttons, weisse Markierung und 0/48px Position mit 0.32s Uebergang. Unsichtbares Diagnosefenster pausierte zunaechst Animation; sichtbarer begrenzter Lauf bestaetigt Endposition. Kein kompletter App-E2E-Test oder Modellaufruf.
- Release-Verifikation: Vor Veroeffentlichung Umlautkodierung der Neuigkeiten korrigiert und Installer erneut gebaut. Publish-Update.ps1 -UseExistingBuild erfolgreich inklusive Hashabgleich. Frische oeffentliche GitHub-API bestaetigt draft=false und alle drei Assets fuer v2.0.217.

## 2026-10-25 - App-Version 2.0.218

- OpenAI Docs verwendet. Globale npm-PATH-CLI 0.164.0; frisch abgefragte npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit, Node fetch HTTP 200 zur offiziellen Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen.
- Presets, Inline-Modell/Berechtigungen, Bildvorschau, MCP-Anmeldung sowie Resume-/Konfigurationskorrekturen betrachtet. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese Suchleistenkorrektur erforderliche Integrationsanpassung; TUI-/experimentelle Optionen zurueckgestellt. Benutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Suchsymbol-Wrapper und Tastenkürzel explizit zentriert; Input mit definierter Hoehe und Zeilenhoehe. Fokusabhaengiger no-drag-Bereich laesst Klicks auf beide freien Seiten der Titelleiste zum Schliessen durch und gibt danach den Ziehbereich frei.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Begrenzter isolierter Electron-Test mit Original-HTML/CSS und Original-Handlern bestaetigt Zentrierungsabweichung 0px, no-drag bei Fokus und Schliessen/Defokussieren per Klick rechts. Unsichtbarer erster Diagnoselauf erhielt keinen Eingabefokus; sichtbarer begrenzter Lauf erfolgreich. Kein kompletter App-E2E-Test oder Modellaufruf.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API bestaetigt draft=false und alle drei Assets fuer v2.0.218.

## 2026-10-25 - App-Version 2.0.219

- OpenAI Docs verwendet. Globale npm-PATH-CLI unter AppData/Roaming/npm: 0.164.0; frisch abgefragte npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit; Node fetch HTTP 200 zur offiziellen Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen.
- 0.164.0: Presets, Inline-Modell/Berechtigungen, Terminal-Bildvorschau, MCP-Anmeldung und Resume-/Konfigurationskorrekturen betrachtet. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer dieses Einstellungsmenue erforderliche Integrationsaenderung; experimentelle/TUI-Funktionen zurueckgestellt. Benutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Neues randloses Zahnradmenue mit Themes (elf gespeicherte Akzentfarben, Weiss als Standard), Layout Normal/Kompakt und Updatepruefung unten. Editoroptionen bleiben erreichbar. Tastatur, Aussenklick, Escape und Fenstergroesse beruecksichtigt.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Begrenzter isolierter Electron-Lauf mit Original-HTML/CSS und Original-Menuecode prueft Oeffnen, sichtbare Untermenueposition, Farbwechsel samt Speicherung, beide Layouts samt Speicherung, Updateaktion, Escape und Aussenklick. Alle Checks erfolgreich. Kein kompletter App-E2E-Test oder Modellaufruf.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.219.

## 2026-10-25 - App-Version 2.0.220

- OpenAI Docs verwendet. Installierte globale npm-PATH-CLI 0.164.0; frisch abgefragte npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit, Node fetch HTTP 200 und offizielle Weiterleitung auf https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen.
- Aktuelle stabile Features (Presets, Inline-Modell/Berechtigungen, Terminalbilder, MCP-Authentifizierung) sowie Resume-, Konfigurations- und Windows-Proxy-Korrekturen geprueft. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Einstellungen inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer die Dateilisten-CSS erforderliche Integrationsanpassung. TUI-/experimentelle Erweiterungen zurueckgestellt, Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Dateiliste mit Segoe UI 13px, 16px Icons, 22px Zeilen (Kompakt 20px), durchgehendem grauem Hover und eckigen Zeilen ohne Aussenabstand an Bildvorlage angepasst.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Begrenzter isolierter Electron-Lauf mit Original-CSS bestaetigt Schriftgroesse, Icongroesse, Zeilenhoehe beider Layouts, Radius und Margin. Hover-CSS statisch kontrolliert. Kein kompletter App-E2E-Test oder Modellaufruf.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.220.

## 2026-10-25 - App-Version 2.0.221

- OpenAI Docs verwendet. npm-PATH-CLI 0.164.0; frische npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch abgerufen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit, Node fetch HTTP 200 zur offiziellen Weiterleitung https://learn.chatgpt.com/docs/changelog, Version 0.164.0 enthalten), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (offizielle Weiterleitungen).
- main.js exec JSON, Sandbox, Reasoning und app-server sowie preload.js IPC und renderer.js inspiziert; installierte exec --help und app-server --help liefern gueltige Hilfe. Presets und Inline-Modell/Berechtigungen betreffen die TUI; keine fuer diese Icons erforderliche Integrationsaenderung. Experimentelle Erweiterungen bewusst zurueckgestellt, Benutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Eigene schlanke 16px-Kontur-Icons fuer Neue Datei und Neuer Ordner mit Plus unten rechts; vorhandene Dateistatus-Icons bleiben erhalten.
- Verifikation: Node-Syntaxcheck renderer.js erfolgreich; isolierter, zeitlich begrenzter Electron-Render prueft beide SVGs mit je zwei Pfaden, 16px und 1.5px Strichstaerke. Screenshot dist/icons-221.png visuell geprueft. Erster Test auf data-URL wegen localStorage gescheitert, mit lokaler Datei erfolgreich wiederholt. Kein kompletter App-E2E-Test oder Modellaufruf.
- Protokolleintrag waehrend des Builds nachgetragen, nachdem ein relativer Pfad beim ersten Schreibversuch falsch war; Dokumentation ist nicht Teil des Installers.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive Hashabgleich. Oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.221.

## 2026-10-25 - App-Version 2.0.222

- OpenAI Docs verwendet; offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Offizielle Weiterleitungen nach learn.chatgpt.com verfolgt. Changelog wegen Webtool-Groessenlimit per Node fetch gelesen (HTTP 200).
- Installierte npm-PATH-CLI codex-cli 0.164.0; frische npm dist-tags latest 0.164.0. Installation unter AppData/Roaming/npm/codex.cmd; kein Upgrade erforderlich.
- main.js exec --json/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js geprueft; exec --help und app-server --help erfolgreich. Neue Presets und Inline-Auswahl betreffen die TUI; keine fuer diese Aenderung erforderlichen Integrationsanpassungen. Modellabhaengige Reasoning-Erweiterungen und experimentelle Features bewusst unveraendert, Nutzereinstellungen erhalten. Installer aktualisiert die externe CLI nicht.
- Update-Neustart sichtbar gesperrt bei laufenden, vorbereiteten und wartenden Prompts; automatische Freigabe nach Abschluss. Erneute Pruefung nach Dateispeicherung; keine neuen Prompts waehrend Update-Vorbereitung/Installation.
- Verifikation: Node-Syntaxchecks main.js und renderer.js bestanden. VM-Verhaltenstest mit echtem drawUpdate prueft busy, sending, drainingQueue, Warteschlange und Freigabe; Main-Prozess-Test prueft Start-Sperre bei preparingUpdate/installingUpdate. Erster Test deckte fehlende waiting-Deklaration auf; korrigiert, Wiederholung erfolgreich. Kein echter Modellaufruf oder kompletter GUI-E2E-Test.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Frische oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.222.

## 2026-10-25 - Version 2.0.223

- Installed CLI and npm stable: 0.164.0; no CLI upgrade needed.
- Official sources checked: https://developers.openai.com/codex/changelog (redirect https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Changelog fetched with Node after web tool size limit and PowerShell redirect failure.
- Reviewed 0.164.0 presets, inline permissions/model controls, proxy authentication fixes, config overrides and compaction fixes. TUI features do not apply to the exec --json integration; no new mandatory flags or protocol migration identified. Inspected main.js exec/events and account app-server requests, preload IPC and renderer settings. Existing model and permission selections retained. CLI exec help verified.
- Release change: bundled historical release notes; unread version range displayed together. Publisher archives each new entry before building. 49 previous structured releases recovered from public GitHub releases.
- Verification: numeric version selection for five skipped versions, single update, first install and already acknowledged version; Node syntax checks.
- Additional verification: mocked DOM renders five version groups; packaged app.asar contains all 50 releases and cumulative IPC handler. Fixed PowerShell array serialization discovered during packaging check; rebuilt before publication.

## 2026-10-25 - Version 2.0.224

- OpenAI Docs used. Fresh installed npm PATH CLI: 0.164.0; npm stable latest: 0.164.0. No upgrade needed.
- Official sources freshly read: https://developers.openai.com/codex/changelog (Node fetch HTTP 200 after web size limit; redirect learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference.
- Reviewed stable presets, inline model/permissions, terminal images, MCP auth, proxy and config override fixes. Inspected main.js exec JSON/sandbox/reasoning and app-server account integration, preload IPC and renderer settings. No required integration changes for the icon update; TUI and experimental additions deferred, user settings preserved. External CLI is not bundled/upgraded by installer. CLI exec and app-server help verified.
- Changed new-chat glyph to an outlined rounded square with diagonal pen matching the supplied reference. Existing button behavior and animation retained.
- Verification: node --check renderer.js passed; HTML icon key and SVG path inspected. No full GUI end-to-end test.
- Release verification: Publish-Update.ps1 completed including installer hash verification. Fresh public GitHub API confirms v2.0.224 draft=false and release assets.

## 2026-10-25 - App-Version 2.0.225

- OpenAI Docs verwendet. Installierte globale npm-PATH-CLI (AppData/Roaming/npm) 0.164.0; frisch abgefragte npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit; Node fetch HTTP 200 mit Weiterleitung auf https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen.
- Presets, Inline-Modell/Berechtigungen, Terminalbilder und MCP-Anmeldung sowie Compaction-, Resume-, Windows-Proxy- und Konfigurationskorrekturen betrachtet. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Chat-Zustand inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine fuer diese CSS-Aenderung erforderliche Integrationsanpassung; TUI-/experimentelle Erweiterungen zurueckgestellt. Benutzereinstellungen bleiben erhalten; Installer aktualisiert externe CLI nicht.
- Chats-Ueberschrift anhand der bestehenden chat-empty-Klasse nur auf der leeren Startansicht sichtbar. syncChatHome wird beim Rendern und beim ersten Senden aufgerufen.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. Begrenzter isolierter Electron-Lauf mit Original-HTML/CSS bestaetigt Anzeige auf Startansicht, Ausblenden im aktiven Chat und erneute Anzeige beim Wechsel zum leeren Chat. Kein kompletter App-E2E-Test oder Modellaufruf.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.225. Release-Texte vor Veroeffentlichung auf korrekte UTF-8-Umlaute korrigiert und Installer neu gebaut.

## 2026-10-25 - App-Version 2.0.226

- OpenAI Docs verwendet. Globale npm-PATH-CLI unter AppData/Roaming/npm: 0.164.0; frische npm dist-tags latest: 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit, Node fetch HTTP 200 mit Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen.
- Stabile Presets, Inline-Modell/Berechtigungen, Terminalbilder, MCP-Authentifizierung sowie Compaction-, Resume-, Proxy- und Konfigurationskorrekturen betrachtet. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine erforderliche Integrationsanpassung fuer die Antwortdarstellung; TUI-/experimentelle Erweiterungen zurueckgestellt. Benutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Fertige Antworten mit Dauer statt Fertig/Tokenzeile, Kopieren und Drei-Punkte-Menue mit Chat-Fortsetzung und erneuter Generierung. Verlauf beim Abschluss eingeklappt.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. VM-Test mit Originalfunktionen prueft fertige/laufende/unterbrochene Dauer, zwei Aktionen, Menueeintrag und unabhaengige Kopie des Verlaufs. Begrenzter isolierter Electron-Render mit Original-CSS bestaetigt 13px Antwortschrift, zwei Aktionsbuttons und 1px Trennlinie; Screenshot kontrolliert. Kein kompletter App-E2E-Test oder Modellaufruf.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Frische oeffentliche GitHub-API bestaetigt v2.0.226 draft=false sowie Installer, latest.yml und Blockmap.

## 2026-10-25 - App-Version 2.0.227

- OpenAI Docs verwendet. Globale npm-PATH-CLI und frisches npm latest: 0.164.0; kein Upgrade erforderlich.
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Web-Groessenlimit, Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen.
- Presets, Inline-Modell/Berechtigungen, Terminalbilder, MCP-Anmeldung sowie Compaction-, Resume-, Proxy- und Konfigurationskorrekturen betrachtet. main.js exec JSON/events und app-server, preload.js IPC und renderer.js inspiziert. Installierte exec --help und app-server --help erfolgreich. Vorhandene item.started/item.completed Events jetzt im Verlauf dargestellt; keine weiteren erforderlichen Integrationsanpassungen. TUI-/experimentelle Erweiterungen zurueckgestellt, Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. VM-Test mit Originalfunktionen prueft leere/historische Verlaeufe, vorhandene Logs, Befehle mit Ausgabe und Exit-Code, Dateiaenderungen und Ausschluss von Antworttexten. Erster Testlauf wegen PowerShell-Pipe-Encoding fehlgeschlagen, mit UTF-8 wiederholt und bestanden. Kein GUI-E2E-Test oder Modellaufruf.
`n- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Frische oeffentliche GitHub-API bestaetigt v2.0.227 draft=false und Installer, latest.yml sowie Blockmap.

## 2026-10-25 - App-Version 2.0.228

- OpenAI Docs verwendet. Globale npm-PATH-CLI und frisch abgefragtes npm latest: 0.164.0; kein Upgrade erforderlich.
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Web-Groessenlimit, Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen.
- Presets, Inline-Modell/Berechtigungen, Terminalbilder, MCP-Anmeldung und Compaction-, Resume-, Windows-Proxy- und Konfigurationskorrekturen betrachtet. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js inspiziert. Installierte exec --help und app-server --help erfolgreich. Keine erforderliche Integrationsanpassung fuer CSS-Hover; TUI-/experimentelle Erweiterungen zurueckgestellt. Nutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Statuszeile und Pfeil wechseln beim Hover innerhalb von 280 ms zu Weiss und zurueck; bestehende Reduced-Motion-Regel bleibt wirksam.
- Verifikation: Begrenzter Electron-Lauf mit Original-HTML/CSS und erzwungenem Hover bestaetigt Grau (167), Zwischenwert (175), Weiss (255) und Rueckkehr zu Grau fuer Text und Pfeil. Verdeckte Fenster lieferten wegen fehlender Zeichnung keine Animation; sichtbarer begrenzter Lauf erfolgreich. Kein Modellaufruf oder kompletter App-E2E-Test.

- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Frische oeffentliche GitHub-API bestaetigt v2.0.228 draft=false sowie Installer, latest.yml und Blockmap.

## 2026-10-25 - App-Version 2.0.229

- OpenAI Docs verwendet. PATH CLI und npm stable frisch geprueft: 0.164.0; kein Upgrade erforderlich.
- Offizielle Quellen: https://developers.openai.com/codex/changelog (Node fetch HTTP 200, Weiterleitung learn.chatgpt.com/docs/changelog nach Web-Groessenlimit), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (offizielle Weiterleitungen).
- 0.164.0 Presets, Inline-Modell/Berechtigungen, Terminalbilder, MCP-Authentifizierung sowie Compaction-, Resume- und Windows-Proxy-Korrekturen betrachtet. main.js exec JSON/Sandbox/Reasoning und app-server, preload IPC und renderer Einstellungen inspiziert; exec --help und app-server --help erfolgreich. Keine erforderliche Integrationsaenderung fuer Theme-CSS; TUI und experimentelle Funktionen zurueckgestellt. Nutzereinstellungen erhalten. Externe CLI wird nicht vom Installer aktualisiert.
- Theme-Akzente fuer Senden, Composer-Umrandung, Icons und Hover; Dateisymbol dauerhaft 24 statt 17 Pixel.
- Verifikation: begrenzter Electron-Lauf mit Original-HTML/CSS bestaetigt gelben Senden-Button, gelbe Bedienicons, gelbe halbtransparente Umrandung und Icon-Groesse 24. Verdecktes Fenster animiert weitere Theme-Wechsel nicht zuverlaessig; kein voller App-E2E-Test oder Modellaufruf.
\n- Release-Verifikation: oeffentliche GitHub-API bestaetigt v2.0.229 draft=false sowie Installer, latest.yml und Blockmap; Publisher prueft SHA512.\n
## 2026-10-25 - App-Version 2.0.230

- OpenAI Docs verwendet. Installierte globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; frisch abgefragte npm dist-tags latest: 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit; Node fetch HTTP 200, Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference inklusive Weiterleitungen. Presets, Inline-Modell/Berechtigungen, Terminalbilder und MCP-Authentifizierung betrachtet. Reasoning bleibt modell-/clientabhaengig.
- Integration main.js (exec JSON, Sandbox, Reasoning, app-server Limits), preload.js IPC und renderer.js Limits inspiziert; installierte exec/app-server Hilfe gelesen. Keine fuer diesen Popover-Uebergang erforderlichen Integrationsaenderungen. Experimentelle/TUI-Erweiterungen zurueckgestellt; Einstellungen bleiben erhalten. Installer aktualisiert externe CLI nicht.
- Nutzungslimits oeffnen und schliessen mit abbrechbarer Web-Animation. Alle Schliesswege verwenden dieselbe Funktion; waehrend des Schliessens inert. Reduzierte Bewegung schaltet Animation ab.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. Begrenzter isolierter Electron-Test prueft Zwischenzustand der Ausblendung, vollstaendiges Schliessen, schnelles Wiederoeffnen und reduzierte Bewegung erfolgreich. Verstecktes Diagnosefenster lieferte wegen gedrosselter Animation keinen sinnvollen Zwischenzustand; sichtbarer begrenzter Lauf erfolgreich und beendet. Kein Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich. Oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.230.

## 2026-10-25 - App-Version 2.0.231

- OpenAI Docs verwendet. Frisch gepruefte installierte globale npm-PATH-CLI und npm latest: 0.164.0. Kein Upgrade erforderlich.
- Offizielle CLI- und Konfigurationsreferenz via Web mit Weiterleitungen gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Changelog via Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog (Web-Groessenlimit). 0.164.0 Presets, Inline-Modell/Berechtigungen, Terminalbilder, MCP-Authentifizierung, Resume-/Compaction-/Proxy-/Konfigurationskorrekturen betrachtet.
- main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js inspiziert. Installierte exec/app-server Hilfe erfolgreich. Keine erforderlichen Integrationsaenderungen fuer diese Verlaufskarte; experimentelle/TUI-Erweiterungen zurueckgestellt. Nutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Verlaufcontainer transparent und fuer Zeiger durchlaessig, Karte weiter bedienbar. Capture-pointerdown ausserhalb der Karte schliesst mit vorhandener Animation; Verlaufbutton bleibt vom Handler ausgenommen.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. VM-Test mit Originalhandler prueft Klick ausserhalb/oberhalb, innerhalb, Verlaufbutton und verborgen/schliessend. CSS-Regeln auf Transparenz und Zeigerverhalten geprueft. Kein GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API mit Cache-Buster bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.231.

## 2026-10-25 - App-Version 2.0.232

- OpenAI Docs: offizielle CLI- und Konfigurationsreferenz mit Weiterleitungen gelesen (https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference). Changelog https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog gelesen; Webtool-Groessenlimit umgangen. 0.164.0 Presets, Inline-Modell/Berechtigungen, Terminalbilder, MCP-Authentifizierung sowie Resume-/Compaction-/Proxy-/Konfigurationskorrekturen geprueft.
- Installierte globale npm-PATH-CLI 0.164.0 entspricht npm latest 0.164.0 (dist-tags frisch abgefragt); kein Upgrade erforderlich. exec/app-server Hilfe erfolgreich. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Modelle/Einstellungen inspiziert. Keine erforderlichen kompatiblen Integrationsaenderungen fuer diesen Dateibaum-Fix; TUI-/experimentelle Funktionen bewusst zurueckgestellt. Nutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Ordner erhalten keine dauerhafte on-Klasse mehr. Einzelner Ordner bleibt intern fuer Dateiaktionen ausgewaehlt, ohne multi-selected-Hintergrund; Mehrfachauswahl und aktive Datei bleiben markiert. Hover-CSS unveraendert.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. Original-updateTreeSelection in VM geprueft: einzelner Ordner ohne Markierung, aktive Datei markiert, Mehrfachauswahl zweier Ordner markiert. Initiales drawNode ebenfalls auf dateibeschraenkte on-Klasse geprueft. Kein GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.232.

## 2026-10-25 - App-Version 2.0.233

- OpenAI Docs verwendet. Installierte globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd 0.164.0; npm dist-tags frisch abgefragt: latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog gelesen (Webtool-Groessenlimit). Presets, Inline-Modell/Berechtigungen, Terminalbilder, MCP-Authentifizierung und Resume-/Compaction-/Proxy-/Konfigurationskorrekturen betrachtet.
- main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js inspiziert. Installierte exec/app-server Hilfe gelesen. Keine erforderlichen Integrationsaenderungen fuer diese Loeschbestaetigung. Experimentelle/TUI-Funktionen bewusst zurueckgestellt; Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Randloser modaler Dialog vor dem Loeschen im Chatverlauf, Chatname als Text, Abbrechen als initialer Fokus, Escape bricht nativ ab. Laufende/eingereihte Chats werden auch vor dem Bestaetigen erneut geschuetzt. Verlauf bleibt beim Bedienen des Dialogs offen.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. VM-Test mit Originalfunktionen bestaetigt unveraenderte Chats beim Oeffnen/Abbrechen, gezieltes Loeschen und Wechsel des aktiven Chats sowie Schutz eines inzwischen eingereihten Chats. Kein GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.233.

## 2026-10-25 - App-Version 2.0.234

- OpenAI Docs verwendet. Installierte globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; frisch abgefragte npm dist-tags latest: 0.164.0. Kein Upgrade erforderlich.
- Offizielle CLI- und Konfigurationsreferenz frisch mit Weiterleitungen gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog gelesen (Webtool-Groessenlimit). 0.164.0 Presets, Inline-Modell/Berechtigungen, Terminalbilder, MCP-Authentifizierung und Resume-/Compaction-/Proxy-/Konfigurationskorrekturen betrachtet.
- main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Einstellungen inspiziert; installierte exec/app-server Hilfe erfolgreich. Keine erforderlichen Integrationsaenderungen fuer diesen Symboltausch. TUI-/experimentelle Erweiterungen bewusst zurueckgestellt. Nutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Unregelmaessigen settings-SVG-Pfad durch symmetrisches Zahnrad mit runder Mitte ersetzt. Bestehende Position unten links und Menuehandler erhalten.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich; Original-Icondefinition via VM ausgewertet und Zahnrad/Kreis sowie Zuordnung und margin-top:auto des Buttons geprueft. Kein GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.234.

## 2026-10-25 - App-Version 2.0.235

- OpenAI Docs verwendet. Installierte globale npm-PATH-CLI 0.164.0; frisch abgefragtes npm latest 0.164.0. Kein Upgrade erforderlich.
- Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen; https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog (Web-Groessenlimit). Presets, Inline-Modell/Berechtigungen, Terminalbilder, MCP-Authentifizierung sowie Compaction-/Resume-/Windows-Proxy-/Konfigurationskorrekturen betrachtet.
- main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js inspiziert. Installierte exec/app-server Hilfe erfolgreich. Keine erforderlichen Integrationsaenderungen fuer diesen Menuefix. TUI-/experimentelle Erweiterungen bewusst zurueckgestellt; Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Dauerhafte Hervorhebung bei aria-expanded entfernt; Pointerwechsel auf andere Hauptmenuepunkte schliesst alte Untermenues und entfernt fremden Menuefokus. Haken als einheitliche CSS-Kontur in Textfarbe.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. Begrenzter isolierter Electron-Lauf mit Original-HTML/CSS und Original-pointerover-Handler bestaetigt transparenten geoeffneten Layout-Eintrag, Schliessen bei Pointerwechsel zu Updates und gezeichnete Hakenkontur. Kein Modellaufruf oder kompletter App-E2E-Test.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.235.

## 2026-10-25 - App-Version 2.0.236

- OpenAI Docs verwendet. Installierte globale npm-PATH-CLI 0.164.0 und frisch abgefragtes npm latest 0.164.0; kein Upgrade erforderlich.
- Offizielle CLI- und Konfigurationsreferenz mit Weiterleitungen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog gelesen (Web-Groessenlimit). 0.164.0 Presets, Inline-Einstellungen, Terminalbilder, MCP-Authentifizierung und Compaction-/Resume-/Proxy-/Konfigurationskorrekturen betrachtet.
- main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js inspiziert. Installierte exec/app-server Hilfe erfolgreich. Keine erforderlichen Integrationsaenderungen fuer diesen UI-Fix. TUI-/experimentelle Funktionen bewusst zurueckgestellt; Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- drawChanges entfernt bestehende Karten und blendet abgeschlossene sowie alte nicht gestartete Eintraege aus. Bild-title durch aria-label ersetzt; Klick und Tastatur bleiben erhalten.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. Originalfunktionen in VM pruefen abgeschlossene/unterbrochene/alte Aenderungskarten und Bild ohne title mit Klick/Enter. Kein GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.236.

## 2026-10-25 - App-Version 2.0.237

- OpenAI Docs verwendet. Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen; https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog (Web-Groessenlimit). Presets, Inline-Einstellungen, Terminalbilder, MCP-Authentifizierung sowie Resume-/Compaction-/Windows-Umgebungskorrekturen betrachtet.
- Installierte globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd 0.164.0; npm dist-tags frisch abgefragt: latest 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe gelesen. main.js JSON/Sandbox/Reasoning und app-server, preload IPC sowie renderer Einstellungen inspiziert. Keine erforderlichen Integrationsaenderungen fuer die Breitenanpassung; TUI/experimentelle Funktionen zurueckgestellt, Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Automatische Seitenbreite anhand gemessener sichtbarer Textbereiche inklusive Einrueckung und Symbolplatz. MutationObserver und Resize aktualisieren; manuelle Breite hat bis zum Doppelklick Vorrang. Vorhandene Breitenlimits erhalten.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. VM mit Originalfunktion prueft lange/kurze Namen, verborgene Zeilen und manuellen Vorrang. Isolierter Electron-Aufruf lieferte keine auswertbare Ausgabe; daher kein erfolgreicher GUI-Test behauptet. Kein Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.237.

## 2026-10-25 ? Version 2.0.238
- Layout-Menue samt Normal/Kompakt entfernt; nicht mehr benoetigte data-density-Handler entfernt. Vorhandene Darstellungseinstellung bleibt erhalten.
- CLI installiert und npm stable: 0.164.0, kein Upgrade erforderlich. Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Webtool-Groessenlimit; Node fetch HTTP 200, Weiterleitung learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference.
- 0.164.0: Presets, Inline-Modell/Berechtigungen, Bildvorschau, MCP-Anmeldung, Resume-/Kompaktierungs- und Windows-Proxykorrekturen betrachtet. Integration main.js exec --json, Sandbox/Reasoning, app-server, preload.js IPC und renderer.js inspiziert. Keine fuer diese Menueentfernung notwendige kompatible Integrationsaenderung. Experimentelle/modellabhaengige Erweiterungen vertagt; Benutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Verifikation: node --check renderer.js; statische Menuepruefung auf entfernten Layout-Zweig und vorhandene Themes/Updates erfolgreich. Installierte exec --help und app-server --help erfolgreich. Kein Modell-/Konto-RPC und kein GUI-E2E-Test ausgefuehrt.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive Installer-Hashabgleich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Release-Dateien fuer v2.0.238.

## 2026-10-25 - Version 2.0.239
- OpenAI Docs: offizielle CLI- und Konfigurationsreferenz frisch mit Weiterleitungen gelesen; Changelog via Node fetch HTTP 200 nach learn.chatgpt.com/docs/changelog gelesen (Web-Groessenlimit). Quellen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installierte PATH-CLI und npm latest: 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe erfolgreich; main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung, Resume-/Compaction-/Windows-Proxykorrekturen betrachtet. Keine notwendigen Integrationsaenderungen fuer diesen Dateibaumfix; experimentelle/modellabhaengige Erweiterungen bewusst vertagt. Einstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Dateibaum: Konturordner, violette templates, Python-Pakete anhand __init__.py, gruene HTML-Codezeichen, vorhandenes Python-Farblogo. Schrift 16px, Symbole 20px, Zeilen 30px, abgerundete Auswahl.
- Verifikation: Node-Syntaxchecks renderer.js, main.js, preload.js erfolgreich. Kein vollstaendiger GUI-E2E-Test oder Modellaufruf.
- Zusatzverifikation: Original-Iconfunktionen via Node VM erfolgreich auf HTML, Python, templates und __init__.py-Pakete geprueft. Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und drei Release-Assets fuer v2.0.239.

## 2026-10-25 - Version 2.0.240
- OpenAI Docs verwendet. Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen; https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach learn.chatgpt.com/docs/changelog (Webtool-Groessenlimit).
- Installierte globale npm-PATH-CLI und npm dist-tags latest: 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe erfolgreich; main.js exec JSON/Sandbox/Reasoning und app-server sowie preload.js IPC und renderer.js inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung und Resume-/Compaction-/Windows-Proxykorrekturen betrachtet. Keine erforderliche Integrationsaenderung fuer die Editoroptik; experimentelle/modellabhaengige Erweiterungen vertagt. Installer aktualisiert externe CLI nicht.
- Editor: gebuendelte JetBrains Mono Medium mit OFL, 13px/22px, dunkler Hintergrund und IDE-Syntaxpalette, dezente Zeilennummern. Java-Sprachzuordnung ergaenzt. Neue Schriftgroessen-Praeferenz cn_fs_v3 startet entsprechend der angeforderten Vorlage; alte Praeferenz bleibt gespeichert. Strg+0 setzt 13px.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. Isolierter, zeitlich begrenzter Electron-Lauf mit Original-HTML bestaetigt Fontladung, 13px Eingabe und Overlay, 22px Zeilenhoehe sowie Java-Annotation und Schluesselwort-Highlighting. GPU-Diagnosemeldung bei beendetem Hintergrundfenster; Pruefwerte erfolgreich. Kein Modellaufruf oder vollstaendiger App-E2E-Test.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.240.

## 2026-10-25 - Version 2.0.241
- OpenAI Docs verwendet; offizielle CLI und Konfigurationsreferenz frisch mit Weiterleitungen gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach learn.chatgpt.com/docs/changelog gelesen (Webtool-Groessenlimit). 0.164.0 Presets, Inline-Einstellungen, Terminalbilder und MCP-Authentifizierung betrachtet.
- Installierte globale npm-PATH-CLI und npm latest 0.164.0; kein Upgrade erforderlich. exec/app-server Hilfe erfolgreich. main.js exec JSON/Sandbox/Reasoning, preload.js IPC und renderer.js Einstellungen inspiziert. Keine erforderliche Integrationsaenderung fuer den Projektkopf. Experimentelle/modellabhaengige Funktionen zurueckgestellt; Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Projektkopf mit Klapppfeil, Konturordner/Abzeichen, 14px Name und 12px grauem Pfad. Separater Pfeil klappt den Baum, Name behaelt Ordnerauswahl.
- Verifikation: node --check renderer/main/preload erfolgreich. Isoliertes zeitbegrenztes Electron prueft Original-HTML/CSS: Pfeil vorhanden, Name 14px rgb(213,215,220), Pfad rgb(119,125,136). GPU-Diagnose beim Beenden; Pruefwerte erfolgreich. Kein vollstaendiger GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Release-Assets fuer v2.0.241.

## 2026-10-25 - Version 2.0.242
- OpenAI Docs verwendet. Offizielle CLI und Konfigurationsreferenz frisch mit Weiterleitungen gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach learn.chatgpt.com/docs/changelog gelesen (Web-Groessenlimit).
- Installierte globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe erfolgreich. main.js exec --json, Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Integration inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung, Compaction/Resume/Windows-Proxykorrekturen betrachtet. Keine erforderliche Integrationsaenderung fuer die Titelleiste; experimentelle und TUI-Funktionen vertagt, Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Logo, Hamburger-Hauptmenue mit fuenf Kategorien, Ordnername und dynamische Initialen-Kachel. Ordnerauswahl per Projektname. Tastaturnavigation und Escape bleiben erhalten.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. Isoliertes zeitbegrenztes Electron mit Original-HTML/CSS und Original-Menuefunktionen prueft fuenf Kategorien, Untermenue, Befehlsausfuehrung, Schliessen, Logo, 40px Leiste und blauen Kachelverlauf. Kein vollstaendiger App-E2E-Test oder Modellaufruf.
- Release-Verifikation: Oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.242; Publish-Update.ps1 inklusive Hashabgleich abgeschlossen.

## 2026-10-25 - Version 2.0.243
- OpenAI Docs verwendet. CLI und Konfigurationsreferenz frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (offizielle Weiterleitungen). Changelog https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog gelesen, da Webtool-Groessenlimit.
- Installierte globale npm-PATH-CLI und frisch abgefragtes npm dist-tags latest: 0.164.0; kein Upgrade erforderlich. Installierte exec/app-server Hilfe erfolgreich. main.js exec --json, Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Einstellungen inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung und Resume-/Compaction-/Windows-Proxykorrekturen betrachtet. Keine erforderlichen Integrationsaenderungen fuer diesen Menuefix; TUI/experimentelle Erweiterungen bewusst vertagt. Einstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Hauptmenuekategorien in einer waagerechten Reihe; Befehle darunter, Kategorien bleiben sichtbar. Links-/Rechtspfeile zur Tastaturnavigation ergaenzt.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. Neuer isolierter, zeitbegrenzter Electron-Test mit Original-HTML/CSS und Original-Menuefunktionen bestaetigt fuenf Kategorien mit gleicher y-Position und ohne Ueberlappung, Befehle unter der Reihe, Befehlsausfuehrung und Schliessen. Kein Modellaufruf oder vollstaendiger App-E2E-Test.
- Release-Verifikation: Publish-Update.ps1 inklusive Hashabgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.243.

## 2026-10-25 - Version 2.0.244
- OpenAI Docs verwendet; offizielle Quellen frisch abgerufen und gelesen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (HTTP 200 mit Weiterleitungen nach learn.chatgpt.com).
- Installierte globale npm-PATH-CLI 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe erfolgreich. main.js exec --json, stdin, Bilder, Sandbox/Reasoning und app-server sowie preload.js IPC und renderer.js Einstellungen inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung und Resume-/Compaction-/Windows-Proxykorrekturen betrachtet. Keine erforderliche kompatible Integrationsaenderung fuer diese CSS-Anpassung; TUI/experimentelle Erweiterungen bewusst vertagt, Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Linker Dateibaum: Schrift 16 auf 14px, Zeilenhoehe 30 auf 27px, Symbole 20 auf 18px und Abstand 9 auf 7px reduziert.
- Verifikation: Neuer isolierter zeitbegrenzter Electron/Chromium-Lauf mit Original-CSS bestaetigt berechnete Schrift 14px, Zeilenhoehe 27px und Symbolbreite 18px. Node-Syntaxchecks main/preload/renderer erfolgreich. Kein Modellaufruf oder vollstaendiger App-E2E-Test.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Assets (Installer, latest.yml, Blockmap) fuer v2.0.244.

## 2026-10-25 - Version 2.0.245
- OpenAI Docs verwendet. Offizielle CLI und Konfigurationsreferenz frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog gelesen (Webtool-Groessenlimit).
- Installierte npm-PATH-CLI und npm dist-tags latest: 0.164.0; kein Upgrade erforderlich. exec/app-server Hilfe gelesen. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Einstellungen inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung, Resume-/Compaction-/Windows-Proxykorrekturen betrachtet. Keine notwendige Integrationsaenderung fuer diesen Symbolfix; TUI/experimentelle Funktionen vertagt, Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Projektkopf verwendet windowsFolderIcon wie die Unterordner; zusaetzliches Abzeichen entfernt, Symbolgroesse 18px.
- Verifikation: Node-VM prueft Originalfunktionen setProj/windowsFolderIcon auf identisches SVG und erhaltenen Namen; CSS-Abzeichen entfernt. Node-Syntaxchecks renderer/main/preload erfolgreich. Kein GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.245.

## 2026-10-25 - Version 2.0.246
- OpenAI Docs verwendet. Offizielle CLI und Konfigurationsreferenz frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog gelesen (Webtool-Groessenlimit).
- Installierte globale npm-PATH-CLI und npm dist-tags latest 0.164.0; kein Upgrade erforderlich. exec/app-server Hilfe gelesen. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Einstellungen inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung und Resume-/Compaction-/Windows-Proxykorrekturen betrachtet. Keine erforderliche Integrationsaenderung fuer diese UI-Entfernung; TUI/experimentelle Funktionen vertagt. Nutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Workspace-Hoverkarte und Projekt-Klapppfeil samt CSS und Ereignisbehandlung entfernt. Dateibaum bleibt offen; Ordnerauswahl ueber Projektname bleibt erhalten.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. Statische Pruefung bestaetigt keine Referenzen auf Tooltip, Toggle oder alten Klappzustand und erhaltene Ordnerauswahl. Kein GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.246.

## 2026-10-25 - Version 2.0.247
- OpenAI Docs verwendet. Offizielle Quellen frisch gelesen (HTTP 200 mit Weiterleitungen): https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference.
- Globale npm-PATH-CLI und npm dist-tags latest: 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe, main.js JSON/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Einstellungen inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung und Resume-/Compaction-/Windows-Proxykorrekturen betrachtet. Keine erforderliche Integrationsaenderung fuer CSS; TUI/experimentelle Funktionen vertagt, Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Chatstart vergroessert: 16px Schrift, 38px Chatzeilen, 80px Kopf, 30px Symbolschaltflaechen mit 18px Symbolen; Zeitangaben 14px und Alle-Chats-Link 15px.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Neuer isolierter zeitbegrenzter Electron-Lauf mit Original-HTML/CSS bestaetigt 16px Schrift, 38px Zeilen, 80px Kopf und 30px Schaltflaechen. GPU-Diagnose beim Beenden; Pruefwerte erfolgreich. Kein Modellaufruf oder vollstaendiger GUI-E2E-Test.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.247.

## 2026-10-25 - Version 2.0.248
- OpenAI Docs verwendet. Offizielle CLI und Konfigurationsreferenz frisch mit Weiterleitungen gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach learn.chatgpt.com/docs/changelog gelesen (Webtool-Groessenlimit).
- Installierte npm-PATH-CLI und npm latest: 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe erfolgreich. main.js exec JSON/Sandbox/Reasoning und Konto-app-server, preload.js IPC sowie renderer.js Iconinitialisierung inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung und Resume-/Compaction-/Windows-Proxykorrekturen betrachtet. Keine erforderliche Integrationsaenderung fuer die Icongroesse. TUI-spezifische und experimentelle Erweiterungen bewusst vertagt; Einstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Suchsymbol in der Aktivitaetsleiste von 17 auf 24px vergroessert. Originale SVG-Initialisierung und zentrierte Flexdarstellung geprueft; Node-Syntaxchecks erfolgreich. Kein GUI-E2E-Test oder Modell-/Kontoaufruf.

## 2026-10-25 - Version 2.0.249
- OpenAI Docs verwendet. Offizielle CLI und Konfigurationsreferenz frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog https://developers.openai.com/codex/changelog via Node fetch HTTP 200 nach learn.chatgpt.com/docs/changelog gelesen (Webtool-Groessenlimit).
- Installierte globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd und npm dist-tags latest: 0.164.0; kein Upgrade erforderlich. exec/app-server Hilfe erfolgreich. main.js exec JSON/Sandbox/Reasoning und Konto-app-server, preload.js IPC sowie renderer.js inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung und Resume-/Compaction-/Windows-Proxykorrekturen betrachtet. Keine erforderliche Integrationsaenderung fuer diesen Resize-Fix; TUI/experimentelle Funktionen und weitere modellabhaengige Reasoning-Stufen vertagt. Nutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Linke Trennlinie verwendet Startbreite plus Mausdelta statt absoluter Fensterposition. Manuelle Breite deaktiviert Inhaltsautomatik sofort und wird beim Neustart respektiert. Abbruch speichert die aktuelle Breite ohne Sprung.
- Verifikation: Node-VM mit Original-Handlern prueft unveraenderte Mausposition, exaktes Drag-Delta, Loslassen, pointercancel, Mindestbreite, gespeicherte Breite und Doppelklick-Automatik. Alle erfolgreich; Node-Syntaxchecks renderer/main/preload erfolgreich. Kein GUI-E2E-Test oder Modell-/Kontoaufruf.
- Release-Verifikation: Publish-Update.ps1 abgeschlossen; frische oeffentliche GitHub-API bestaetigt draft=false und alle drei Assets fuer v2.0.249.

## 2026-10-25 - Version 2.0.250
- OpenAI Docs: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference frisch mit Weiterleitungen gelesen. Changelog https://developers.openai.com/codex/changelog per Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog gelesen (Webtool-Groessenlimit).
- Installierte globale npm-PATH-CLI und npm dist-tags latest: 0.164.0; kein Upgrade erforderlich. exec/app-server Hilfe erfolgreich. main.js exec JSON/Sandbox/Reasoning und Konto-app-server, preload.js IPC und renderer.js Einstellungen inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung sowie Resume/Compaction/Windows-Proxykorrekturen geprueft. Keine erforderliche Integrationsaenderung fuer diese CSS-Anpassung; TUI/experimentelle und modellabhaengige Funktionen vertagt. Nutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Minimap und Viewport-Markierung transparent und ohne Rahmen, auch bei Hover; Navigation unveraendert.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Begrenzter isolierter Electron-Lauf mit Original-CSS bestaetigt beide Hintergruende rgba(0,0,0,0) und Rahmen 0px. Erster Diagnoselauf wegen fremdem Stylesheet-Zugriff fehlgeschlagen; isolierte CSS-Pruefung erfolgreich. Kein vollstaendiger GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.250.

## 2026-10-25 - Version 2.0.251
- OpenAI Docs verwendet. Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Node fetch HTTP 200, Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (Webtool mit offiziellen Weiterleitungen).
- Installierte npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0. npm dist-tags latest: 0.164.0; kein Upgrade erforderlich. Installierte exec/app-server Hilfe erfolgreich. main.js exec --json, Sandbox, Reasoning und app-server-Kontoabfragen, preload.js IPC und renderer.js Modelle/Einstellungen inspiziert.
- Changelog 0.164.0: Presets, Inline-Modell-/Berechtigungsauswahl, Terminalbilder, MCP-Anmeldung, Compaction-/Resume- und Windows-Proxykorrekturen geprueft. Keine erforderliche Integrationsaenderung fuer diesen UI-Fix. TUI-spezifische und experimentelle Erweiterungen bewusst vertagt; benutzerdefinierte Modelle und Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Drei-Striche-Hauptmenuesymbol samt Navigationselement und spezifischer CSS-Regel entfernt. Ordnerkopf steht direkt neben dem Logo.
- Verifikation: node --check renderer.js/main.js/preload.js erfolgreich. Frischer isolierter, versteckter und zeitbegrenzter Electron-Layoutcheck mit Original-HTML/CSS bestaetigt null Menueschaltflaechen und title-logo/title-project als direkte Nachbarn, Projektbreite 122px. Erster Diagnoselauf lieferte kein auswertbares Ergebnis; korrigierter Lauf mit Ergebnisdatei erfolgreich. Kein vollstaendiger App-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 mit SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Release-Assets fuer v2.0.251.

## 2026-10-25 - Version 2.0.252
- OpenAI Docs verwendet. CLI und Konfigurationsreferenz frisch per Webtool mit offiziellen Weiterleitungen gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog per Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog gelesen (Webtool-Groessenlimit).
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd und npm dist-tags latest: 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe, main.js JSON/Sandbox/Reasoning und Konto-app-server, preload.js IPC sowie renderer.js Einstellungen inspiziert. Presets, Inline-Einstellungen, Terminalbilder, MCP-Anmeldung und Resume/Compaction/Windows-Proxykorrekturen geprueft; keine erforderliche Integrationsaenderung fuer die Initialenentfernung. TUI/experimentelle Funktionen vertagt; Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Bereits vorbereitete Entfernung der Initialen-Kachel in index.html/renderer.js geprueft und fuer die Veroeffentlichung abgeschlossen; deutsche Versionshinweise korrigiert.
- Verifikation: Originalfunktion setProj mit Projektpfad und Leerzustand in Node-VM erfolgreich; Titelbutton enthaelt nur Projektname und Auswahlpfeil. Node-Syntaxchecks main/preload/renderer erfolgreich. Kein GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Release-Assets fuer v2.0.252.

## 2026-10-25 - Version 2.0.253
- OpenAI Docs verwendet. Offizielle CLI und Konfigurationsreferenz frisch mit Weiterleitungen gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 (https://learn.chatgpt.com/docs/changelog) gelesen.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd und npm dist-tags latest: 0.164.0; kein Upgrade erforderlich. exec/app-server Hilfe sowie main.js JSON/Sandbox/Reasoning und Konto-app-server, preload.js IPC und renderer.js Einstellungen inspiziert. Presets, Inline-Auswahl, Terminalbilder, MCP-Anmeldung, Resume/Compaction und Windows-Proxykorrekturen geprueft. Keine erforderliche Integrationsaenderung fuer diese Logoanpassung; TUI/experimentelle Funktionen bewusst vertagt. Nutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Titelleistenlogo von 16 auf 28 Pixel vergroessert.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Frischer versteckter, zeitbegrenzter Electron-Test mit Original-HTML/CSS bei Fensterbreiten 1280 und 800 bestaetigt 28x28 Pixel, innerhalb der Titelleiste und ohne Ueberlappung mit Projektbutton. Kein Modellaufruf oder vollstaendiger App-E2E-Test.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Assets fuer v2.0.253.


## 2026-10-25 - Version 2.0.254

- Frisch geprueft: globale npm-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd; installiert 0.164.0, npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference; Weiterleitungen nach learn.chatgpt.com verfolgt. Changelog wegen Webtool-Groessenlimit separat frisch per HTTPS abgerufen und gelesen (HTTP 200).
- 0.164.0: TUI-Presets und Inline-Modell-/Berechtigungsauswahl betreffen die eigene exec-Oberflaeche nicht. Proxy-Authentifizierung und Compaction-Korrekturen sind CLI-intern. Keine erforderliche Integrationsanpassung festgestellt. Weitere modellabhaengige Reasoning-Stufen ohne gezielte Modellpruefung vertagt.
- main.js, preload.js und renderer.js: externe CLI, exec --json, stdin, Bilder, Sandbox-/Reasoning-Validierung, JSON-Ereignisse und app-server-Kontoanbindung geprueft. exec --help und app-server --help abgerufen; keine echten Modellaufrufe oder Konto-RPCs. Benutzerkonfiguration unveraendert.
- UI: Composer-Aussenlinie samt Akzent- und Fokus-Farbregeln entfernt, Innenabstand zum Ausgleich des bisherigen 1px-Rahmens angepasst. Tastaturfokus der Bedienelemente bleibt erhalten.
- Verifikation: Node-Syntaxpruefungen erfolgreich. Isolierte Electron/Chromium-Fixture mit Original-CSS: Rahmen 0px in leerem/bestehendem Chat jeweils mit/ohne Fokus, Exit 0. GPU-Diagnosemeldungen ohne Abbruch. Keine visuelle Screenshot-Pruefung. Keine Codex-Funktionsaenderung behauptet; Installer aktualisiert externe CLI nicht.

## 2026-10-25 - Version 2.0.255

- Frischer Codex-Check: globale npm-Installation C:/Users/julia/AppData/Roaming/npm/codex.cmd, installiert 0.164.0, npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen: https://developers.openai.com/codex/changelog (frisch mit curl -L gelesen, Webtool-Groessenlimit umgangen), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (offizielle Weiterleitungen verfolgt).
- 0.164.0: Presets, Inline-Modell-/Berechtigungswahl und Terminal-Bildvorschau sind TUI-Funktionen; Compaction-, Proxy- und Konfigurationskorrekturen sind CLI-intern. Keine notwendige kompatible Anpassung fuer diese Dateisymbol-Aenderung festgestellt. Modellabhaengige neue Optionen weiterhin ohne gezielte Modellvalidierung vertagt.
- Integration in main.js, preload.js und renderer.js erneut gelesen: exec --json, stdin, Bilder, Sandbox-/Reasoning-Validierung, JSON-Ereignisse und app-server-Kontoabfragen. exec --help und app-server --help gegen installierte CLI geprueft. Keine echten Modellaufrufe oder Konto-RPCs ausgefuehrt. Globale Einstellungen unveraendert.
- UI: kompakte Dateisymbole nach Screenshot-Vorlage fuer JavaScript, Markdown, JSON, HTML/XML, Bilder, YAML, Shellskripte, Schriften, Text und .gitignore; Baum-Symbolgroesse 16px. Weitere vorhandene Sprachlogos bleiben verfuegbar.
- Verifikation: Node-Syntaxchecks fuer renderer.js, main.js und preload.js erfolgreich; isolierte Electron-Fixture erzeugt 16 von 16 erwarteten SVG-Symbolen ohne externe Bildabhaengigkeit, Exit 0. Screenshot der Symbole geprueft. Installer aktualisiert externe Codex-CLI nicht.

## 2026-10-25 - Version 2.0.256

- OpenAI Docs: CLI und Konfigurationsreferenz frisch mit offiziellen Weiterleitungen gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog per Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog gelesen (Webtool-Groessenlimit).
- Globale npm-PATH-CLI 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. Installierte exec/app-server Hilfe geprueft. main.js exec JSON/Reasoning/Sandbox und app-server, preload.js IPC, renderer.js Modelle/Einstellungen inspiziert. Presets, Inline-Einstellungen und Terminalbilder sind TUI-Funktionen; Resume/Compaction/Proxykorrekturen CLI-intern. Keine erforderliche Integrationsaenderung fuer diesen CSS-Fix; experimentelle und modellabhaengige Optionen ohne gezielte Validierung vertagt. Nutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- Titelleiste einheitlich #353535 statt blaugruenem Verlauf.
- Verifikation: isolierter begrenzter Electron-Lauf mit Original-CSS bestaetigt rgb(53, 53, 53) und backgroundImage none. Node-Syntaxchecks main/preload/renderer erfolgreich. Kein Modellaufruf oder vollstaendiger GUI-E2E-Test.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API bestaetigt draft=false und alle drei Assets fuer v2.0.256.

## 2026-10-25 - Version 2.0.257

- Frische offizielle Quellen: https://developers.openai.com/codex/changelog (Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog, Webtool-Groessenlimit umgangen), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (Weiterleitungen verfolgt).
- Installierte globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; npm dist-tags latest: 0.164.0. Kein Upgrade erforderlich. exec --help und app-server --help geprueft.
- main.js exec --json, stdin, Bilder, Sandbox/Reasoning-Validierung und app-server, preload.js IPC sowie renderer.js Modelle/Einstellungen inspiziert. Presets, Inline-Auswahl und Terminalbilder betreffen TUI; keine erforderliche Integrationsanpassung fuer diesen CSS-Fix. Modellabhaengige/experimentelle Optionen ohne gezielte Modellpruefung vertagt. Nutzereinstellungen erhalten, keine Modellaufrufe/Konto-RPCs. Installer aktualisiert externe CLI nicht.
- Linke Titelleistenflaeche von no-drag auf drag umgestellt; bestehende no-drag-Regeln fuer Bedienelemente und aktive Suche erhalten.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Erster temporaerer Electron-Test hatte einen falschen Modulimport und wurde beendet; korrigierter isolierter, zeitlich begrenzter Electron-Lauf mit Original-CSS erfolgreich: links drag, Projekt/Suche/Fensterknopf no-drag und aktive Suche no-drag. GPU-Diagnose ohne Abbruch. Kein manueller nativer Zieh-E2E-Test.


## 2026-10-25 - Version 2.0.258

- OpenAI Docs: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference frisch mit Weiterleitungen gelesen. https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 nach https://learn.chatgpt.com/docs/changelog gelesen.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0, npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe und Integration in main.js, preload.js, renderer.js inspiziert: JSON-Ereignisse, stdin/Bilder, Sandbox/Reasoning und Konto-IPC.
- Presets, Inline-Auswahl und Terminalbilder sind TUI-Funktionen; Resume/Compaction/Proxy-Korrekturen CLI-intern. Keine notwendige Integrationsaenderung fuer diesen UI-Fix. Experimentelle/modellabhaengige Optionen ohne gezielte Modellvalidierung vertagt. Nutzereinstellungen erhalten; Installer aktualisiert externe CLI nicht.
- UI: Hinweis Projektdateien durchsuchen bei leerem Suchbegriff entfernt; Ordnerhinweis und Suchergebnisse bleiben erhalten.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich; leere Suche kehrt nach Leeren des Ergebnisfelds zurueck. Kein GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Assets fuer v2.0.258.

## 2026-10-25 - Version 2.0.259

- Offizielle OpenAI Docs frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen; https://developers.openai.com/codex/changelog wegen Webtool-Groessenlimit per Node fetch gelesen (HTTP 200, learn.chatgpt.com/docs/changelog).
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec --help und app-server --help frisch geprueft.
- main.js exec --json, stdin, Bilder, Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Einstellungen/JSON-Ereignisse inspiziert. Neue Presets/Inline-Auswahl/Terminalbilder betreffen TUI; Compaction/Proxykorrekturen CLI-intern. Keine notwendige Integrationsanpassung fuer Textkorrekturen. Experimentelle/modellabhaengige Optionen ohne Modellvalidierung vertagt. Nutzerkonfiguration unveraendert; Installer aktualisiert externe CLI nicht.
- Deutsche Sonderzeichen in Release-Historie, Loeschdialog und Minimap-Hinweis korrigiert. UTF-8-Vorgabe in AGENTS.md hinterlegt.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich; beide Release-JSONs geparst und auf Fragezeichen/Ersatzzeichen geprueft, deutsche Loeschdialogtexte bestaetigt. Kein GUI-E2E-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.259.

## 2026-10-26 - Version 2.0.261

- OpenAI Docs frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen. Changelog https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe frisch geprueft. Integration main.js (exec JSON, stdin, Bilder, Sandbox/Reasoning, app-server), preload.js IPC und renderer.js inspiziert.
- Presets, Inline-Auswahl und Terminalbilder betreffen TUI; Compaction/Resume/Proxykorrekturen CLI-intern. Keine notwendige Integrationsaenderung fuer die Scrollanimation. Modellabhaengige/experimentelle Optionen ohne gezielte Modellvalidierung vertagt; Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Editor-Mausrad mit zeitbasierter exponentieller Annaeherung, synchronen Code-/Zeilennummern-/Minimap-Positionen, direktem Richtungswechsel und Abbruch bei Eingabe, Klick und Dateiumschaltung. Praezise Scrollereignisse und reduzierte Bewegung bleiben direkt.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich; isolierte Node-VM mit Originalfunktionen prueft Easing, Akkumulation, Richtungswechsel, Trackpad, reduzierte Bewegung, Grenzen, Abbruch und Synchronisationsaufrufe. Kein visueller GUI-Test oder Modellaufruf.

## 2026-10-26 - Version 2.0.262

- OpenAI Docs frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen. Changelog https://developers.openai.com/codex/changelog wegen Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe frisch geprueft. main.js exec JSON/stdin/Bilder/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Ereignisverarbeitung inspiziert.
- Presets, Inline-Auswahl und Terminalbilder betreffen TUI; Resume/Compaction/Proxykorrekturen CLI-intern. Keine notwendige Integrationsanpassung fuer diese Scrollaenderung. Experimentelle/modellabhaengige Optionen ohne gezielte Modellvalidierung vertagt. Nutzerkonfiguration erhalten; Installer aktualisiert externe CLI nicht.
- Exponentielle Scrollannaeherung durch exakt zeitbasierte kritisch gedaempfte Feder mit kontinuierlicher Geschwindigkeit und eigener Subpixelposition ersetzt. Sanfte Beschleunigung und laengeres Auslaufen ohne Nachfedern; direkte Richtungswechsel und Abbruch erhalten.
- Verifikation: Node-Syntaxchecks renderer/main/preload erfolgreich. Frische isolierte Node-VM mit Originalfunktionen und gerundeten Textarea-Offsets prueft 60/120/144 Hz, sanften Start, Endposition, Akkumulation, Richtungswechsel, Abbruch, Trackpad, reduzierte Bewegung, Grenzen und Synchronisationsaufrufe. Kein visueller GUI-Test und kein Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und alle drei Assets fuer v2.0.262.

## 2026-10-26 - Version 2.0.263

- OpenAI Docs frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe frisch geprueft. main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Einstellungen/Ereignisse inspiziert.
- Presets, Inline-Auswahl und Terminalbilder betreffen TUI; Compaction/Resume/Proxykorrekturen CLI-intern. Keine notwendige Integrationsanpassung fuer diesen UI-Fix. Experimentelle/modellabhaengige Optionen ohne gezielte Modellvalidierung vertagt; Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Fortschrittslinie aus Updates-Button samt CSS-Animation und ungenutzter Statusanbindung entfernt; Fortschritt im Dialog bleibt erhalten.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich; keine Referenzen auf entfernten Fortschrittsbalken in HTML/Renderer. Release-JSON auf UTF-8-Ersatzzeichen und beschaedigte Fragezeichen geprueft. Kein GUI-E2E-Test oder Modellaufruf.

## 2026-10-26 - Version 2.0.264

- Offizielle OpenAI Docs frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog https://developers.openai.com/codex/changelog wegen Webtool-Groessenlimit per Node fetch gelesen (HTTP 200, https://learn.chatgpt.com/docs/changelog).
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe frisch geprueft; main.js JSON/stdin/Bilder/Sandbox/Reasoning und Konto-app-server, preload.js IPC sowie renderer.js Einstellungen/Ereignisse inspiziert.
- Presets, Inline-Auswahl und Terminalbilder betreffen TUI; Compaction/Resume/Proxykorrekturen CLI-intern. Keine erforderliche Integrationsanpassung fuer diesen CSS-Fix. Experimentelle/modellabhaengige Optionen ohne gezielte Modellvalidierung vertagt; Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Minimap-Positionsmarkierung dauerhaft transparent, einschliesslich Hover und Drag; Navigationslogik unveraendert.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich; CSS-Regeln geprueft: genau eine transparente Positionsmarkierungsregel und keine Hover-/Drag-Ueberschreibung. Release-JSON geparst und auf Ersatzzeichen geprueft. Kein visueller GUI-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und alle drei Assets fuer v2.0.264.

## 2026-10-26 - Version 2.0.265

- Offizielle OpenAI Docs frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch gelesen (HTTP 200, https://learn.chatgpt.com/docs/changelog).
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec/app-server Hilfe frisch geprueft; main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Einstellungen inspiziert.
- Presets und Inline-Modell-/Berechtigungsauswahl betreffen TUI; Compaction/Resume/Windows-Umgebungskorrekturen CLI-intern. Keine erforderliche Integrationsanpassung fuer das Projektmenue. Experimentelle/modellabhaengige Optionen ohne gezielte Validierung vertagt; Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Projektname neben dem Logo oeffnet ein randloses Menue mit Neues Projekt oeffnen. Ordnerdialog erlaubt bestehende und neue Ordner; no-drag fuer Button und Inhalt explizit. Ordnerauswahl verhindert Doppelaufrufe und behandelt Ladefehler.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Frischer isolierter begrenzter Electron-Lauf bestaetigt Menue, Fokus, Ordneraktion, Umschalten, no-drag und randlose Darstellung. Nativer Ordnerdialog nicht manuell durchgeklickt; kein Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.265.

## 2026-10-26 - Version 2.0.266
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog (Node fetch nach Webtool-Groessenlimit), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (Weiterleitungen verfolgt).
- Installierte globale npm-PATH-CLI: C:/Users/julia/AppData/Roaming/npm/codex.cmd, codex-cli 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec --help und app-server --help erfolgreich.
- main.js exec JSON/Sandbox/Reasoning, preload.js IPC und renderer.js Einstellungen inspiziert. 0.164.0 Presets, Inline-Auswahl und Terminalbilder sind TUI-Funktionen; Compaction/Resume/Proxy-Korrekturen CLI-intern. Keine erforderlichen Integrationsaenderungen fuer diese Darstellung. Modellabhaengige und experimentelle Optionen ohne Modellvalidierung bewusst vertagt. Nutzerauswahl erhalten; Installer aktualisiert externe CLI nicht.
- Verifikation: Node-Syntaxcheck renderer.js erfolgreich. Isolierter, zeitlich begrenzter Electron-Test: Oeffnen, animiertes Schliessen, Escape, Aussenklick und erneutes Oeffnen erfolgreich; Screenshot visuell geprueft. Kein Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Release-Dateien fuer v2.0.266.

## 2026-10-26 - Version 2.0.267
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen; https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch (HTTP 200, learn.chatgpt.com/docs/changelog).
- Globale npm-PATH-Installation C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich; exec --help und app-server --help erfolgreich.
- main.js exec JSON, Sandbox, Reasoning, stdin und Bilder, preload.js IPC und renderer.js Einstellungen/Ereignisse inspiziert. Presets, Inline-Auswahl und Terminalbilder betreffen TUI; Compaction/Resume/Proxykorrekturen CLI-intern. Keine erforderliche Integrationsanpassung fuer diesen CSS-Fix. Experimentelle und modellabhaengige Erweiterungen ohne Modellvalidierung vertagt; Nutzereinstellungen erhalten. Installer aktualisiert externe CLI nicht.
- Minimap-Card randlos mit transparentem Ruhezustand, 18 Prozent Deckkraft bei Hover und 28 Prozent beim Klicken/Ziehen. Reduzierte Bewegung beachtet.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Frischer begrenzter isolierter Electron-Test bestaetigt berechnete Farben fuer Ruhe, Hover, Drag und Verlassen. Fuer deterministische Farbpruefung Transition deaktiviert; kein vollstaendiger GUI-End-to-End-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.267.

## 2026-10-26 - Version 2.0.268
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen; https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec --help und app-server --help erfolgreich.
- main.js exec JSON/stdin/Bilder/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Modelle/Einstellungen und Auftragsverarbeitung inspiziert. Presets, Inline-Auswahl und Terminalbilder betreffen TUI; Compaction/Resume/Windows-Proxykorrekturen CLI-intern. Keine notwendige Integrationsanpassung fuer diese Navigation. Experimentelle/modellabhaengige Optionen ohne Modellvalidierung vertagt; Nutzerkonfiguration erhalten. Installer aktualisiert externe CLI nicht.
- Zurueck-Pfeil links neben Codex nur im befuellten Chat; wechselt per bestehender selectChat/newChat-Logik zur Startuebersicht. Leeren Chat wiederverwenden, wartende Chats ausnehmen, Entwuerfe erhalten, Overlays schliessen und Eingabe fokussieren.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Frische isolierte Node-VM mit Originalfunktionen prueft Sichtbarkeit, Navigation, Nachrichtenerhalt, Fokus, Overlay-Schliessen, fehlenden leeren Chat und Schutz wartender Chats. Kein visueller GUI-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Release-Dateien fuer v2.0.268.

## 2026-10-26 - Version 2.0.269

- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec --help und app-server --help erfolgreich.
- main.js exec JSON/stdin/Bilder/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Modelle und Ereignisse inspiziert. Presets, Inline-Auswahl und Terminalbilder betreffen TUI; Compaction/Resume/Windows-Proxykorrekturen CLI-intern. Keine notwendige Integrationsanpassung fuer diese Schriftkorrektur. Experimentelle/modellabhaengige Optionen ohne Modellvalidierung vertagt; Nutzerkonfiguration erhalten. Installer aktualisiert externe CLI nicht.
- Gemeinsame Schriftvariable fuer Verlauf, Suche und Filter von 16 auf 13 Pixel reduziert.
- Verifikation: frischer isolierter Electron-Lauf ohne Renderer-Skripte bestaetigt berechnete 13px fuer .ht, .hsub, #hs und #hfilter. Node-Syntaxchecks main/preload/renderer erfolgreich. Kein Modellaufruf. Release-Texte UTF-8 mit Unicode-Escapes geschrieben.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Release-Dateien fuer v2.0.269.

## 2026-10-26 - Version 2.0.270

- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen.
- Globale npm-PATH-CLI installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec --help und app-server --help erfolgreich; JSON, Bilder, Sandbox, Konfigurations-Overrides und stdio weiterhin vorhanden.
- main.js exec JSON/stdin/Bilder/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Einstellungen/Ereignisse inspiziert. Presets, Inline-Auswahl und Terminalbilder betreffen TUI, Compaction/Resume/Proxykorrekturen CLI-intern. Keine notwendige Integrationsanpassung. Experimentelle/modellabhaengige Optionen ohne Modellvalidierung vertagt; Nutzerkonfiguration erhalten. Installer aktualisiert externe CLI nicht.
- Editor-Einstellungsdialog samt CSS, Ereignissen und Menueeintrag entfernt. Allgemeines Einstellungsmenue bleibt erhalten; gespeicherte Editor-Darstellung wird ohne entfernte DOM-Elemente geladen.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Frische isolierte VM prueft Standardwerte und gespeicherte Minimap-, Zeilennummern- und Kompaktwerte; verbleibende Menueeintraege und Entfernung aller Dialogverweise statisch geprueft. Kein vollstaendiger GUI-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API mit Cache-Busting bestaetigt draft=false und alle drei Release-Dateien fuer v2.0.270.

## 2026-10-26 - Version 2.0.271

- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich; exec --help und app-server --help erfolgreich.
- main.js exec JSON/stdin/Bilder/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Einstellungen inspiziert. Presets, Inline-Auswahl und Terminalbilder betreffen TUI; Compaction/Resume/Proxykorrekturen CLI-intern. Keine notwendige Integrationsanpassung fuer diese Bedienung. Experimentelle/modellabhaengige Optionen ohne Modellvalidierung vertagt; Nutzerkonfiguration erhalten. Installer aktualisiert externe CLI nicht.
- Projektknopf startet direkt pickDir statt Zwischenmenue; Menuefunktion entfernt und aria-haspopup auf dialog korrigiert. Vorhandener Doppelklick-/Busy-Schutz sowie Fehlerbehandlung bleiben aktiv.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Isolierte VM prueft direkten Klick, Schliessen bestehender Menues und Dialogaufruf; HTML-Dialogsemantik geprueft. Kein nativer GUI-End-to-End-Test oder Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und alle drei Release-Dateien fuer v2.0.271.

## 2026-10-26 - Version 2.0.272

- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen; Changelog https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog.
- Globale npm-PATH-CLI installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich; exec --help und app-server --help erfolgreich.
- main.js exec JSON/Sandbox/Reasoning und app-server, preload.js IPC sowie renderer.js Integration inspiziert. Neue TUI-Presets und Inline-Auswahl erfordern keine Aenderung fuer diese Syntaxfarben; Compaction/Resume/Proxykorrekturen CLI-intern. Experimentelle/modellabhaengige Optionen ohne Modellvalidierung vertagt; Nutzerkonfiguration erhalten. Installer aktualisiert externe CLI nicht.
- Syntaxpalette in beiden Root-Definitionen angepasst, doppelte widerspruechliche Highlight-Regeln entfernt. CSS-Selektoren gelb, Eigenschaften hellblau, Zahlen gruen; Parameter und Satzzeichen neutral. Eingebettetes CSS/JavaScript weiterhin mit bestehendem Highlight.js erkannt.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Frischer begrenzter Electron-Test prueft berechnete Syntaxfarben in HTML mit CSS und JavaScript; Screenshot visuell geprueft. Isolierte data-URL meldet einen irrelevanten URL-Fehler fuer relative Seitenressourcen; Farbpruefung und Screenshot erfolgreich. Kein Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false sowie Installer, latest.yml und Blockmap fuer v2.0.272.


## 2026-10-26 - Version 2.0.273

- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. exec --help und app-server --help erfolgreich.
- main.js exec JSON/stdin/Bilder/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Modelle/Einstellungen inspiziert. Neue Presets, Inline-Auswahl und Terminalbilder betreffen TUI; Compaction/Resume/Windows-Proxykorrekturen CLI-intern. Keine erforderliche Integrationsanpassung. Experimentelle und modellabhaengige Optionen ohne Modellvalidierung vertagt; Nutzerkonfiguration erhalten. Installer aktualisiert externe CLI nicht.
- Codex-Kopf auf 64px, Chatzeilen auf 30px und Schrift auf 13px verkleinert; Symbole, Zeitangaben und Abstaende passend reduziert.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Isolierter Electron-Lauf mit Original-CSS und Beispieldaten prueft berechnete Groessen. Erster Lauf fand verbliebenen 16px-Override; korrigiert und erneut geprueft. Kein Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.273.

## 2026-10-26 - Version 2.0.274

- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich; exec --help und app-server --help erfolgreich.
- main.js exec JSON/stdin/Bilder/Sandbox/Reasoning und app-server, preload.js IPC und renderer.js Einstellungen inspiziert. Presets, Inline-Auswahl und Terminalbilder betreffen TUI; Compaction/Resume/Proxykorrekturen CLI-intern. Keine erforderliche Integrationsanpassung. Experimentelle/modellabhaengige Optionen ohne Modellvalidierung vertagt; Nutzerkonfiguration erhalten. Installer aktualisiert externe CLI nicht.
- Zurueck-Navigation mit auf den Codex-Bereich begrenztem View Transition: 200ms Einblendung und 8px Bewegung, Doppelklickschutz und Fokus ohne Scrollsprung. Direkter Fallback ohne API oder bei reduzierter Bewegung. Bestehende Chat-/Entwurfsverwaltung wird weiterhin verwendet.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Frischer begrenzter Electron-Lauf mit Original-HTML/CSS und Original-Handler prueft echte Transition, Bereichsname, Mehrfachklickschutz, Fokus, Cleanup und fehlende API. Kein Modellaufruf; kein vollstaendiger App-End-to-End-Test.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.274.

## 2026-10-26 - Version 2.0.275

- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog https://developers.openai.com/codex/changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich; exec --help und app-server --help erfolgreich.
- main.js JSON-Ereignisse, exec und app-server, preload.js IPC und renderer.js Einstellungen/Verbrauch inspiziert. TUI-Presets und Inline-Auswahl brauchen keine Flags im exec-Client; eigene Vorlagen werden lokal in der App gespeichert. Compaction/Resume/Windows-Proxykorrekturen CLI-intern. Experimentelle und modellabhaengige Optionen ohne Modellvalidierung vertagt; Nutzerkonfiguration erhalten. Installer aktualisiert externe CLI nicht.
- Prompt-Bibliothek mit Suche, Speichern, Bearbeiten, Loeschen und Entwurfseinfuellen; @-Dateiauswahl mit Pfeiltasten/Tab; Verbrauch aus turn.completed mit Eingabe/Cache/Ausgabe; Vorlesen mit Stopp; Windows-Diktat per festem Win+H-Helfer; angeheftete Chats und benannte Ordner mit Filter.
- Verifikation: Node-Syntaxchecks main/preload/renderer erfolgreich. Frischer begrenzter Electron-Test mit Original-HTML/CSS und extrahierten Original-Handlern prueft Vorlagen-CRUD und localStorage, Entwurf, Anheften, Ordnerzuordnung/-entfernung/-filter, Dateipfade mit Leerzeichen, Tokenberechnung und Dialogabmessungen. Screenshot visuell geprueft. speechSynthesis vorhanden; echte Audioausgabe und Mikrofon/Diktat nicht End-to-End getestet. Kein Modellaufruf. Erster Diagnoselauf wegen Testskript-Syntaxfehler beendet; danach Testherkunft von data-URL auf lokale Datei korrigiert, alle Assertions erfolgreich. Keine Diagnosefenster offengelassen.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; frische oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml sowie Blockmap fuer v2.0.275.


## 2026-10-26 - Version 2.0.276

- Offizielle Quellen frisch geprüft: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen zu learn.chatgpt.com. Changelog https://developers.openai.com/codex/changelog nach Webtool-Größenlimit per Node fetch (HTTP 200, https://learn.chatgpt.com/docs/changelog) gelesen: 0.164.0 vom 2026-10-23, Presets/Inline-Modellwahl/TUI-Bildvorschau, Compaction/Resume und Windows-Proxykorrekturen. Diese benötigen keine zusätzlichen exec-Flags.
- Globale npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: installiert 0.164.0, npm latest 0.164.0, kein Upgrade erforderlich. exec --help bestätigt Sandbox, JSON, stdin und --ephemeral. main.js, preload.js und renderer.js samt bestehender app-server-Integration inspiziert.
- Neue App-Einstellungen überschreiben keine globale Codex-Konfiguration. Bestehende Modelle einschließlich eigener Modellnamen bleiben erhalten. Modellabhängige zusätzliche Denkstufen und experimentelle Berechtigungsprofile bewusst nicht pauschal aktiviert. Bei deaktivierter Chat-Speicherung --ephemeral; Auftragstimeout und Begrenzung von danger-full-access implementiert. Keine vollständige Lesesperre durch CLI-Sandbox behauptet. Parallele Prozesse sind sichtbar nicht verfügbar. Installer aktualisiert die externe CLI nicht.
- Verifikation: Node-Syntaxchecks und isolierter, zeitlich begrenzter Electron-Test des Original-HTML/Renderers: alle 13 Kategorien und 64 Einstellungszeilen, Suche, Modellliste, Schriftgröße, Minimap, Persistenz, Dialogbreite, keine Rendererfehler. Screenshot visuell geprüft. Zusätzlicher Electron-Integrationstest mit echtem main/preload prüft IPC/Persistenz, UTF-16/CRLF-Rundlauf, Pfadabwehr, HTTPS-Validierung und Ausschlussnamen. Kein Modellaufruf. Git/Shell-/Audio-/Update-Provider-Funktionen nicht vollständig mit externen Diensten End-to-End getestet. Erster Dialogtest fand einen textarea.type-Fehler; korrigiert und erfolgreich wiederholt.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich. Öffentliche GitHub-API bestätigt draft=false sowie Installer, latest.yml und Blockmap für v2.0.276.

## 2026-10-26 - Version 2.0.277

- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen. Changelog nach Webtool-Groessenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen: 0.164.0 vom 2026-10-23, TUI-Presets, Inline-Auswahl, MCP-Anmeldung und Compaction/Resume/Proxykorrekturen.
- Installierte globale npm-PATH-CLI 0.164.0, npm latest 0.164.0. Kein Upgrade erforderlich. exec --help gelesen; main.js exec JSON/Sandbox/Reasoning/ephemeral und app-server sowie preload.js und renderer.js inspiziert. Keine erforderliche Anpassung fuer dieses Dialogdesign. Modellabhaengige und experimentelle Optionen bleiben unveraendert; Nutzerkonfiguration erhalten. Installer aktualisiert externe CLI nicht.
- Dialoglayout, responsive Eingaben, Theme-abhaengige Flaechen, Schalter, Kategorieerklaerungen und Animationen ueberarbeitet. Fokus nach Navigation wiederhergestellt. App- und Systemoption fuer reduzierte Bewegung beruecksichtigt.
- Verifikation: Node-Syntaxchecks preferences/renderer/main/preload erfolgreich; UTF-8 der geaenderten Quelldateien und HTML-Einbindung geprueft. Isolierte Electron-Diagnose endet mit Exitcode 1 ohne auswertbare Fehlermeldung; keine erfolgreiche visuelle oder End-to-End-Verifikation behauptet. Kein Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich; oeffentliche GitHub-API bestaetigt draft=false und alle drei Release-Dateien fuer v2.0.277.


## 2026-10-26 - Version 2.0.278

- OpenAI Docs: CLI https://developers.openai.com/codex/cli und Konfigurationsreferenz https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen frisch gelesen. Changelog nach Webtool-Größenlimit per Node fetch HTTP 200 unter https://learn.chatgpt.com/docs/changelog gelesen: Version 0.164.0, Presets und Inline-Auswahl für TUI, MCP-Anmeldung, Compaction/Resume und Windows-Proxykorrekturen.
- Installierte npm-PATH-CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich. codex exec --help geprüft. main.js exec JSON/Sandbox/Reasoning/ephemeral, preload.js und renderer.js inspiziert. Für diese Bibliothek keine zusätzlichen CLI-Flags nötig. Modellabhängige und experimentelle Optionen nicht aktiviert; Nutzerkonfiguration erhalten. Installer aktualisiert externe CLI nicht.
- Zehn gebündelte App-Vorlagen, Kategorien und Editor; eigene Vorlagen in prompt-templates.json unter userData, atomarer Dateiersatz mit serialisierten Schreibvorgängen, einmalige localStorage-Übernahme. Fehler beim Laden verhindern Überschreiben. Gebündelte Vorlagen getrennt von eigenen Daten.
- Verifikation: Node-Syntaxchecks; tests/template-storage.cjs prüft Dateirundlauf, Neustart, Validierung und leere Sammlung. Isolierter begrenzter Electron-Test mit Original-CSS und Bibliothekscode prüft Migration, Speichern, Suche und Dialogabmessungen erfolgreich. Screenshot-Aufnahme unzuverlässig, deshalb keine vollständige visuelle Verifikation behauptet. Bestehende prompt-regression.cjs und image-arguments.cjs scheitern an fehlenden Harness-Variablen preparingUpdate bzw. proc, unabhängig vom geänderten Bibliothekscode. Kein Modellaufruf. Diagnosefenster beendet.
- Release-Verifikation: Publish-Update.ps1 inklusive SHA512-Abgleich erfolgreich. Frische öffentliche GitHub-API bestätigt draft=false sowie Installer, latest.yml und Blockmap für v2.0.278.

## 2026-10-26 - App-Version 2.0.279

- CLI frisch geprueft: globale npm-Installation C:\Users\julia\AppData\Roaming\npm\codex.cmd, installiert 0.164.0, npm latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference abgerufen (Weiterleitung auf learn.chatgpt.com). Changelog-Abruf https://developers.openai.com/codex/changelog scheitert am Werkzeuglimit 4194305+ Bytes; Markdown-Fallback https://learn.chatgpt.com/docs/changelog.md liefert 404. Vollstaendige Freshness-Pruefung daher eingeschraenkt; keine ungeprueften Integrationsaenderungen vorgenommen.
- main.js, preload.js und renderer.js geprueft: exec --json, Sandbox, Reasoning und app-server weiterhin vorhanden. exec --help und app-server --help erfolgreich. Kein Modellaufruf oder Konto-RPC getestet, globale Konfiguration unveraendert.
- UI: Chatliste 14px, Zeitangaben 12px, Zeilenhoehe 34px. CSS-Kaskade und Ellipsis-Regel statisch geprueft; Node-Syntaxchecks fuer renderer.js, main.js und preload.js erfolgreich. Kein visueller GUI-Test vorgenommen.
- Release erfolgreich: Publish-Update.ps1 mit Hashpruefung beendet; oeffentliche GitHub-API bestaetigt draft=false und Installer, latest.yml, Blockmap.

## 2026-10-26 - App-Version 2.0.280

- Offizielle OpenAI-Dokumentation frisch gelesen: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit Weiterleitungen; Reasoning bleibt modell- und clientabhängig. Changelog zunächst am Webtool-Größenlimit gescheitert, danach erfolgreich per Node fetch gelesen (HTTP 200, https://learn.chatgpt.com/docs/changelog). Stable 0.164.0 vom 2026-10-23: TUI-Presets/Inline-Auswahl/Bildvorschau, MCP-Anmeldung, Resume-/Compaction- und Windows-Proxykorrekturen. Keine erforderlichen Integrationsanpassungen für diese UI-Änderung.
- Installierte npm-PATH-CLI 0.164.0, npm latest frisch geprüft: 0.164.0. Kein Upgrade erforderlich. exec --help und main.js/preload.js/renderer.js-Integration geprüft; vorhandene JSON-/Sandbox-/Reasoning-/ephemeral- und app-server-Nutzung bleibt erhalten. Globale Einstellungen und eigene Modelle unverändert. Installer aktualisiert externe CLI nicht.
- Einstellungen: Kategorie-Icons, rahmenlose Flächen, Hover-/Fokuszustände, responsive Tastenkappen mit weiterhin editierbaren Kürzeln. Theme-/Akzentvariablen und Optionen für reduzierte Bewegung weiterverwendet.
- Verifikation: Node-Syntaxprüfung preferences.js, renderer.js, main.js und preload.js erfolgreich. UTF-8 und CSS-Klammerstruktur geprüft. Isolierte Electron-Diagnose mit entferntem ELECTRON_RUN_AS_NODE und begrenzter Laufzeit endet vor der GUI-Prüfung mit Exitcode 1 ohne stderr. Daher keine erfolgreiche visuelle oder interaktive GUI-Verifikation behauptet. Kein Modellaufruf.
- Release-Verifikation: Publish-Update.ps1 mit SHA512-Abgleich erfolgreich. Frische öffentliche GitHub-API bestätigt draft=false sowie Installer, latest.yml und Blockmap für v2.0.280.

## 2026-10-26 - App-Version 2.0.281

- OpenAI Docs frisch geprüft: https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference mit offiziellen Weiterleitungen. Changelog https://developers.openai.com/codex/changelog zuerst am Webtool-Größenlimit gescheitert, danach per Node fetch erfolgreich gelesen (HTTP 200, https://learn.chatgpt.com/docs/changelog). Stable 0.164.0 vom 2026-10-23: TUI-Presets, Inline-Auswahl, Bildvorschau, MCP-Anmeldung, Compaction-/Resume- und Windows-Proxykorrekturen. Keine erforderlichen Integrationsänderungen für diese Gestaltung.
- Installierte globale npm-PATH-CLI 0.164.0, npm dist-tags latest 0.164.0. exec --help und Integration in main.js/preload.js/renderer.js geprüft: JSON, Sandbox, Reasoning, ephemeral und app-server bleiben erhalten. Keine globale Konfiguration oder eigene Modelle geändert. Installer aktualisiert externe CLI nicht.
- Prompt-Bibliothek mit Theme-Variablen, rahmenlosen Karten, Suchsymbol, lesbaren Aktionen, Hover-/Fokuszuständen und versetzter Kartenanimation. App- und Systemoption für reduzierte Bewegung beachtet. Stylesheet explizit in Installer-Dateiliste aufgenommen.
- Verifikation: Node-Syntaxchecks renderer/main/preload und tests/template-storage.cjs erfolgreich. Frischer isolierter Electron-Test endet vor GUI-Start mit Exitcode 1 ohne stderr; daraufhin frischer Chrome-Headless-Test mit Original-HTML/CSS und extrahiertem Original-Bibliothekscode. Suche, Speichern, Einfügen und horizontale Überläufe bei 1180x940 und 540x840 erfolgreich geprüft. Screenshots beider Größen visuell geprüft; mobile Überlappung dabei behoben und erneut geprüft. Initiale Suchassertion war zu breit und wurde auf einen eindeutigen Titel korrigiert. Kein Modellaufruf; keine vollständige Electron-End-to-End-Prüfung behauptet.
- Release-Verifikation: Publish-Update.ps1 mit SHA512-Abgleich erfolgreich. Frische öffentliche GitHub-API bestätigt HTTP 200, draft=false sowie Installer, latest.yml und Blockmap für v2.0.281.

## 2026-10-26 - App-Version 2.0.282

- Official sources freshly checked: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects). Changelog web tool exceeded size limit; Node fetch succeeded (HTTP 200, https://learn.chatgpt.com/docs/changelog). Stable 0.164.0: presets, inline model/permission options and terminal image preview; no required integration change for removing two buttons.
- Installed PATH CLI: 0.164.0; fresh npm dist-tags latest: 0.164.0. No upgrade needed. main.js/preload.js/renderer.js integration inspected; exec --json, sandbox, reasoning and app-server remain intact. exec/app-server help returned usage. Global config unchanged.
- Removed prompt-library composer button and activity-bar settings button; removed button binding and guarded legacy settings references. Settings remain available through menu. Node syntax checks and static DOM/reference/UTF-8 checks passed. No visual GUI or model invocation test.
- Release verification: Publish-Update.ps1 completed including SHA512 check. Fresh public GitHub API returned HTTP 200, draft=false and all three expected assets.

## 2026-10-26 - App-Version 2.0.283
- Installierte globale PATH-CLI: 0.164.0; npm dist-tags latest: 0.164.0. Kein Upgrade erforderlich. exec --help und app-server --help erfolgreich.
- Offizielle Quellen frisch gelesen: https://developers.openai.com/codex/changelog (curl nach Redirect; Webtool zu gross), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (Redirects zu learn.chatgpt.com).
- 0.164.0: TUI-Presets, Compaction- und Windows-Proxy-Fixes. main.js exec --json/Sandbox/Reasoning/app-server, preload.js IPC und renderer.js geprueft. Keine erforderliche kompatible Integrationsaenderung fuer die Zeilenmarkierung. Benutzerwerte bleiben erhalten; keine globalen Konfigurationsaenderungen oder Modellaufrufe.
- UI: sofortige obere/untere Linie an der Cursorzeile; gecachte Zeilenanfaenge mit binaerer Suche, kein Syntax-Neuaufbau bei Cursorbewegung. Node-Syntaxcheck und Positionspruefung (30000 Zeilen, Auswahlrichtung, Scrollen, Textwechsel, leerer Editor) erfolgreich. Isolierter Electron-GUI-Start mit und ohne --no-sandbox beendet sich mit Status 1 ohne Diagnose; visuelle Laufzeitpruefung daher nicht erfolgreich durchgefuehrt.
- Release-Verifikation: Publish-Update.ps1 erfolgreich inklusive SHA512-Abgleich und Upload aller drei Assets; oeffentliche API separat pruefen.

## 2026-10-26 - App-Version 2.0.284
- Official OpenAI Docs freshly read: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference with official redirects. Changelog web tool exceeded size limit; Node fetch returned HTTP 200 at https://learn.chatgpt.com/docs/changelog. Stable 0.164.0: TUI presets, inline model/permission choices, terminal image preview, compaction and credential fixes. No required integration change for word highlighting.
- Installed global npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm dist-tags latest 0.164.0. exec and app-server help checked; main.js/preload.js/renderer.js inspected. JSON, sandbox, reasoning, ephemeral and app-server integration preserved. Global config and custom model values unchanged. Installer does not update external CLI.
- UI: CSS Custom Highlight behind the word at the caret; no native selection changes or syntax repaint on cursor movement. Existing line markers retained.
- Verification: Node syntax checks renderer/main/preload passed. Isolated original-function checks passed for split syntax nodes, Unicode, whitespace, empty source, cache and selection clearing. Initial test had an incorrect expected word length, corrected to 13. No visual GUI verification or model call performed.
- Release verification: Publish-Update.ps1 completed with SHA512 check. Fresh public GitHub API confirmed HTTP 200, draft=false and installer, latest.yml, blockmap for v2.0.284.

## 2026-10-26 - App-Version 2.0.285
- Official sources freshly checked: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference with redirects. Changelog web response exceeded size limit; Node fetch succeeded (HTTP 200, https://learn.chatgpt.com/docs/changelog). Stable 0.164.0 includes TUI presets, inline permission/model choices, compaction/resume and Windows proxy fixes. No required compatible integration changes for this tab limit.
- Installed global npm PATH CLI: C:/Users/julia/AppData/Roaming/npm/codex.cmd, 0.164.0; fresh npm dist-tags latest: 0.164.0. exec and app-server help checked. main.js/preload.js/renderer.js integration inspected; JSON, sandbox, reasoning, ephemeral and app-server preserved. No global config changes or model calls; installer does not update external CLI.
- UI: maximum three editor tabs; fourth file replaces oldest tab while retaining cached edits. Session restoration deduplicates and caps tabs while retaining active file.
- Verification: Node syntax checks renderer/main/preload passed. Isolated original-function checks passed for cap, replacement, existing tabs, cached edits, session active file retention, duplicate paths and read failure. No visual GUI verification performed.
- Release verification: Publish-Update.ps1 succeeded including SHA512 check and all three uploads. Fresh public GitHub API confirmed HTTP 200, draft=false and installer, latest.yml, blockmap for v2.0.285.

## 2026-10-26 - App-Version 2.0.286
- OpenAI Docs skill used. Fresh official sources: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (redirects followed). Changelog web size limit; Node fetch HTTP 200 at https://learn.chatgpt.com/docs/changelog, stable 0.164.0 details read: presets, inline model/permissions, credential masking, compaction/resume and Windows proxy fixes. No integration changes required for this editor fix.
- Installed global npm PATH CLI: C:/Users/julia/AppData/Roaming/npm/codex.cmd, 0.164.0; fresh npm dist-tags latest 0.164.0. exec help and main.js/preload.js/renderer.js integration inspected. JSON, sandbox, reasoning and app-server preserved; custom models and global config untouched. Installer does not upgrade external CLI.
- Editor hides textarea, syntax layer, line numbers, minimap and selection action until uncached file painting completes. Existing source/path guard protects rapid tab switches. Cached files display immediately.
- Verification: Node syntax renderer/main/preload passed; isolated original drawEd function verified first open, reveal, rapid switch, cache hit and closing. No visual Electron verification performed. Existing large-file plain-text fallback unchanged.
- Release verification: Publish-Update.ps1 succeeded with SHA512 check and all three uploads; fresh public GitHub API confirmed draft=false and installer, latest.yml, blockmap for v2.0.286.

## 2026-10-26 - App-Version 2.0.287
- Fresh official CLI and configuration reference read via redirects from https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog web response exceeded size limit; Node fetch returned HTTP 200 at https://learn.chatgpt.com/docs/changelog; stable 0.164.0 presets and inline model/permission options reviewed.
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade needed. Installed exec/app-server help and main.js/preload.js/renderer.js integration inspected; no compatible integration changes required for CSS separators. User settings preserved.
- Editor pane separators use a single low-opacity 1px line, including hover/drag; duplicate pane borders removed, resize hit areas preserved, keyboard focus remains visible.
- Verification: separator rules and UTF-8 release JSON checked; Node syntax main/preload/renderer passed. No visual GUI verification performed.
- Release verification: Publish-Update.ps1 completed with SHA512 check and all three uploads; fresh public GitHub API HTTP 200, draft=false, installer/latest.yml/blockmap present.

## 2026-10-26 - App-Version 2.0.288
- OpenAI Docs skill used. Fresh official sources read: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference with redirects. Changelog web size limit; Node fetch HTTP 200 at https://learn.chatgpt.com/docs/changelog, stable 0.164.0 reviewed: presets, inline model/permission options, compaction/resume and Windows proxy fixes.
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade needed. exec/app-server help checked; main.js/preload.js/renderer.js integration inspected. No required compatible integration changes for this CSS fix. User settings preserved.
- Removed horizontal border below editor tabs with an editor-only CSS override.
- Verification: Node syntax main/preload/renderer passed; CSS override and UTF-8 release JSON verified. No visual GUI verification or model call performed.
- Release verification: Publish-Update.ps1 completed with SHA512 check and all three uploads; fresh public GitHub API confirmed HTTP 200, draft=false and installer/latest.yml/blockmap present.

## 2026-10-26 - App-Version 2.0.289
- OpenAI Docs skill used. Fresh official CLI/config-reference pages read with redirects from https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog web size limit; Node fetch HTTP 200 at https://learn.chatgpt.com/docs/changelog, stable 0.164.0 reviewed: presets, inline model/reasoning/permission arguments and terminal image preview.
- Installed global npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd 0.164.0; fresh npm latest 0.164.0. exec/app-server help and main.js/preload.js/renderer.js integration inspected. No required compatible integration changes for button removal; user settings preserved.
- Removed editor sidebar toggle markup, CSS and bindings; menu now calls showSide directly. Activity bar remains usable.
- Verification: Node syntax checks and static absence/menu/reference/UTF-8 checks passed. No visual GUI verification or model call performed.
- Release verification: corrected release-note UTF-8 before publication and rebuilt unpublished installer; Publish-Update.ps1 succeeded including SHA512 check and three uploads. Fresh public API HTTP 200, draft=false and all three assets present.


## 2026-10-26 - App-Version 2.0.290
- OpenAI Docs skill used. Fresh official CLI/config-reference read with redirects from https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog web size limit; Node fetch HTTP 200 at https://learn.chatgpt.com/docs/changelog, stable 0.164.0 reviewed: presets, inline model/reasoning/permissions and terminal image preview.
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest 0.164.0. exec/app-server help and main.js/preload.js/renderer.js integration inspected. No compatible integration changes required for CSS feedback; user settings preserved.
- Both pane separators retain a subtle 1px idle line and show a centered white 3px line on hover, keyboard focus and throughout dragging. Existing body resize classes inspected.
- Verification: final CSS cascade and Node syntax main/preload/renderer checked; release JSON parsed. No visual GUI verification performed.
- Release verification: Publish-Update.ps1 succeeded with SHA512 check and three uploads. Fresh public GitHub API HTTP 200, draft=false and installer/latest.yml/blockmap present.

## 2026-10-26 - App-Version 2.0.291
- OpenAI Docs skill used. Fresh official CLI/config-reference opened via developers.openai.com redirects; changelog fetched with Node HTTP 200 at https://learn.chatgpt.com/docs/changelog after web size limit. Stable 0.164.0 reviewed.
- Installed PATH CLI and fresh npm latest: 0.164.0. exec/app-server help and main/preload/renderer integration inspected; no compatible changes required for tooltips. Settings preserved.
- Removed 650ms general and 1500ms file-tooltip delays; immediate display with 120ms easing and reduced-motion support.
- Verification: Node syntax checks; source delay and release UTF-8 checks. No visual GUI verification.
- Release verification: Publish-Update.ps1 succeeded including SHA512 check and all three uploads; fresh public GitHub API confirmed draft=false and installer/latest.yml/blockmap. Isolated synchronous tooltip display/positioning check passed after correcting an incomplete test mock.

## 2026-10-26 - App-Version 2.0.292
- OpenAI Docs skill used. Fresh official CLI/config-reference pages read via redirects from https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog fetched with Node HTTP 200 at https://learn.chatgpt.com/docs/changelog after web size limit; stable 0.164.0 reviewed.
- Installed PATH CLI and fresh npm stable: 0.164.0. Installed exec help and main/preload/renderer integration inspected; no compatible integration changes required for removal of file path tooltips. User settings preserved.
- Removed file-path tooltip creation, mouse listeners and lifecycle cleanup. General immediate smooth hover hints preserved.
- Verification: Node syntax checks and absence of file-tooltip JS references passed; release JSON parsed. No visual GUI verification performed.
- Release verification: corrected release-note UTF-8 before publication and rebuilt unpublished installer. Publish-Update.ps1 succeeded with SHA512 check and three uploads; fresh public GitHub API confirmed draft=false and all three assets.

## 2026-10-26 - 2.0.293
- Fresh official sources: https://developers.openai.com/codex/changelog (web size limit; Node fetched https://learn.chatgpt.com/docs/changelog HTTP 200), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects).
- PATH codex-cli 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade needed. CLI exec/app-server help and main.js/preload.js/renderer.js integration inspected. No integration changes required for removing two static tooltips; settings preserved.
- Removed title attributes from Files/Search rail buttons. ARIA labels and controls preserved. Node source assertions passed. No GUI verification.
- Release verification: Publish-Update.ps1 succeeded with SHA512 check; fresh public GitHub API confirmed draft=false and all three assets.

## 2026-10-26 - 2.0.294
- OpenAI Docs skill used. Fresh official CLI/config-reference read via developers.openai.com redirects. Changelog web size limit; Node fetch https://developers.openai.com/codex/changelog redirected to https://learn.chatgpt.com/docs/changelog HTTP 200; 0.164.0 features and fixes reviewed (presets, inline settings, compaction/resume, Windows proxies).
- Installed global npm PATH CLI 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade needed. Installed exec/app-server help and main.js/preload.js/renderer.js integration inspected; no compatible integration changes required for static tooltip removal. Settings preserved.
- Removed title attribute from Codex tab button; label and click binding preserved.
- Verification: Node source assertion and syntax checks passed; release JSON and UTF-8 checked. No GUI verification or model call performed.
- Release verification: Publish-Update.ps1 succeeded with SHA512 check and three uploads; fresh public GitHub API confirmed draft=false and all three assets.

## 2026-10-26 - App-Version 2.0.295
- OpenAI Docs skill used; fresh official sources read: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects). Changelog web size limit worked around via Node fetch: HTTP 200 https://learn.chatgpt.com/docs/changelog; stable 0.164.0 reviewed (presets, inline model/permissions, compaction/resume and Windows proxy fixes).
- Installed global npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade needed. Installed exec/app-server help and main.js/preload.js/renderer.js integration inspected; no compatible integration changes required for tooltip removal. User settings and custom models preserved.
- Removed chat-back title, preventing conversion to data-tooltip; accessible aria-label and navigation handler retained.
- Verification: Node syntax main/preload/renderer passed; button markup and UTF-8 release JSON inspected. No visual GUI verification or model call performed.
- Release verification: Publish-Update.ps1 succeeded with SHA512 check and all three uploads; fresh public GitHub API confirmed HTTP 200, draft=false and installer/latest.yml/blockmap present.

## 2026-10-26 - App-Version 2.0.296
- OpenAI Docs skill used. Fresh official CLI/config-reference pages read via developers.openai.com redirects. Changelog web size limit; Node fetch returned HTTP 200 at https://learn.chatgpt.com/docs/changelog. Stable 0.164.0 reviewed: presets, inline model/permission settings, compaction/resume and Windows proxy fixes. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed global npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade needed. Installed exec/app-server help and main.js/preload.js/renderer.js integration inspected. No compatible integration changes required for static tooltip removal; user settings and custom models preserved.
- Removed newc title attribute; accessible label and click handler retained. Node syntax and source checks passed; release JSON UTF-8 verified. No GUI verification or model call performed.
- Release verification: Publish-Update.ps1 succeeded with SHA512 check and three uploads; fresh public GitHub API confirmed HTTP 200, draft=false and installer/latest.yml/blockmap present.

## 2026-10-26 - App-Version 2.0.297
- OpenAI Docs skill used. Fresh official sources: https://developers.openai.com/codex/changelog (Node fetch HTTP 200 after web size limit, redirected to https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed).
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade needed. Stable release notes reviewed: presets, inline model/reasoning/permission options, compaction/resume fixes and Windows proxy authentication. No required integration changes for this tooltip removal; experimental options deferred and user settings preserved.
- Inspected main.js CLI spawning/JSON events, preload.js bridge and renderer.js integration; installed exec/app-server help confirms supported commands. No model request performed.
- Removed title attributes from title-project, window-close and hist; retained accessible labels, including an explicit Chatverlauf label.
- Verification: Node syntax main/preload/renderer passed; targeted markup absence/accessibility and UTF-8 release JSON checks passed. No GUI verification performed.
- Release verification: Publish-Update.ps1 succeeded with SHA512 check and three uploads; fresh unauthenticated GitHub API confirmed public release, draft=false and all three assets present.

## 2026-10-26 - App-Version 2.0.298
- OpenAI Docs skill used. Fresh official sources: https://developers.openai.com/codex/changelog (web size limit; Node fetch HTTP 200, redirected to https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed).
- Installed global npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade required. Stable release reviewed: presets, inline model/reasoning/permissions, terminal image previews, compaction/resume fixes, Windows proxy authentication. No compatible integration change required for tooltip removal; experimental features deferred and user settings preserved.
- Inspected main.js CLI spawning/JSON flags, preload.js bridge and renderer.js integration. Installed exec/app-server help checked; no model request performed.
- Replaced central tooltip rendering with title/data-tooltip suppression for initial and dynamic elements, preserving accessible icon names.
- Verification: Node syntax main/preload/renderer passed. Isolated DOM checks for initial, modified and added tooltip attributes and accessible names passed; UTF-8 JSON checked. No GUI verification performed. Initial test invocation had incorrect working directory; corrected and rerun successfully.

## 2026-10-26 - App-Version 2.0.299

- Frisch geprueft: codex-cli 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Quellen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference; Weiterleitungen zu learn.chatgpt.com. Changelog nach Webtool-Groessenlimit per Invoke-WebRequest gelesen.
- 0.164.0: TUI-Presets, Inline-Modell-/Berechtigungswahl, Bildvorschau, Windows-Proxy-/Kompaktierungsfixes. main.js exec --json und app-server, preload.js IPC und renderer.js Ereignisverarbeitung inspiziert; exec --help erfolgreich. Keine notwendige Integrationsaenderung fuer diesen CSS-Fix. Modellabhaengige experimentelle Optionen vertagt; Benutzerkonfiguration erhalten. Keine Modellaufrufe. Installer aktualisiert externe CLI nicht.
- Hover-Fix: #ai .chat-home-all:hover:not(:disabled) setzt #fff mit hoeherer Spezifitaet als die graue Grundregel. Statisch verifiziert. Electron-Pruefung unvollstaendig: erster Lauf las waehrend Farbtransition noch grau; erneute Laeufe nach ergaenzter Wartezeit endeten mit Exit 1 ohne Diagnose. Keine erfolgreiche visuelle Verifikation behauptet.
## 2026-10-26 - App-Version 2.0.300
- OpenAI Docs skill used. Fresh sources: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects); changelog fetched via Node at https://learn.chatgpt.com/docs/changelog after web size limit and PowerShell HTTP 308.
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade needed. Stable presets, inline model/permissions, terminal image previews, resume/compaction and Windows proxy fixes reviewed. main.js exec JSON/app-server, preload bridge and renderer integration inspected; installed exec/app-server help inspected. No required compatible integration change for folder selection. Experimental features deferred; user settings preserved.
- Project button calls folder picker directly, without menu cleanup dependency. Picker receives current project path and uses requesting BrowserWindow as parent; explicit project selection title/button.
- Verification: Node syntax main/preload/renderer passed. Isolated VM checks passed for selected path, cancellation, owning window, initial path and renderer project switch. No native GUI verification or model request performed.
- Release verification: Publish-Update.ps1 succeeded with SHA512 check and all three uploads. Fresh public GitHub API confirmed draft=false and installer/latest.yml/blockmap present.

## 2026-10-26 - App-Version 2.0.301
- OpenAI Docs skill used. Fresh official CLI and configuration reference fetched with redirects; changelog web size limit handled with Node fetch (HTTP 200, https://learn.chatgpt.com/docs/changelog). Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade needed. Stable presets, inline model/permissions, image previews, resume/compaction and Windows proxy fixes reviewed. main.js exec JSON/app-server, preload bridge and renderer integration inspected; installed exec help checked. No integration change required for icon alignment. Experimental options deferred; user settings preserved. No model request performed.
- Icon buttons explicitly center contents on both axes and remove the generic button gap. This also fixes fixed-width close buttons in the chat header.
- Verification: Node syntax main/preload/renderer passed; CSS rule and UTF-8 release JSON verified. Isolated Electron invocation returned no diagnostic output, so GUI verification remains incomplete.
## 2026-10-26 - App-Version 2.0.302
- OpenAI Docs skill used. Fresh official sources read: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (redirects followed). Changelog web size limit resolved by Node fetch: HTTP 200 https://learn.chatgpt.com/docs/changelog; 0.164.0 release reviewed (presets, inline model/permissions, terminal image previews, enterprise MCP authentication).
- Installed global npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm dist-tags latest: 0.164.0. No upgrade needed. main.js exec JSON/app-server integration, preload.js bridge and renderer.js integration inspected; installed exec help verified. No compatible integration changes required for image context menu. Experimental features deferred; user settings and custom models preserved. No model call performed.
- Image context menu matches supplied reference: four text actions, dark background, rounded corners, no border/header/icons, pointer positioning and keyboard navigation. Added image editor tabs, existing attachment reuse and save-copy IPC with validated image ID.
- Verification: Node syntax checks passed. Isolated download handler checks passed for save, cancellation and invalid IDs; German labels and UTF-8 checked. No visual GUI verification performed.

- Release verification: Publish-Update.ps1 succeeded with SHA512 check and all three uploads. Fresh public GitHub API confirmed HTTP 200, draft=false and installer/latest.yml/blockmap present.

## 2026-10-26 - App-Version 2.0.303
- OpenAI Docs skill used. Fresh official CLI/config reference read with redirects; changelog fetched through Node (HTTP 200) after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed CLI and npm latest: 0.164.0. No upgrade required. Reviewed presets, inline model/permissions, image previews and enterprise MCP authentication. Inspected main.js exec JSON/app-server, preload bridge and renderer integration; installed exec help checked. No integration change required for CSS hover fix. Experimental options deferred; user config/models preserved.
- Link width now fit-content; padding/min-height removed and spacing moved to margin. Node syntax main/preload/renderer passed. No visual GUI check performed.
- Release verification: publishing and hash check succeeded; public GitHub API confirms draft=false and all three assets present.

## 2026-10-26 - App-Version 2.0.304
- OpenAI Docs skill used. Fresh official CLI and configuration reference read with redirects; changelog fetched with Node, HTTP 200 https://learn.chatgpt.com/docs/changelog. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Stable 0.164.0 reviewed; no integration change required for immediate file hover. Experimental options deferred; custom models and user settings preserved.
- Installed PATH CLI and fresh npm latest: 0.164.0. No upgrade required. main.js exec JSON/app-server, preload bridge and renderer integration inspected; installed exec help checked. No model call performed.
- Removed 180 ms background/color transitions on file and folder rows to eliminate fading trails during fast pointer movement. CSS rule and release JSON verified; Node syntax main/preload/renderer passed. No visual GUI verification performed.
- Release build and installer hash verification passed. Publication blocked: Publish-Update.ps1 found no GitHub authentication (GitHub Desktop credential or GH_TOKEN). Local installer: dist/Programmer-Setup-2.0.304.exe. No public release claimed.

## 2026-10-26 - App-Version 2.0.305
- OpenAI Docs skill used. Fresh official CLI/config reference read with redirects; changelog fetched via Node after web size limit, HTTP 200 https://learn.chatgpt.com/docs/changelog. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd and fresh npm latest: 0.164.0. No upgrade required. Reviewed presets, inline model/permissions, image previews, enterprise MCP authentication and Windows proxy/resume fixes. main.js exec JSON/app-server, preload bridge and renderer integration inspected; installed exec help checked. No integration change required for header order; experimental options deferred, custom models and user settings preserved. No model request performed.
- Moved chat-back directly after codex-tab in DOM; existing flex gap, visibility and click behavior retained. Header order and release JSON checked; Node syntax main/preload/renderer passed. No visual GUI verification performed.
- Release build and SHA512 check passed; publication succeeded. Fresh public GitHub API returned HTTP 200, draft=false, with installer/latest.yml/blockmap present.

## 2026-10-26 - App-Version 2.0.306
- Official CLI/config references read with redirects; changelog fetched via Node HTTP 200 after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.164.0 presets, inline permissions/model options, image preview, MCP authentication and Windows fixes.
- Installed npm PATH CLI and fresh npm dist-tags latest: 0.164.0. No upgrade needed. Inspected main.js exec/app-server, preload bridge and renderer; installed exec help checked. Existing account reset integration retained; experimental options deferred and user settings preserved. No model request performed.
- Limit UI now uses a muted inline notice and conditional reset action. Broadened failed-run limit recognition. Node syntax checks passed; isolated Electron DOM/CSS check passed for notice appearance, hidden activity, zero/positive/removed reset availability and duplicate prevention. No manual visual verification performed.
- Release build and SHA512 validation passed. Publication blocked: Publish-Update.ps1 found no GitHub Desktop credential or GH_TOKEN. Local installer: dist/Programmer-Setup-2.0.306.exe.

## 2026-10-26 - App-Version 2.0.307
- Fresh official CLI/config references read with redirects; changelog fetched through Node HTTP 200 after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.164.0 presets, inline model/permissions, image previews and MCP authentication.
- Installed npm PATH CLI and npm latest: 0.164.0; no upgrade required. Inspected main.js exec/app-server, preload bridge and renderer; installed exec help checked. No integration changes needed for CSS spacing; experimental features deferred, user settings preserved.
- Recent chat rows: horizontal inner padding increased from 2px to 10px. CSS assertion, release JSON and Node syntax checks passed. No visual GUI verification performed.
- Release build and SHA512 validation passed. Publication succeeded; fresh public GitHub API confirms draft=false and installer/latest.yml/blockmap present.

## 2026-10-26 - App-Version 2.0.308
- Fresh official CLI/config references read with redirects; changelog fetched via Node HTTP 200 after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.164.0 presets, inline model/permissions, image previews, MCP authentication and compaction fixes.
- Installed npm PATH CLI and fresh npm latest: 0.164.0; no upgrade required. Inspected main.js exec JSON integration, preload bridge and renderer; installed exec help checked. No integration change needed for this tooltip; experimental options deferred and user settings preserved.
- Folder selection button retains a descriptive native title through the suppression observer, including open/change state updates. Node syntax checks passed for renderer/main/preload. No visual GUI check performed.
- Tooltip suppression policy verified in isolated Node VM; release JSON valid. Release build and SHA512 validation passed. Publication succeeded; public GitHub API checked for installer, latest.yml and blockmap.

## 2026-10-26 - App-Version 2.0.309
- OpenAI Docs skill used. Fresh official CLI/config references read with redirects; changelog fetched via Node HTTP 200 after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.164.0 presets, inline model/permissions, image previews, MCP authentication and compaction/resume fixes.
- Installed global npm PATH CLI and fresh npm dist-tags latest: 0.164.0. No upgrade required. Inspected main.js exec JSON/app-server, preload bridge and renderer; installed exec help checked. No integration changes needed; experimental options deferred and user settings preserved.
- Title-left is explicitly excluded from the native window drag area. Folder picker no longer blocks while Codex is busy; selected projects open in a separate window during an active run. Idle behavior preserves the new-window preference.
- Node syntax checks main/preload/renderer passed. Isolated VM checks passed for title click binding, idle/busy/new-window/cancel, duplicate picker prevention; CSS and UTF-8 release JSON assertions passed. No native GUI verification performed.
- Release build and SHA512 verification passed. Publication succeeded; fresh public GitHub API verified draft=false and installer/latest.yml/blockmap.

## 2026-10-26 - App-Version 2.0.310

- CLI frisch geprueft: globale npm-Installation C:\Users\julia\AppData\Roaming\npm\codex.cmd, installiert 0.164.0; npm dist-tags latest 0.164.0. Kein Upgrade erforderlich.
- Offizielle Quellen frisch abgerufen: https://developers.openai.com/codex/cli (Weiterleitung learn.chatgpt.com/docs/codex/cli), https://developers.openai.com/codex/config-reference (Weiterleitung learn.chatgpt.com/docs/config-file/config-reference). Changelog https://developers.openai.com/codex/changelog und https://learn.chatgpt.com/docs/changelog durch Webtool-Groessenlimit blockiert; Markdown-Versuch 404. Vollstaendige Changelog-Pruefung daher nicht als erfolgreich gewertet.
- main.js, preload.js, renderer.js: bestehende exec-Flags, Reasoning-Konfiguration, app-server und IPC-Anbindung gesichtet. exec --help erfolgreich. Keine Codex-Integrationsaenderung aus dem reinen CSS-Fix abgeleitet; weitere Aenderungen mangels vollstaendigem Changelog vertagt. Keine Modellaufrufe oder Konto-RPCs getestet, Benutzerkonfiguration unveraendert.
- Verifikation: Original-Styles in isoliertem Electron/Chromium geladen. Chats-Ueberschrift, Chat-Titel und Alle-anzeigen-Link jeweils x=12px; Prozess beendet mit Exitcode 0. Zusaetzlichen linken Innenabstand der Chatzeilen entfernt.
## 2026-10-26 - App-Version 2.0.311
- OpenAI Docs skill used. Fresh official CLI and configuration reference read with redirects; changelog fetched via Node (HTTP 200, https://learn.chatgpt.com/docs/changelog) after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm dist-tags latest: 0.164.0. No upgrade needed. Reviewed stable presets, inline model/permissions, terminal image previews and MCP authentication. main.js exec JSON/app-server, preload bridge and renderer settings inspected; installed exec help checked. No compatible integration changes needed for this project heading change; experimental features deferred, custom models and user settings preserved. No model request performed.
- Replaced project heading button with a static flex div, removed icon creation and directory picker handler. Project name/path retained. Verification results recorded below.
- Verification: Node syntax checks for renderer/main/preload passed; source assertions confirm static div, no click handler or folder icon creation, retained name/path. Isolated Electron verification could not start (no diagnostic output, child status unavailable); no visual GUI verification claimed.
- Release verification: Publish-Update.ps1 build and SHA-512 manifest verification passed. Public GitHub API confirms draft=false and installer, latest.yml and blockmap present for v2.0.311.

## 2026-10-26 - App-Version 2.0.312
- OpenAI Docs skill used. Fresh official sources read: https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference, https://developers.openai.com/codex/changelog (Node fetch HTTP 200 after web size limit; redirect https://learn.chatgpt.com/docs/changelog).
- Installed global npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm dist-tags latest: 0.164.0. No upgrade needed. Reviewed stable presets, inline model/permissions, terminal image previews and enterprise MCP authentication. Inspected main.js exec JSON/app-server, preload IPC and renderer settings; installed exec help checked. No integration change required for this transition. Experimental additions deferred; user settings/custom models preserved. No model/account request performed.
- Back navigation now transitions only message content, keeping header and composer stable. Crossfade uses normal blending, clipped bounds and a softer 320ms entrance / 220ms exit with 12px travel.
- Verification: Node syntax checks main/preload/renderer passed. Isolated VM checks passed for navigation, repeat-click guard, reduced motion and unsupported-browser fallback; CSS and release JSON assertions passed. No visual GUI verification performed.
- Release build and SHA-512 manifest validation passed. Public GitHub API verified draft=false and installer/latest.yml/blockmap for v2.0.312.

## 2026-10-27 - App-Version 2.0.313
- OpenAI Docs skill used. Fresh official CLI/config sources read: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog fetched via Node HTTP 200 (redirect https://learn.chatgpt.com/docs/changelog) after web size limit.
- Installed global npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd and fresh npm stable: 0.164.0. No upgrade required. Reviewed presets, inline permissions/model arguments, image previews, enterprise MCP authentication and resume/compaction fixes. Inspected main.js exec JSON/app-server flags, preload bridge and renderer settings; installed exec help checked. No integration changes required for this CSS change; experimental features deferred and user settings preserved. No model request performed.
- Chat rows now use 8px horizontal padding and matching negative margins/expanded width. Hover background gains space while text alignment and row height stay stable. Node syntax checks for main/preload/renderer passed; CSS source and release JSON verified. No visual GUI verification performed.
- Release build and SHA-512 verification passed. Public GitHub API confirms draft=false and installer/latest.yml/blockmap present for v2.0.313.

## 2026-10-27 - App-Version 2.0.314
- OpenAI Docs skill used. Fresh official CLI and configuration sources read: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog freshly fetched via Node HTTP 200, redirect https://learn.chatgpt.com/docs/changelog after web size limit.
- Installed global npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm dist-tags stable 0.164.0. No upgrade needed. Reviewed presets, inline model/permissions, terminal image previews, enterprise MCP authentication, resume/compaction fixes. Inspected main.js exec JSON/app-server integration, preload IPC and renderer settings; exec --help checked. No integration changes required for this animation update; experimental additions deferred, user settings/custom models preserved. No model/account calls performed.
- Back navigation now scales/fades the outgoing conversation and brings the overview upward with a short delay. Model and other composer menus now animate out, capturing the current entrance state and disabling interaction immediately.
- Node syntax checks main/preload/renderer passed. Isolated Node VM verified menu animation/cleanup, interrupted entrance, repeated close and reduced-motion fallback; CSS keyframes verified. No visual GUI verification performed.
- Release build and SHA-512 verification passed. Fresh public GitHub API confirms draft=false and installer/latest.yml/blockmap present for v2.0.314.

## 2026-10-27 - App-Version 2.0.315
- OpenAI Docs skill used. Fresh official sources: https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference, https://developers.openai.com/codex/changelog (Node fetch HTTP 200, redirect https://learn.chatgpt.com/docs/changelog after web size limit).
- Installed global npm PATH Codex CLI and fresh npm dist-tags stable: 0.164.0. No upgrade needed. Reviewed presets, inline model/permissions, image previews, enterprise MCP authentication, resume/compaction and Windows proxy fixes. Inspected main.js exec JSON/app-server flags, preload bridge and renderer settings; installed exec --help verified. No integration changes required for this UI update. Model-specific extra effort levels and experimental features deferred; user settings/custom models preserved. No model/account calls performed.
- Effort popover now closes with a 200ms fade, downward movement and scale toward its trigger. Removed header lightning icon and preserved centered heading via symmetric grid columns. aria-expanded tracks opening/closing.
- Node syntax checks main/preload/renderer passed. Isolated VM checks passed for effort exit keyframes/duration, cleanup, repeated close and reduced-motion fallback. Icon removal asserted. No visual GUI verification performed.
- Release build and SHA-512 manifest verification passed. Public GitHub API confirms draft=false and installer/latest.yml/blockmap present for v2.0.315.

## 2026-10-27 - App-Version 2.0.316
- OpenAI Docs skill used. Fresh official CLI/config references read: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog fetched via Node HTTP 200, redirect https://learn.chatgpt.com/docs/changelog after web size limit.
- Installed global npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd and fresh npm dist-tags stable: 0.164.0. No upgrade needed. Reviewed presets, inline model/permissions, image previews, enterprise MCP authentication, compaction/resume and Windows proxy fixes. Inspected main.js exec JSON/app-server integration, preload bridge and renderer settings; installed exec help checked. No integration changes required for this dialog update; experimental options deferred, user configuration preserved. No model/account requests performed.
- Versions dialog rebuilt with 480x488 dark card, scrollable content, release link and white confirmation button, separate hover states and keyboard focus cycle. Node syntax and UTF-8/release JSON checks passed. Isolated Electron diagnostic exited 1 without output; visual verification could not be completed.
- Isolated Node VM verified rendering, release URL, keyboard navigation and dismissal. Release build and SHA-512 manifest verification passed. Publication blocked: no GitHub Desktop credential or GH_TOKEN found. Local installer: dist/Programmer-Setup-2.0.316.exe.

- Publication retry on 2026-10-27 succeeded using the existing 2.0.316 build and GitHub Desktop credential. Publish-Update.ps1 SHA-512 verification passed; fresh unauthenticated GitHub API confirms draft=false, prerelease=false and installer/latest.yml/blockmap publicly listed.

## 2026-10-27 - App-Version 2.0.317
- OpenAI Docs skill used. Fresh official CLI/config sources read: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog freshly fetched via Node HTTP 200 after web size limit, redirect https://learn.chatgpt.com/docs/changelog.
- Installed global npm PATH CLI and latest stable npm version: 0.164.0. No upgrade required. Reviewed presets, inline model/permissions, terminal images, MCP authentication, compaction/resume and Windows proxy fixes. Inspected main.js exec JSON/app-server, preload bridge and renderer settings; installed exec help checked. No integration change required for this CSS fix. Additional model-dependent effort levels and experimental features deferred; user configuration preserved.
- Versions dialog scrollbar now uses scrollbar-width/color auto to allow Chromium pseudo-element styling; arrow buttons hidden, thumb border removed and radius 999px. Node syntax checks main/preload/renderer passed. Source and UTF-8/release JSON checks passed. Isolated Electron diagnostic exited 1 without output; visual verification unavailable.
- Release build and SHA-512 manifest verification passed. Fresh unauthenticated GitHub API confirms draft=false and installer/latest.yml/blockmap publicly listed for v2.0.317.

## 2026-10-27 - App-Version 2.0.318
- OpenAI Docs skill used. Fresh official CLI/config pages read: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog fetched via Node HTTP 200, redirect https://learn.chatgpt.com/docs/changelog after web size limit.
- Installed global npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm dist-tags latest: 0.164.0. No upgrade required. Reviewed presets, inline settings, image previews and MCP authentication. Inspected main.js exec flags/app-server, preload bridge and renderer settings; installed exec help checked. No integration change required for this explorer update; experimental features deferred, user settings preserved.
- New-file icon updates on each input. Accessible inline warning and red focus indicator report invalid names, trailing dots/spaces, control characters and reserved Windows devices; Enter revalidates and API failures use the same warning. Valid extensionless files remain supported.
- Node syntax checks main/preload/renderer passed. Isolated VM validation cases and live-icon source checks passed. No visual GUI verification performed.
- JavaScript, HTML and fallback icon VM checks and UTF-8 checks passed. Release build and SHA-512 manifest verification passed. Fresh public GitHub API confirms draft=false and installer/latest.yml/blockmap for v2.0.318.

## 2026-10-27 - App-Version 2.0.319
- Fresh official documentation consulted: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed). Changelog fetched via Node HTTP 200 at https://learn.chatgpt.com/docs/changelog after web content-size limit; reviewed 0.164.0 features and fixes including presets, inline model/permissions, image previews, enterprise MCP authentication, compaction/resume and Windows proxy fixes.
- Installed PATH CLI: codex-cli 0.164.0. Fresh npm dist-tags stable: 0.164.0. No CLI upgrade needed. Inspected main.js exec arguments and app-server account bridge, preload IPC and renderer integration. Installed exec --help confirms used JSON/sandbox/config flags. No compatible integration change required for this editor update; TUI-only and experimental options deferred. User models/settings preserved. No account/model request performed.
- Added HTML skeleton and tag completion, closing tag suggestions, paired tag insertion, contextual indentation, CSS hex color underlines; automatic save no longer invokes formatting. Explicit save retains the user's formatSave preference.
- Node syntax checks renderer/main/preload passed. Isolated VM verified skeleton/title selection, closing tag context, paired and void tags, JS/CSS suggestions and autosave without formatting. No visual GUI verification performed.
- Publication verification pending.
- Additional indentation checks passed for paired HTML, braces and existing indentation; UTF-8 checks passed. Release build and SHA-512 verification passed. Fresh unauthenticated GitHub API confirms draft=false and all three assets (installer, latest.yml, blockmap) publicly visible for v2.0.319.

## 2026-10-27 — v2.0.320
- Fresh PATH CLI: 0.164.0; npm latest: 0.164.0. No upgrade needed.
- Official sources consulted: https://developers.openai.com/codex/changelog (direct fetch exceeded size; official search returned current October entries; full retrieval blocked), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (followed official redirects to learn.chatgpt.com). Current CLI changes concern TUI presets/settings/image previews; no exec integration changes required. Full changelog retrieval remains unverified due to fetch size/markdown 404.
- Inspected main.js exec arguments and account bridge, preload.js IPC, renderer.js handling. Installed exec --help confirms JSON, sandbox, image, ephemeral and config flags. User models and settings preserved; TUI/experimental additions deferred.
- Muted inline error design, warning symbol, hidden duration/toolbar; concise German capacity/model errors and duplicate-line removal for existing/new chats. Limit reset actions preserved.
- Node syntax checks passed for renderer/main/preload. Isolated VM passed capacity, missing model, usage limit and duplicate checks; source UTF-8 check passed. No visual GUI verification performed. Publication pending.
- Publication complete: installer SHA-512 verified by release script; fresh unauthenticated GitHub API confirms draft=false and all three release assets publicly visible for v2.0.320.

## 2026-10-27 - App-Version 2.0.321
- Fresh official sources reviewed: https://developers.openai.com/codex/changelog (Node fetch HTTP 200, redirected to https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference.
- Installed PATH global npm CLI and current npm stable: 0.164.0. No upgrade required. Reviewed presets, inline model/permission settings, terminal image previews, enterprise MCP authentication, resume/compaction fixes and Windows proxy fixes. Inspected main.js exec JSON/app-server integration, preload IPC bridge and renderer settings; installed exec --help confirms current flags. No integration changes needed for asset replacement; experimental additions deferred, existing settings/custom models preserved.
- Replaced build/icon.png with the exact user-supplied PNG; byte equality and PNG dimensions verified. Existing shared references cover title bar, window icons, preview and Windows installer.
- Node syntax checks for main/preload/renderer passed. Windows installer build and publisher SHA-512 verification passed. Publication blocked: Publish-Update.ps1 could not find a GitHub Desktop credential or GH_TOKEN. Local installer: dist/Programmer-Setup-2.0.321.exe. No public release claimed.
## 2026-10-27 - App-Version 2.0.322
- Fresh official sources reviewed: https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference and https://developers.openai.com/codex/changelog (Node fetch HTTP 200 after web content limit, redirected to https://learn.chatgpt.com/docs/changelog). OpenAI Docs skill used.
- Installed npm PATH CLI and current stable npm version both 0.164.0; no upgrade required. Reviewed presets, inline model/permissions arguments, image previews, enterprise MCP authentication, compaction/resume and Windows proxy fixes. Inspected main.js exec/app-server integration, preload bridge and renderer selection flow; installed exec help verified. No integration changes needed for button styling. Experimental features deferred; user settings preserved.
- Selection button restyled with monochrome gradient, sparkle SVG, softer shadows, hover/active states, keyboard focus and reduced-motion support. Hidden behavior and selection action preserved. Node syntax checks main/preload/renderer and UTF-8/release JSON checks passed. Visual GUI verification not yet performed.


- Version 2.0.322: release build and SHA-512 manifest verification passed. Fresh unauthenticated GitHub API returned HTTP 200, draft=false, prerelease=false and all three installer/update assets publicly listed. No visual GUI verification performed.

## 2026-10-27 - App-Version 2.0.323
- OpenAI Docs skill applied. Fresh sources: https://developers.openai.com/codex/changelog (Node fetch HTTP 200 after web size limit, official redirect to learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed).
- Installed npm PATH CLI and npm stable: 0.164.0. Reviewed presets, inline settings, image previews, enterprise MCP auth, resume/compaction and Windows proxy fixes. main.js exec JSON/sandbox/config integration, preload IPC and renderer settings inspected; installed exec help verified. No integration changes required for keyboard fix; TUI/experimental additions deferred; user models/settings preserved.
- Reserved Ctrl/Cmd+S ahead of configurable shortcuts, removed duplicate textarea handler, added save success/error handling. VM regression passed lowercase/uppercase and Ctrl/Cmd variants with conflicting open binding and remapped save: exactly one save, no opening, default prevented, success confirmed. Node syntax checks renderer/main/preload passed. No visual changes.
- Publish-Update.ps1 completed: installer build, SHA-512 manifest comparison, three asset uploads and release publication succeeded.

## 2026-10-27 - App-Version 2.0.324
- OpenAI Docs skill applied. Fresh official CLI/config reference read with redirects; changelog fetched via Node HTTP 200 at https://learn.chatgpt.com/docs/changelog after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed npm PATH CLI and fresh npm stable: 0.164.0. Reviewed current presets, inline model/permissions, terminal image previews and enterprise MCP authentication. Inspected main.js exec/app-server integration, preload bridge and renderer settings; installed exec help checked. No integration changes required; TUI/experimental options deferred and user settings preserved.
- Highlight all exact names in the open file on caret movement or whole-word selection, including hyphenated markup/CSS names. Exact case-sensitive occurrences; no semantic scope resolution. VM regression covers boundaries, JS operators, Unicode, split DOM nodes, selection and caret preservation. Node syntax checks main/preload/renderer and existing editor assistance checks passed. No visual GUI verification performed.
- Publication complete: installer build and SHA-512 verification passed. Fresh unauthenticated GitHub API confirms draft=false, prerelease=false and installer/latest.yml/blockmap publicly listed for v2.0.324.

## 2026-10-27 - App-Version 2.0.325
- OpenAI Docs skill applied. Official CLI and config reference read with redirects. Changelog fetched via Node HTTP after web content-size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed PATH CLI and fresh npm stable both 0.164.0; exec help verified. Reviewed presets, inline settings, resume/compaction and Windows proxy fixes. Inspected main.js exec/app-server, preload IPC and renderer settings; no integration changes required for this CSS fix. TUI/experimental additions deferred; user settings preserved.
- Editor selection now mixes code background with 22% code foreground, with theme-aware readable foreground, independent of interface accent.
- Verification: Node syntax checks passed for main/preload/renderer. Isolated Electron computed selection styles confirmed background approximately #424344 and foreground #d4d4d4 for both neutral and red interface accents; diagnostic exited cleanly.
- Publication blocked: Publish-Update.ps1 built Programmer-Setup-2.0.325.exe and verified its manifest/hash, then stopped because no GitHub login or GH_TOKEN was available. No release upload/publication completed.

## 2026-10-27 – Separate iPad-Web-App

Installierte CLI und npm latest: 0.164.0. Quellen, relevante Integrationssichtung, erfolgreiche Tests sowie konkrete Abruf- und Electron-Blocker sind in web/VERIFICATION.md dokumentiert. Changelog-Abruf unvollständig; keine Codex-Integration geändert. Keine Windows-Veröffentlichung, da die neuen Webdateien nicht im Installer gebündelt werden.

## 2026-10-27 - v2.0.329
- Removed desktop iPad button and access dialog; updated browser diagnostic expectation.
- Codex installed and npm stable checked fresh: both 0.164.0. No CLI upgrade required.
- Sources consulted: https://developers.openai.com/codex/changelog (fetch failed: content exceeds 4 MB; markdown fallback 404), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed).
- Reviewed main.js exec/app-server calls, preload bridge and renderer model/effort settings against installed exec help and configuration reference. Existing low/medium/high selection remains supported; additional levels are model/client dependent and deferred. No integration change required for this title-bar removal; user settings preserved. Full changelog review blocked by source retrieval limit.
- Node syntax checks and desktop initialization VM check passed: no button or dialog created. No visual GUI verification claimed.
- Publish-Update.ps1 succeeded; public unauthenticated API and HEAD checks verified release and all three assets (HTTP 200).

## 2026-10-27 - v2.0.331
- Official OpenAI sources consulted fresh: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Redirects followed. Changelog web size limit resolved by Node fetch of https://learn.chatgpt.com/docs/changelog (HTTP 200).
- Installed npm PATH CLI 0.164.0; npm stable 0.164.0. Reviewed stable presets, inline permissions/model arguments, terminal images, enterprise MCP auth, compaction/resume and Windows proxy fixes. Inspected main.js exec JSON integration, preload IPC and renderer settings; installed exec help verified. No integration changes needed for file diagnostic decorations. Experimental/TUI features deferred; user settings preserved.
- Added red names/counts in tree and tabs using existing diagnostics, with cached results and dirty/save dot. Existing editor assistance checks, new file diagnostic VM checks (CSS/JSON, correction, dirty/save, removed file), and Node syntax checks main/preload/renderer passed. No visual GUI verification performed.
- Publication: Publish-Update.ps1 completed installer/hash verification and uploaded installer, latest.yml and blockmap; release v2.0.331 published.

## 2026-10-27 - App-Version 2.0.332
- OpenAI Docs skill applied. Fresh official CLI and configuration reference opened at https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog web size limit; Node fetch of https://developers.openai.com/codex/changelog succeeded HTTP 200, redirected to https://learn.chatgpt.com/docs/changelog. Reviewed stable 0.164.0 presets and inline model/reasoning/permission settings.
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade needed. Inspected main.js exec JSON/sandbox/reasoning/app-server, preload bridge, renderer integration. Installed exec help succeeds. No integration update required for local editor suggestions; experimental/TUI additions deferred, user configuration preserved.
- Added explicit clickable German suggestions for common HTML tag typos, document declaration and missing equals. Custom elements, comments and raw text excluded. Ambiguous tag guesses omitted. Suggestions also appear in problem list and file error counts.
- Verification: node --check renderer.js; tests/editor-suggestions.cjs and tests/html-attribute-fixes.cjs passed. No visual GUI verification performed.
- Publish-Update.ps1 completed: Windows installer, SHA-512 verification, installer/manifest/blockmap upload and public release v2.0.332 succeeded.

## 2026-10-27 - App-Version 2.0.333
- Fresh official CLI/config-reference pages opened with redirects; changelog fetched via Node HTTP 200 after web size limit: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed PATH CLI and npm stable both 0.164.0; exec help checked. Reviewed main.js spawn/JSON integration, preload IPC and renderer settings. No integration changes needed for local HTML corrections; experimental/TUI features deferred, user configuration preserved.
- Code-only correction preview, Tab acceptance, multiline missing HTML closures and missing opening angle terminator. Existing closing tags respected. Node syntax checks main/preload/renderer and editor suggestion, attribute and assistance regressions passed. No visual GUI verification performed.
- Publication blocked: Publish-Update.ps1 built dist/Programmer-Setup-2.0.333.exe and verified manifest/hash, then failed because no GitHub login or GH_TOKEN was available. No public release or asset upload completed.

- Publication retry 2026-10-27: Publish-Update.ps1 -UseExistingBuild -SkipLocalUpdateHint succeeded. Installer, latest.yml and blockmap uploaded; v2.0.333 published. Unauthenticated GitHub API confirmed draft=false/prerelease=false; public HEAD checks returned HTTP 200 for all three assets.

## 2026-10-27 - App-Version 2.0.334
- OpenAI Docs skill applied. Fresh official CLI and config-reference pages opened, redirects followed. Changelog fetched with Node (HTTP 200) after web size limit: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed PATH CLI 0.164.0 and npm stable 0.164.0. Reviewed presets, inline settings, resume/compaction fixes and Windows proxy support. Inspected main.js exec JSON/reasoning/sandbox and app-server, preload bridge and renderer settings. Installed exec help succeeds. No integration changes needed for CSS animation; experimental/TUI changes deferred, user settings preserved.
- Dirty dot now persists as a pseudo-element with opacity/scale transitions in both directions and on close hover; stable button size and reduced-motion support. Renderer syntax passes. Legacy check-file-problems.cjs fails because its VM lacks editorFixes (existing harness mismatch); no renderer JavaScript changed.
- Verification: isolated offscreen Electron rendering passed: opacity 0 -> 0.638 -> 1 -> 0.237 -> 0, button width stays 17px. Initial hidden-window checks did not repaint exit frames; offscreen rendering resolved the diagnostic limitation. Diagnostic process exited and temporary scripts removed.
- Publication: Publish-Update.ps1 built dist/Programmer-Setup-2.0.334.exe and verified manifest/hash, then failed: no GitHub login or GH_TOKEN available. No upload or public release completed.

- Publication retry 2026-10-27: Publish-Update.ps1 -UseExistingBuild -SkipLocalUpdateHint succeeded. Installer, latest.yml and blockmap uploaded; v2.0.334 published. Unauthenticated GitHub API confirmed draft=false/prerelease=false; public HEAD checks returned HTTP 200 for all three assets.

- v2.0.335 publication succeeded: installer hash verified, all three assets uploaded; unauthenticated GitHub API confirms public non-draft release and three assets.

## 2026-10-27 - v2.0.336
- OpenAI Docs skill applied. Fresh official sources: https://developers.openai.com/codex/changelog (web size limit; Node fetch succeeded HTTP 200 at https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (redirects followed).
- Installed npm PATH CLI and npm latest stable both 0.164.0. Installed exec help checked; reviewed presets, inline settings, MCP authentication, compaction/resume fixes and Windows proxy support. Inspected main.js exec JSON/reasoning/sandbox and app-server integration, preload.js and renderer.js. No compatible integration changes needed for this selection CSS update; TUI and experimental features deferred, user settings preserved.
- Editor selection changed from yellow to light blue #8ecbff, retaining dark #171717 text. Node syntax checks for main/preload/renderer passed. Isolated Electron computed styles verified both colors with white and red interface accents; process exited successfully.
- Publication succeeded: installer SHA-512 verified by release script. Unauthenticated GitHub API confirms public non-draft release and all three assets; public HEAD requests returned HTTP 200.


## 2026-10-27 - v2.0.337
- OpenAI Docs skill applied. Fresh official CLI and configuration reference opened with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog web size limit; Node fetch succeeded HTTP 200 at https://learn.chatgpt.com/docs/changelog (original https://developers.openai.com/codex/changelog).
- Installed npm PATH CLI and npm latest stable both 0.164.0. Installed exec help checked. Reviewed presets, inline settings, enterprise MCP authentication, compaction/resume and Windows fixes. Inspected main.js exec JSON/reasoning/sandbox integration, preload bridge and renderer settings. No compatible integration change required for icon asset update; experimental and TUI additions deferred; user configuration preserved.
- Removed excess transparent padding from build/icon.png, preserving proportions and transparency with a 32px margin on a 1024px canvas. Visible logo width increases from 71% to 94% of the icon area (about 32% larger at the same taskbar size). Visual asset inspection passed; main/preload/renderer Node syntax checks passed.
- Publication succeeded: installer SHA-512 verified, installer/latest.yml/blockmap uploaded and v2.0.337 published. Unauthenticated GitHub API and public HEAD checks confirmed release and all three assets HTTP 200.

## 2026-10-27 - v2.0.338
- OpenAI Docs skill applied. Fresh official sources: https://developers.openai.com/codex/changelog (Node fetch HTTP 200 after web size limit), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (redirects followed).
- Installed PATH CLI and latest npm stable both 0.164.0. Exec help checked. Inspected main.js JSON/sandbox/reasoning/app-server, preload bridge and renderer. Reviewed presets, inline settings, MCP authentication, Windows and compaction fixes. No integration changes required; experimental/TUI additions deferred, user settings preserved.
- Single-line green correction preview and completion of unfinished HTML value attributes with caret inside quotes. Renderer syntax, existing editor/attribute/assistance checks and class completion/caret regressions passed. No visual GUI verification performed.

- Publication succeeded: release script verified installer hash and uploaded installer, manifest and blockmap. Public HEAD checks completed; see execution results.

## 2026-10-27 - App-Version 2.0.339
- Installed PATH npm CLI: 0.164.0; fresh npm stable: 0.164.0. No upgrade needed.
- Official sources read: https://developers.openai.com/codex/changelog (web size limit and PowerShell redirect failure; successfully read https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed).
- Reviewed 0.164.0 presets, inline model/permissions, compaction/resume, Windows proxy and configuration override fixes. Inspected main.js exec/app-server, preload.js IPC and renderer integration. Installed exec help verified. No compatible integration changes required for this minimap update; experimental/TUI features deferred, user settings preserved. No account/model request performed.
- Node syntax, existing editor assistance/suggestion regressions and minimap scrolling/bounds checks passed. No visual GUI verification claimed.
## 2026-10-27 - App-Version 2.0.340
- Fresh official sources: https://developers.openai.com/codex/changelog (web size limit; Node fetch HTTP 200 at https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (redirects followed). Installed PATH CLI and fresh npm stable both 0.164.0; installed exec help checked.
- Reviewed 0.164.0 presets, inline model/permissions/speed, MCP authentication and compaction/resume fixes. Inspected main.js exec reasoning/sandbox/JSON integration, preload bridge and renderer. No integration change required. Existing model and effort choices preserved; extra effort levels and speed controls deferred pending per-model capability support rather than showing controls that do not affect execution.
- Compact combined model/effort control; dark sketch surface, palette/custom colors, brush width, broad pen, eraser, bounded undo and discard confirmation. Node syntax and UTF-8 checks passed. Isolated bounded Electron interaction checks passed for strokes, undo, eraser, discard/continue, palette and narrow-window bounds. Hidden-window screenshot captured but not used as proof of final visual quality (capture appeared stale).
- Publication succeeded: release script verified installer SHA-512 and published installer, latest.yml and blockmap. Public HEAD checks returned HTTP 200 for all three assets.

## 2026-10-27 - App-Version 2.0.341
- OpenAI Docs used. Fresh official CLI and config pages opened: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog web size limit; Node fetch HTTP 200 at https://learn.chatgpt.com/docs/changelog, stable 0.164.0 notes read.
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest 0.164.0; no upgrade required. Reviewed presets, inline settings, resume/compaction and Windows proxy fixes. main.js account rateLimits/read, reset credit consume and session JSON mapping, preload.js usage/reset bridge and renderer.js inspected. exec help succeeds. No required integration migration; TUI/experimental additions deferred; user models/settings preserved.
- UI: vector info centered with flex, logout removed from limit card, reset action only with available credits, per exhausted window local reset timestamp and duration, explicit unknown/elapsed handling. Existing 30-second usage refresh updates card.
- Verification: Node renderer syntax and VM reset timing checks pass (unknown, absolute, relative, multiple windows, elapsed). Isolated Electron starts successfully; DOM checks pass for centered SVG, conditional reset button, removal without credits and absent logout. No account reset consumed during checks.
- Publish-Update.ps1 succeeded: installer hash verified, all three assets uploaded, public v2.0.341 release. Fresh unauthenticated GitHub API and download HEAD checks succeeded for installer, manifest and blockmap.

## 2026-10-27 - v2.0.342
- OpenAI Docs skill applied. Fresh official sources: https://developers.openai.com/codex/changelog (web size limit; Node fetch HTTP 200, redirected to https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (redirects followed).
- Installed PATH CLI 0.164.0; npm dist-tags latest stable 0.164.0. No upgrade needed. Reviewed stable presets, inline model/speed/permissions, resume/compaction fixes and Windows proxy changes. main.js, preload.js and renderer.js exec integration inspected. No unrelated migration required; experimental and TUI-only additions deferred.
- Config reference documents service_tier="fast" mapping to priority. Added opt-in per-request fast override through stored renderer selection, queue snapshot and existing preload IPC. Global config and custom models preserved. Availability and actual speed remain model/account dependent; no fixed speed multiplier promised.
- Removed composer/header arrows. Entire effort heading opens model selection; left lightning toggles fast mode with blue active state and usage tooltip.
- Verification: Node syntax checks main/preload/renderer passed. Installed CLI accepts config/help invocation. Isolated bounded Electron diagnostic passed heading click, arrow removal, fast enable/disable, saved state and reopening; exit 0 (GPU diagnostic messages only). No model request or account quota consumed during tests.
- Publication succeeded: installer hash verified by release script; public non-draft v2.0.342 release with all three assets verified through unauthenticated GitHub API and HTTP 200 download HEAD checks.

## 2026-10-27 - v2.0.343
- OpenAI Docs skill applied. Fresh official CLI and configuration pages opened via developers.openai.com redirects. Changelog exceeded web size limit; Node fetch read 0.164.0 notes from https://learn.chatgpt.com/docs/changelog. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed npm PATH CLI: 0.164.0 (AppData/Roaming/npm/codex.cmd); fresh npm dist-tags latest stable: 0.164.0. No upgrade required. Installed exec help checked. Reviewed presets, inline model/reasoning/speed/permissions and MCP auth changes; inspected main.js exec flags and JSON integration, preload.js and renderer.js. No required protocol/config migration for project scaffolding; TUI/experimental changes deferred. Existing models, permissions and global configuration preserved.
- Roblox project scaffolding uses Rojo 7 mapping, Luau server/client/shared files, baseplate and spawn. Read official Rojo new-game and installation documentation. Separate Studio, CLI and plugin requirements explained in generated README and release notes.
- Verification: Node syntax checks main/preload/renderer/scaffolding passed. check-roblox.cjs passed parallel directory collision, complete file contents, mapped directory existence, UTF-8 and preservation of edited existing project. Bounded isolated Electron diagnostic exited 1 without stdout/stderr explanation; GUI verification unavailable, not marked successful. No Studio gameplay or Rojo build verified (tools not installed for this check).
- Publication succeeded: installer SHA-512 verified by Publish-Update.ps1; public non-draft release and all three assets verified with fresh unauthenticated GitHub API and HTTP 200 HEAD requests (cache-busting after cached 404).

## 2026-10-27 - v2.0.344
- OpenAI Docs skill applied. Fresh official CLI and configuration reference retrieved via https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference redirects. Changelog web size limit; Node fetch HTTP 200 from https://developers.openai.com/codex/changelog redirected to https://learn.chatgpt.com/docs/changelog and read stable 0.164.0 notes.
- Installed npm PATH CLI 0.164.0; fresh npm dist-tags latest 0.164.0. No upgrade needed. Reviewed presets, inline model/reasoning/speed/permissions, MCP authentication, resume/compaction and Windows proxy fixes. Inspected main.js exec flags/JSON integration, preload IPC and renderer model/effort handling; installed exec help passed. No relevant integration migration required for this CSS fix. TUI/experimental changes deferred; custom models and global configuration preserved.
- Composer model button now shrinks and truncates with ellipsis, removing the incorrect fixed width allowance. Plan chip can shrink; action buttons retain their widths.
- Verification: isolated Electron run exited 1 without diagnostic output. Chrome initially failed GPU sandbox startup; bounded headless Chrome with an isolated profile and sandbox disabled passed all 48 combinations of widths 220/240/280/300/360/480, running, plan and fast states with long model text. Every visible button stayed inside the composer. No model requests made.
- Publication succeeded: Publish-Update.ps1 verified installer hash and uploaded all assets. Fresh unauthenticated GitHub API confirmed public non-draft v2.0.344 and three assets; every download HEAD returned HTTP 200.

## 2026-10-27 - v2.0.345
- OpenAI Docs skill applied. Fresh official CLI and configuration pages opened via https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (redirects followed). Changelog web size limit; Node fetch HTTP 200 at https://developers.openai.com/codex/changelog redirected to https://learn.chatgpt.com/docs/changelog; read stable 0.164.0 notes.
- Installed PATH CLI 0.164.0; fresh npm latest stable 0.164.0; no upgrade required. Installed exec help checked. Reviewed presets and inline model/reasoning/speed/permissions. Inspected main.js exec configuration, preload.js IPC and renderer.js queue/model/effort handling. No integration migration required for this CSS fix; experimental/TUI additions deferred and user settings preserved.
- Effort heading explicitly uses vertical flex with zero gap, centered effort above model. Long model names are bounded; lightning and reset remain in side columns.
- Verification: bounded headless Chrome layout checks passed for widths 220 and 256 with standard and long custom model names: stacking, centering, side buttons, track below header and text bounds. No model request or full app visual verification claimed.
- Publication succeeded: installer hash verified by release script; public non-draft release and all three assets verified via fresh unauthenticated GitHub API and HTTP 200 download HEAD checks.

## 2026-10-27 - v2.0.346
- OpenAI Docs skill applied. Fresh official CLI and config reference opened via https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (redirects followed). Changelog web size limit; Node fetch HTTP 200 from https://developers.openai.com/codex/changelog redirected to https://learn.chatgpt.com/docs/changelog; stable 0.164.0 entry read.
- Installed PATH npm CLI 0.164.0; fresh npm dist-tags latest stable 0.164.0. Installed exec help checked. Reviewed presets, inline model/reasoning/speed/permissions and configuration compatibility. Inspected main.js exec sandbox/reasoning/service_tier and app-server integration, preload bridge and renderer. No required integration migration for panel visibility change; experimental/TUI additions deferred and user settings preserved.
- X fully hides Codex and releases its grid column. Reference logo in title bar reopens existing panel, preserving chat/draft and width. Closing expanded panel resets expansion. Keyboard focus and aria-expanded updated. Ask Codex reopens panel. Window resize while hidden preserves chat width.
- Verification: Node syntax checks main/preload/renderer passed. Bounded headless Chrome fixture using actual CSS and renderer panel handlers passed 22 interaction/layout assertions for open/close, expanded close, sidebar open/closed, editor growth, focus, aria state and chat/draft retention. Full application visual check not performed. No model request made.
- Publication succeeded: Publish-Update.ps1 verified installer SHA-512 and uploaded all three assets. Fresh unauthenticated GitHub API confirmed public non-draft v2.0.346; installer, latest.yml and blockmap download HEAD requests all returned HTTP 200.

## 2026-10-27 - v2.0.347
- OpenAI Docs skill applied. Fresh official CLI and config reference opened via https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference with redirects. Changelog web size limit; Node fetch HTTP 200 from https://developers.openai.com/codex/changelog to https://learn.chatgpt.com/docs/changelog confirmed stable 0.164.0 dated 2026-10-23.
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest stable 0.164.0. No upgrade needed. Installed exec help checked. main.js exec sandbox/service_tier and app-server integration, preload bridge and renderer inspected. No integration changes required for logo styling; experimental/TUI features deferred, user configuration preserved.
- Replaced baked-in card PNG with transparent vector logo (Simple Icons v11 OpenAI path), 28px visible mark instead of approximately 13px. Hover background removed; existing accessible button and panel toggle preserved.
- Verification: Node syntax checks main/preload/renderer passed. Actual asset/source assertions passed SVG reference, transparent path-only geometry, 28px size and transparent hover. Full application visual verification not performed.
- Publication succeeded: release script verified installer hash; fresh unauthenticated GitHub API confirmed public non-draft release and all three assets. All download HEAD requests returned HTTP 200.

## 2026-10-27 - v2.0.348
- OpenAI Docs skill applied. Fresh official CLI and configuration reference opened with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog exceeded web limit; Node fetch HTTP 200 from https://developers.openai.com/codex/changelog redirected to https://learn.chatgpt.com/docs/changelog; read stable 0.164.0 notes dated 2026-10-23.
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest stable 0.164.0. No upgrade required. Installed exec help read. Inspected main.js sandbox/service_tier/app-server integration, preload bridge and renderer. Presets, inline model/permissions and MCP authentication changes require no migration for panel animations. Experimental/TUI features deferred; existing settings preserved.
- Panel uses short grid, slide and opacity animations on opening/closing. Cancels stale animations on rapid actions, retains chat state, moves focus, makes closing panel inert and honors reduced motion. Bounded cleanup handles suspended animation frames.
- Verification: Node syntax checks main/preload/renderer passed. Bounded headless Chrome fixture passed 34 motion/interaction/layout assertions including sidebar states, expanded close, rapid reversal, focus, chat/draft retention, final grid and reduced motion. Full app visual verification not performed; no model request made.
- Publication succeeded: Publish-Update.ps1 verified installer hash and uploaded all three assets. Fresh unauthenticated GitHub API confirmed public non-draft v2.0.348; installer, manifest and blockmap download HEAD checks returned HTTP 200.

## 2026-10-27 - v2.0.349
- OpenAI Docs skill applied. Fresh official CLI and config reference opened with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog web size limit; Node fetch HTTP 200 from https://developers.openai.com/codex/changelog to https://learn.chatgpt.com/docs/changelog; stable 0.164.0 notes read.
- Installed PATH CLI 0.164.0; fresh npm latest 0.164.0. No upgrade required. Exec help checked; main.js exec sandbox/service_tier/app-server, preload IPC and renderer inspected. No migration required for CSS clipping. Experimental/TUI changes deferred; settings preserved.
- Model button and effort-menu model use clip instead of ellipsis. Node syntax checks passed; CSS source checks passed. Full app visual check not performed.
- Publication blocked: Publish-Update.ps1 built installer 2.0.349 but found no GitHub authentication. Local installer: dist/Programmer-Setup-2.0.349.exe. No public update claimed.


## 2026-10-27 - v2.0.350
- OpenAI Docs skill applied. Fresh official CLI and configuration reference opened with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog exceeded web size limit; fresh Node fetch HTTP 200 redirected from https://developers.openai.com/codex/changelog to https://learn.chatgpt.com/docs/changelog, confirming stable 0.164.0 dated 2026-10-23.
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest stable 0.164.0. No upgrade needed. Installed exec help checked; inspected main.js sandbox/service_tier/app-server, preload bridge and renderer integration. Presets and configuration additions require no migration for sketch animation changes. Experimental/TUI changes deferred; user settings preserved.
- Sketch view and discard confirmation animate opacity and transform on entry and exit. Closing waits for animation completion; stale animations and timers are canceled, closing layers are inert, focus is restored, reduced motion supported.
- Verification: Node renderer syntax passed. Bounded headless Chrome using actual HTML/CSS and sketch handlers passed 19 assertions for entry, exit, confirmation, continue, discard, focus, rapid reversal, cleanup and reduced motion. Full app visual check not performed; no model requests made.
- Publication blocked: Publish-Update.ps1 built installer 2.0.350 and verified its SHA-512 against latest.yml, then found no GitHub authentication. Local installer: dist/Programmer-Setup-2.0.350.exe. No public update claimed.

## 2026-10-27 - v2.0.351
- OpenAI Docs skill applied. Fresh official CLI and config reference opened via https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference with redirects. Changelog web size limit; fresh Node fetch HTTP 200 from https://developers.openai.com/codex/changelog redirected to https://learn.chatgpt.com/docs/changelog; stable 0.164.0 notes dated 2026-10-23 read.
- Installed PATH CLI 0.164.0; fresh npm latest stable 0.164.0. No upgrade needed. Installed exec help checked; main.js exec sandbox/service_tier/app-server, preload bridge and renderer integration inspected. Presets, inline model/permissions and MCP authentication changes require no integration migration for this CSS adjustment. Experimental/TUI changes deferred; user settings preserved.
- Title-bar Codex logo reduced from 28px to 20px; existing 36x30px button preserved.
- Verification: logo dimensions and button geometry source assertions passed; release notes JSON and UTF-8 checks passed; Node syntax checks main/preload/renderer passed. Full app visual verification not performed. No model requests made.
- Publication succeeded: release script verified installer hash and uploaded all assets. Fresh unauthenticated GitHub API confirmed public non-draft v2.0.351 with three assets; all download HEAD requests returned HTTP 200.


## 2026-10-27 - v2.0.352
- OpenAI Docs skill applied. Fresh official CLI and configuration reference opened: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (redirects followed). Changelog exceeded web size limit; fresh Node fetch HTTP 200 from https://developers.openai.com/codex/changelog redirected to https://learn.chatgpt.com/docs/changelog; stable 0.164.0 notes dated 2026-10-23 read.
- Installed PATH CLI 0.164.0; fresh npm dist-tags latest stable 0.164.0. No upgrade needed. Exec help checked; main.js exec sandbox/service_tier/app-server and preload bridge inspected. Presets, inline model/permissions and MCP authentication changes require no migration for removal of the selection button. Experimental/TUI features deferred; settings preserved.
- Removed Ask Codex markup, CSS, positioning, selection measurement and click handler. Cursor-line updates remain on selection, key and pointer events.
- Verification: source checks confirm no button or obsolete handlers remain; UTF-8 checks passed. Full app visual verification not performed; no model requests made.
- Publication succeeded: release script verified installer hash; fresh uncached unauthenticated GitHub API confirmed public non-draft v2.0.352 and three assets; download HEAD checks returned HTTP 200. German release notes encoding verified before publication.

## 2026-10-27 - v2.0.353
- OpenAI Docs skill applied. Fresh official CLI and configuration reference opened via https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference with redirects. Changelog web size limit; fresh Node fetch HTTP 200 redirected https://developers.openai.com/codex/changelog to https://learn.chatgpt.com/docs/changelog; stable 0.164.0 notes dated 2026-10-23 read.
- Installed PATH CLI 0.164.0; fresh npm latest stable 0.164.0. No upgrade needed. Installed exec help checked. Inspected main.js sandbox/service_tier/app-server, preload IPC and renderer. Presets, inline model/permissions and MCP authentication changes require no migration for the context menu. Experimental/TUI additions deferred; user settings preserved.
- Added borderless editor context menu with selection-preserving clipboard, delete, raw replacement, search, formatting and select-all actions. Ask Codex appends filename and selection to the existing draft without sending. Keyboard navigation, Escape and viewport clamping supported. Restored missing suggestion measurement node discovered during inspection.
- Verification: Node syntax main/preload/renderer passed. Context menu behavioral fixture passed clipboard, delete, multiline replacement, selection preservation, draft retention, stale edits, Escape and viewport bounds. Existing editor assistance and word highlight checks passed. Full app visual verification not performed; no model requests made.
- Publication succeeded: release script verified installer hash and uploaded all three assets. Fresh unauthenticated GitHub API confirmed public non-draft v2.0.353; all three download HEAD checks returned HTTP 200.

## 2026-10-27 - v2.0.354
- OpenAI Docs skill applied. Fresh official CLI and configuration reference opened with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog exceeded web size limit; fresh Node fetch HTTP 200 redirected https://developers.openai.com/codex/changelog to https://learn.chatgpt.com/docs/changelog; stable 0.164.0 notes dated 2026-10-23 read.
- Installed PATH CLI 0.164.0; fresh npm dist-tags and version confirm latest stable 0.164.0. No upgrade needed. Installed exec help and main.js exec sandbox/service_tier/app-server integration inspected alongside preload and renderer syntax. Presets, inline permissions and MCP authentication changes require no migration for this CSS change. Experimental/TUI features deferred; user settings preserved.
- Codex title-bar logo fades to 55% opacity on hover with a 150ms transition and returns to full opacity on mouse leave.
- Verification: CSS source assertions, release notes JSON/UTF-8 checks and Node syntax main/preload/renderer passed. Full app visual verification not performed; no model requests made.
- Publication succeeded: release script verified installer hash and uploaded all three assets. Fresh unauthenticated GitHub API confirmed public non-draft v2.0.354; all three download HEAD checks returned HTTP 200.

## 2026-10-27 - v2.0.355
- Fresh official CLI and configuration reference opened with redirects; changelog web size limit worked around using Node fetch HTTP 200 to https://developers.openai.com/codex/changelog (redirect https://learn.chatgpt.com/docs/changelog); stable 0.164.0 notes read. Sources: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference.
- Installed PATH CLI and npm latest stable both 0.164.0. Installed exec help, main.js exec integration, preload bridge and renderer inspected. No CLI upgrade or configuration migration needed for shared app history. Experimental/TUI additions deferred; user settings preserved.
- Shared chat storage across project directories; automatic deduplicated legacy migration; legacy data retained on failed storage writes; active chat and draft preserved on folder switch. Existing retention and save preferences apply.
- Verification: global-chat-history fixture passed migration, duplicates, malformed data, quota failure and folder-switch guards. Node syntax main/preload/renderer passed. Existing prompt-regression fixture fails with preparingUpdate undefined in its isolated VM (unrelated pre-existing fixture dependency); no model calls or full GUI verification performed.

## 2026-10-27 - v2.0.356
- OpenAI Docs skill applied. Fresh official CLI, configuration reference and app-server documentation opened with redirects. Changelog exceeded web size limit; fresh Node fetch HTTP 200 to https://developers.openai.com/codex/changelog redirected to https://learn.chatgpt.com/docs/changelog; 0.165.0 entry reviewed (Vertex provider, Terra catalog, session navigation). Sources: https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference, https://developers.openai.com/codex/app-server. No configuration migration required; custom models and user preferences preserved.
- Installed npm PATH CLI: 0.164.0; npm stable: 0.165.0. Installed exec help verified. Global CLI upgrade deferred: installation is C:/Users/julia/AppData/Roaming/npm outside writable workspace and this session cannot request elevated permissions. App installer does not update other computers' CLI.
- Account limits now queried directly with session-log fallback and last successful UI data retained on temporary failures; reset button remains conditional on confirmed credits. Global history restored at startup. Project scans abort after four seconds/10,000 files without committing partial undo snapshots. iPad implementation removed.
- Verification: Node syntax main/preload/renderer/preferences, 22 Chrome panel/layout checks, shared-history migration/recovery, terminal-event completion and queue recovery with 30 prompts, editor selection/context-menu actions, minimap bounds passed. No live model request or reproduction on the friend’s computer performed.
- Publication: initial create-release request returned HTTP 400; retry with the existing verified installer succeeded. Public v2.0.356 is non-draft and installer/latest.yml/blockmap each returned HTTP 200. Full install-dialog visual screenshot was not obtained; panel layout was verified in Chrome.

## 2026-10-27 - v2.0.357
- OpenAI Docs skill applied. Official sources opened: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects). Changelog fetched via Node HTTP 200 from https://developers.openai.com/codex/changelog to https://learn.chatgpt.com/docs/changelog after web size limit. Read 0.165.0 notes: Vertex provider, Terra catalog, session filters, experimental attached forks, reasoning changes.
- Installed npm PATH CLI 0.164.0; fresh npm dist-tags latest 0.165.0. Global npm installation is outside writable workspace; upgrade deferred due filesystem policy. Existing CLI exec help verified. Reviewed main.js exec sandbox/service_tier/app-server, preload and renderer integration. No migration needed for logo replacement; experimental APIs deferred and user settings preserved.
- Replaced build/icon.png with exact user attachment, 500x435. Existing titlebar, Discord preview, window icons, favicons and Windows builder references preserved. Original image visually inspected; byte equality confirmed. Build validation pending.
- Verification: main/preload/renderer Node syntax passed; packaged ASAR logo byte equality and UTF-8 release notes passed. Windows installer build and release-script SHA-512 validation passed. Full running-app visual check not performed.
- Publication blocked: no GitHub authentication found by Publish-Update.ps1. Local installer: dist/Programmer-Setup-2.0.357.exe. No public update claimed.

## 2026-10-27 - v2.0.358
- OpenAI Docs skill applied. Official CLI and configuration reference opened with redirects; changelog web size limit resolved by fresh Node fetch HTTP 200 to https://learn.chatgpt.com/docs/changelog. Reviewed stable 0.165.0 notes. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed PATH npm CLI 0.164.0; npm dist-tags stable 0.165.0. Installation at C:/Users/julia/AppData/Roaming/npm lies outside writable workspace; global upgrade deferred by filesystem policy. Installed exec help and main.js sandbox/reasoning/service_tier integration, preload bridge and renderer inspected. No protocol/configuration migration needed; experimental changes deferred. Added GPT-6.1 Terra to the picker; custom models and saved effort IDs preserved.
- Composer keeps full model/effort/chevron visible; low label is Gering. Model-only popover now 256px wide, capped at 276px, rounded to 18px with compact regular-weight rows and check-only selection.
- Verification: Node syntax main/preload/renderer passed. Isolated Electron layout diagnostic could not start (exit 1, no stderr), including retry without sandbox; visual GUI verification unavailable. Windows build and publication result recorded below after release script.
- Verification completed: model label/chevron/non-shrinking CSS and UTF-8 checks passed. Windows installer build and SHA-512 release-script verification passed. Release v2.0.358 published with installer, latest.yml and blockmap; public HEAD checks recorded in tool output.

## 2026-10-27 - v2.0.359
- OpenAI Docs skill applied. Fresh official CLI and config reference opened with redirects; changelog retrieved via Node HTTP 200 after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.165.0 additions (Vertex provider, Terra catalog, session navigation, experimental attached forks, reasoning changes).
- Installed PATH CLI 0.164.0; npm dist-tags latest stable 0.165.0. Global npm installation at C:/Users/julia/AppData/Roaming/npm is outside writable workspace; upgrade deferred by filesystem policy. Installed exec help and main.js sandbox/reasoning/service_tier/app-server integration, preload update bridge and renderer inspected. No migration needed for dialog styling; experimental changes deferred and user-selected settings preserved.
- All update states share compact rounded gray app-theme card; removed white installation colors. Search/download/install progress shown from beginning; download bar uses bounded percentage and app accent; reduced-motion preference respected.
- Verification: Chrome headless computed style and renderer drawUpdate checks passed in six states (checking, available, downloading, ready, installing, error), including gray background, zero border, 20px radius, progress visibility, 42% download and hidden install actions. Node syntax main/preload/renderer passed. Full running-app visual inspection not performed.
- Publication: Windows installer build and release-script SHA-512 verification passed; v2.0.359 published with installer, latest.yml and blockmap. Public availability checked separately after publication.

## 2026-10-27 - v2.0.360
- OpenAI Docs skill applied. Fresh official CLI/config reference opened with redirects. Changelog fetched HTTP 200 via Node after web size limit: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.165.0 Vertex provider, Terra catalog, session filters, experimental attached forks and reasoning changes.
- Installed PATH npm CLI 0.164.0; fresh npm dist-tags latest 0.165.0. Global installation outside writable workspace; upgrade deferred by filesystem policy. Installed exec help and main.js exec sandbox/service_tier/app-server, preload bridge and renderer integration inspected. No configuration/protocol migration needed for CSS changes; experimental features deferred and user settings preserved.
- Continuous 5px top drag strip and free left titlebar space support window dragging even with search focus. Composer wraps at narrow widths, preserves action sizes and truncates unusually long model names.
- Verification: 104 Chrome headless computed layout/drag checks passed across 180-600px card widths, idle/busy states, normal/custom model names and search focus. Node syntax main/preload/renderer passed. Native window drag interaction not manually verified.
- Publication: Windows installer build and release-script SHA-512 validation passed. Public non-draft v2.0.360 confirmed via unauthenticated GitHub API; installer, latest.yml and blockmap HEAD requests all HTTP 200.

## 2026-10-27 - v2.0.361
- OpenAI Docs skill applied. Fresh official CLI/config reference opened; changelog fetched HTTP 200 via Node after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks and reasoning changes.
- Installed PATH npm CLI 0.164.0; fresh npm dist-tags stable 0.165.0. Global npm installation outside writable workspace; upgrade deferred by filesystem policy. Installed exec help and main.js sandbox/reasoning/service_tier/app-server, preload and renderer integration inspected. No migration needed; experimental features deferred and settings preserved.
- Model selection returns to effort menu, including default and newly added custom models.
- Verification: isolated VM checks passed model/default/custom selection, save/draw/reopen order and composer anchor. Node syntax main/preload/renderer passed. Full running-app GUI verification not performed.
- Publication: Windows build and release-script SHA-512 validation passed; all three assets uploaded. Public non-draft release and all three asset HEAD checks returned HTTP 200.

## 2026-10-27 - v2.0.362
- Fresh official CLI/config documentation opened with redirects; changelog fetched through Node after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex provider, Terra catalog, session navigation, experimental thread forks and reasoning changes.
- Installed PATH CLI 0.164.0; npm stable 0.165.0. Existing global npm installation remains outside writable workspace; upgrade deferred by filesystem restrictions. main.js exec sandbox/reasoning/service_tier and app-server, preload bridge and renderer inspected. No protocol migration needed for sketch changes; experimental features deferred and user settings preserved.
- Sketch UI follows supplied references: SVG tool icons, eight-shape popover with drag previews, round brush cursor and thin vertical size slider. Native color picker retained for hue/RGB selection.
- Verification: Node renderer syntax; 19 Chrome motion/focus/dismissal checks; isolated Electron drawing, undo, discard, eraser, palette, layout and eight-shape render checks. Screenshot visually reviewed. Existing synchronous drawing check adapted to reduced motion for dismissal timing. Full app interaction not manually verified.
- Publication: Windows installer build and release-script SHA-512 validation passed. Public non-draft v2.0.362 and all three asset HEAD requests verified HTTP 200.


## 2026-10-27 - v2.0.363
- OpenAI Docs skill applied. Fresh official CLI/config reference opened with redirects; changelog fetched via Node HTTP 200 after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks and reasoning changes.
- Installed PATH npm CLI 0.164.0; fresh npm stable 0.165.0. Global installation outside writable workspace; upgrade deferred by filesystem policy. Installed exec help, main.js sandbox/reasoning/service_tier/app-server integration and preload bridge inspected. No migration needed for menu change; experimental features deferred and preferences preserved.
- Add menu retains exactly four actions. Files opens existing native multi-file chooser directly with no submenu.
- Verification: isolated VM checks four action labels, direct files callback and menu close; Node syntax main/preload/renderer and release notes JSON/UTF-8. Full running-app GUI not manually verified.
- Publication blocked: Windows installer build and release-script SHA-512 validation passed, but Publish-Update.ps1 found no GitHub authentication. Local installer dist/Programmer-Setup-2.0.363.exe. No public update claimed.


## 2026-10-27 - v2.0.364
- Fresh official CLI and config reference opened with redirects; changelog fetched via Node after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks and reasoning updates.
- Installed PATH npm CLI 0.164.0; fresh npm stable 0.165.0. Global npm installation outside writable workspace: upgrade deferred by filesystem restrictions. Inspected main.js exec sandbox/reasoning/service_tier and app-server, preload bridge and renderer plan flow; installed exec help checked. No integration migration needed for icon change; existing settings preserved.
- Plan control uses an always-visible lightbulb, borderless hover/focus hint and accessible pressed state. Add-menu icon matches.
- Verification: Node renderer syntax and isolated toggle, hover-label and focus checks passed. Full GUI visual check not performed.
- Publication: Windows installer build and release-script SHA-512 validation passed. Upload blocked by missing GitHub authentication. Local installer: dist/Programmer-Setup-2.0.364.exe. UTF-8 and release notes JSON checks passed.

## 2026-10-27 - v2.0.365
- OpenAI Docs skill applied. Fresh official CLI/config reference opened with redirects; changelog fetched via Node HTTP 200 after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex, Terra catalog, session navigation, experimental forks and reasoning changes.
- Installed PATH npm CLI 0.164.0, fresh npm stable 0.165.0. Installation at C:/Users/julia/AppData/Roaming/npm outside writable workspace; upgrade deferred by filesystem policy. Inspected main.js sandbox/reasoning/service_tier/app-server integration, preload bridge and renderer; installed exec help checked. No migration needed; experimental features deferred and settings preserved.
- Goal target icon shares plan control styling and borderless hover/focus hint. Setting appends goal to draft; clearing removes its line and preserves other draft text.
- Verification: Node syntax main/preload/renderer passed. Isolated goal set/clear and draft preservation checks recorded below. Full GUI visual inspection not performed.
- Verification completed: isolated goal set/clear, draft preservation, accessible labels and UTF-8 checks passed. Windows build and release-script SHA-512 verification passed. Published v2.0.365 with all three assets; unauthenticated public release and HEAD checks passed.

## 2026-10-27 - v2.0.366
- OpenAI Docs skill applied. Fresh official CLI/config pages opened with redirects; changelog fetched through Node after web content-size error. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks, reasoning and memory updates.
- Installed PATH global npm CLI 0.164.0; fresh npm stable 0.165.0. Global installation outside writable workspace; upgrade deferred by filesystem policy. Inspected exec sandbox/reasoning/service_tier and app-server integration in main.js, preload bridge and renderer. Installed exec help checked. No protocol migration required for CSS change; experimental features deferred and user settings preserved.
- Removed late editor scrollbar overrides and minimap inset; viewport card uses permanent gray background with existing drag feedback.
- Verification: isolated Electron computed styles confirm hidden textarea scrollbar, minimap right 0, permanent rgba(128,128,128,.18) card, and successful scrollTop change. No full app visual check performed.
- Publication: Windows build and release-script SHA-512 validation passed; public non-draft release and all three asset HEAD requests verified HTTP 200.

## 2026-10-27 - v2.0.367
- OpenAI Docs skill applied. Fresh official CLI/config reference opened with redirects; changelog fetched via Node HTTP 200 after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks, reasoning and memory changes.
- Installed PATH global npm CLI 0.164.0; fresh npm stable 0.165.0. Global installation outside writable workspace; upgrade deferred by filesystem policy. Inspected main.js exec sandbox/reasoning/service_tier/app-server, preload bridge and renderer minimap integration; installed exec help checked. No compatible protocol migration required for CSS change; experimental features deferred and user settings preserved.
- Hidden minimap viewport card while retaining minimap navigation and editor scrolling.
- Verification: isolated Electron computed styles confirmed card display none, hidden scrollbar and successful scrollTop change; Node syntax main/preload/renderer passed. Full running-app visual inspection not performed.
- Publication: Windows installer build and release-script SHA-512 validation passed. Public non-draft release and all three asset HEAD requests verified HTTP 200.

## 2026-10-27 - v2.0.368
- OpenAI Docs skill applied. Fresh official CLI/config reference opened with redirects; changelog fetched via Node HTTP 200 after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks, reasoning and memory changes.
- Installed PATH global npm CLI 0.164.0; fresh npm stable 0.165.0. Installation at C:/Users/julia/AppData/Roaming/npm outside writable workspace; upgrade deferred by filesystem restrictions. Inspected main.js exec sandbox/reasoning/service_tier/app-server integration, preload bridge and renderer plan flow; installed exec help checked. No integration migration required; experimental features deferred and preferences preserved.
- Goal and plan controls hidden until activated from add menu. Send button white for nonblank text and gray for empty/whitespace input, including hover.
- Verification: Node syntax main/preload/renderer passed. Isolated VM state checks and hidden Electron computed styles passed for inactive/active controls and empty/text send colors. No full running-app visual inspection performed.
- Publication: Windows build and release-script SHA-512 validation passed; public non-draft release and all three asset HEAD requests verified HTTP 200.


## 2026-10-27 - v2.0.369
- OpenAI Docs skill applied. Fresh official CLI and configuration reference opened with redirects; changelog fetched via Node after web content-size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks, reasoning and memory updates.
- Installed PATH global npm CLI 0.164.0; fresh npm dist-tags stable 0.165.0. Installation at C:/Users/julia/AppData/Roaming/npm outside writable workspace; upgrade deferred by filesystem policy. Inspected main.js exec sandbox/reasoning/service_tier and app-server integration, preload bridge and renderer cancellation flow; installed exec help checked. No protocol migration needed; experimental features deferred and preferences preserved.
- Replaced separate stop control and loading spinner with shared send/stop button. Empty busy composer shows filled square, text restores existing send arrow. Cancellation pending disables stop and failed cancellation restores it.
- Verification: Node syntax main/preload/renderer and isolated VM state matrix passed, including cancellation pending and no remaining separate stop references. Full running-app visual inspection not performed.
- Publication: Windows build and release-script SHA-512 validation passed. Public non-draft release and all three asset HEAD requests verified HTTP 200.

## 2026-10-27 - v2.0.370
- OpenAI Docs skill applied. Fresh official CLI/config reference opened with redirects; changelog fetched through Node after web content-size error. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks, reasoning and memory changes.
- Installed PATH npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm; fresh npm stable 0.165.0. Global upgrade outside writable workspace deferred by filesystem policy. Inspected main.js exec sandbox/reasoning/service_tier/app-server, preload bridge and renderer integration; installed exec help checked. No integration change needed for this CSS change; experimental features deferred and preferences preserved.
- Replaced Hex color underlines with permanent small square previews before values. Absolute positioning preserves code text width and textarea alignment.
- Verification: Node syntax checks main/preload/renderer passed. Isolated Electron check attempted twice but process exited without diagnostic output (spawnSync status 1); computed styles and full app appearance not verified. CSS inspected for static preview and removal of underline.- Publication: Windows installer build and release-script SHA-512 validation passed. Public non-draft release and all three asset HEAD requests verified HTTP 200.


## 2026-10-27 - v2.0.371
- OpenAI Docs skill applied. Fresh official CLI and configuration reference opened with redirects; changelog fetched via Node after web content-size error. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks and reasoning changes.
- Installed PATH global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm; fresh npm stable 0.165.0. Upgrade outside writable workspace deferred by filesystem policy. Inspected main.js exec sandbox/reasoning/service_tier/app-server integration, preload.js and renderer.js; installed exec help checked. No integration migration required for logo CSS; experimental changes deferred and preferences preserved.
- Title logo enlarged from 28 to 36 CSS pixels, constrained to titlebar height to avoid clipping.
- Verification: CSS sizing and titlebar containment inspected; full running-app visual inspection not performed.
- Publication: Windows installer build and release-script SHA-512 validation passed. Release published; public HEAD checks for installer, latest.yml and blockmap passed HTTP 200.

## 2026-10-27 - v2.0.372
- OpenAI Docs skill applied. Fresh official CLI and configuration reference opened with redirects; changelog fetched via Node after web content-size error. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks and reasoning changes.
- Installed PATH global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm; fresh npm stable 0.165.0. Upgrade outside writable workspace deferred by filesystem policy. Inspected main.js exec sandbox/reasoning/service_tier/app-server integration, preload bridge and renderer minimap; installed exec help checked. No integration migration required for this CSS fix; experimental features deferred and preferences preserved.
- Restored permanent borderless minimap viewport background; existing hover and drag highlights remain active. Existing scroll synchronization is retained.
- Verification: Node syntax checks main/preload/renderer passed. Isolated hidden Electron computed-style check passed: display block, rgba(128,128,128,0.12), viewport height 64 and top 32 as set. CSS visibility assertion passed. Full running-app visual inspection not performed.
- Publication: Windows installer build and release-script SHA-512 validation passed. Public non-draft release and all three asset HEAD requests verified HTTP 200.

## 2026-10-27 - v2.0.373
- OpenAI Docs skill applied. Fresh official CLI/config pages opened with redirects; changelog fetched via Node HTTP 200 after web content-size failure. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks, supported reasoning changes and memory updates.
- Installed PATH global npm CLI 0.164.0; fresh npm dist-tags stable 0.165.0. Installation C:/Users/julia/AppData/Roaming/npm is outside writable workspace; CLI upgrade deferred by filesystem policy. Inspected main.js exec sandbox/reasoning/service_tier/app-server integration, preload bridge and renderer usage; installed exec help checked. No compatible integration migration needed for button CSS change. Experimental features deferred; user settings preserved.
- Updates button enlarged to 88 x 30 pixels with 13px text. Isolated Electron computed layout verified dimensions, font and no text overflow. Node syntax checks main/preload/renderer passed. Full running-app visual inspection not performed.
- Publication: Windows build and release-script SHA-512 validation passed. Public non-draft release and all three public asset HEAD responses verified HTTP 200.

## 2026-10-27 - v2.0.374
- OpenAI Docs skill applied. Official CLI/config reference opened with redirects; changelog fetched via Node HTTP 200 after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks and reasoning changes.
- Installed global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm; fresh npm dist-tags stable 0.165.0. Upgrade outside writable workspace deferred by filesystem policy. Inspected main.js exec sandbox/reasoning/service_tier, preload bridge and renderer integration; installed exec help checked. No compatible integration migration needed. Experimental options deferred and user preferences preserved.
- Added read-only centered image-file previews with bounded binary IPC, restored tabs and code switching. Node syntax main/preload/renderer passed. Isolated VM image rendering, repeated opening and code restoration passed. Electron layout diagnostic exited status 1 without output; actual computed layout and full app visual appearance not verified.
- Publication: Windows build and release-script SHA-512 validation passed. Public non-draft release and all three asset HEAD requests verified HTTP 200.

## 2026-10-27 - v2.0.375
- OpenAI Docs skill applied. Fresh official CLI/config reference opened with redirects; changelog fetched via Node after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks and reasoning changes.
- Installed PATH global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm; fresh npm stable 0.165.0. Global installation is outside writable workspace; upgrade deferred by filesystem policy. Inspected main.js exec sandbox/reasoning/service_tier/app-server, preload bridge and renderer integration. Installed exec help checked. No compatible integration migration needed; preferences preserved and experimental changes deferred.
- Image attachment removal now uses the existing symmetric SVG x icon instead of a font glyph, with explicit flex centering and fixed icon dimensions.
- Verification: Node syntax main/preload/renderer passed. Electron computed-layout diagnostic exited 1 without error output; live layout and visual appearance could not be verified.
- Publication: Windows build and release-script SHA-512 validation passed. Public non-draft GitHub release and all three asset HEAD responses verified HTTP 200.

## 2026-10-27 - v2.0.376
- OpenAI Docs skill applied. Official CLI/config pages opened with redirects; changelog fetched via Node after web size limit. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex provider, Terra catalog, session navigation, experimental attached forks, memory and reasoning changes.
- Installed PATH global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm; fresh npm stable 0.165.0. Upgrade outside writable workspace deferred by filesystem policy. Inspected main.js exec sandbox/reasoning/service_tier/app-server, preload bridge and renderer integration; installed exec help verified. No compatible integration migration required for minimap change. User settings preserved; experimental features deferred.
- Added current cursor line marker to minimap; uses selection direction and shared minimap scale/scroll offset. Updates on cursor movement, edits, scroll, paint and resize. Offscreen marker hidden.
- Verification: Node syntax main/preload/renderer passed. Isolated VM tests passed for line 26, backward selection, first/last line, scroll and inactive editor. Full running-app visual inspection not performed.
- Publication: Windows build and SHA512 manifest validation passed. Fresh uncached public GitHub API returned 200, draft=false; installer, latest.yml and blockmap HEAD requests all returned 200.

## 2026-10-28 - 2.0.377
- Codex freshness: installed npm/PATH CLI 0.164.0; npm dist-tags latest 0.165.0. Global npm installation is outside writable workspace; CLI upgrade deferred by filesystem policy.
- Read official changelog https://developers.openai.com/codex/changelog (redirect https://learn.chatgpt.com/docs/changelog), CLI https://developers.openai.com/codex/cli and configuration reference https://developers.openai.com/codex/config-reference. Web changelog size limit worked around through direct HTTP retrieval.
- Reviewed 0.165.0 Vertex provider, Terra catalog, supported reasoning changes, memory defaults and experimental attached forks. Inspected main.js exec/app-server settings, preload bridge and renderer cursor synchronization; installed exec help checked. No integration migration needed for this CSS update; preserve settings and defer experimental features.
- Minimap current-line marker now uses a subtle gray background with side insets and no white accent.
- Verification: existing minimap cursor regression passed (line 26, backward selection, scrolling, no active file); renderer syntax passed. No GUI visual verification performed.
- Release verification: Windows installer build and SHA-512 manifest check passed; v2.0.377 published with installer, latest.yml and blockmap; public GitHub API confirms all three assets.

## 2026-10-28 - 2.0.378
- Fresh check: installed PATH/npm CLI 0.164.0 (C:/Users/julia/AppData/Roaming/npm/codex.cmd), npm latest stable 0.165.0. Global CLI update deferred: installation outside writable workspace.
- Consulted official https://developers.openai.com/codex/changelog (retrieved via redirected https://learn.chatgpt.com/docs/changelog because web tool exceeded size limit), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Reviewed Vertex provider, Terra catalog, reasoning overrides, memory defaults, experimental app-server forks.
- Inspected main.js exec flags/JSON events/app-server, preload.js bridge and renderer.js settings. Installed exec help confirms existing flags. No compatible integration changes required for drawing controls; preserve user settings and defer experimental forks.
- Fixed vertical range thumb clipping and active triangular track; forms use native crosshair, stale brush overlay hidden on tool change.
- Verification: isolated Electron regression passed for pen/forms/eraser switching, cursor leave, track width and no clipping; rendered screenshot inspected. Node syntax main/preload/renderer passed.
- Release: Windows build and manifest hash validation passed; public GitHub release draft=false and installer/latest.yml/blockmap HEAD requests all returned 200.

## 2026-10-28 - 2.0.379
- Fresh check using OpenAI Docs: PATH/global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd; npm dist-tags latest stable 0.165.0. Global update deferred because installation is outside writable workspace.
- Read https://developers.openai.com/codex/changelog (direct HTTP retrieval after web size limit), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference, following official redirects. Reviewed Vertex provider, Terra catalog, reasoning overrides, memory defaults and experimental attached app-server forks.
- Inspected main.js exec JSON/sandbox/reasoning/service_tier/app-server, preload.js and renderer.js integration. Installed exec help verified. No compatible integration migration required for icon asset change; preserve user settings and defer experimental features.
- Removed excess transparent padding from bundled icon: alpha content previously 282x291 within 500x435, now approximately 480x496 within square 512x512. Existing artwork and proportions preserved. Updated PNG visually inspected; actual installed desktop shortcut not yet verified.
- Release verification: Windows installer build and SHA-512 manifest validation passed. Generated Windows ICO PNG frame visually inspected. Public release and asset availability checked after publishing.

## 2026-10-28 - 2.0.380
- Fresh OpenAI Docs check: official changelog https://developers.openai.com/codex/changelog retrieved through Node after web size limit; CLI https://developers.openai.com/codex/cli and configuration https://developers.openai.com/codex/config-reference opened with redirects. Reviewed stable 0.165.0 Vertex provider, Terra catalog, session navigation, experimental app-server forks and supported reasoning changes.
- Installed PATH/global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd; fresh npm dist-tags latest 0.165.0. Global upgrade deferred because installation is outside writable workspace. Inspected main.js exec JSON/sandbox/reasoning/service_tier/app-server, preload.js and renderer.js integration; installed exec help checked. No integration migration needed for this CSS change; user settings preserved and experimental features deferred.
- Update button font increased from 13px to 15px, keeping 88x30px size.
- Verification: Node syntax checks main/preload/renderer passed. Isolated hidden Electron layout check passed for Update, Updates and 100 %: 15px font, 88x30px button, no horizontal overflow. Full running-app visual inspection not performed.
- Release: Windows installer build and SHA-512 manifest validation passed. Publication blocked: Publish-Update.ps1 reported no GitHub authentication (GitHub Desktop login or GH_TOKEN missing). Local installer: dist/Programmer-Setup-2.0.380.exe. No public download claimed.

## 2026-10-28 - 2.0.381
- Fresh OpenAI Docs check: official changelog fetched with Node after web size limit; CLI and config reference opened with official redirects. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.165.0 Vertex provider, Terra catalog, session navigation, experimental app-server forks, supported reasoning changes and memory defaults.
- Installed PATH/global npm CLI 0.164.0; fresh npm latest stable 0.165.0. Global installation at C:/Users/julia/AppData/Roaming/npm is outside writable workspace; upgrade deferred by filesystem policy. Inspected main.js exec flags and app-server, preload bridge and renderer integration; installed exec help verified. No integration migration required for this UI change; preserve user settings and defer experimental features.
- Removed project name and filesystem path from file-list header, retaining action buttons and flexible spacing. Removed renderer updates to the deleted heading.
- Verification: Node syntax checks main/preload/renderer passed. Header markup and removed renderer references checked; all three folder action controls retained. No GUI visual verification performed.
- Release: Windows build and SHA-512 manifest validation passed. Public GitHub release draft=false; installer, latest.yml and blockmap HEAD checks returned 200.

## 2026-10-28 - 2.0.382
- Fresh OpenAI Docs check: official changelog retrieved with Node following redirects after web size limit; CLI and configuration reference opened. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed PATH/global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd; fresh npm dist-tags latest stable 0.165.0. Global upgrade deferred because installation is outside writable workspace. Reviewed Vertex provider, reasoning overrides, memory defaults, Terra catalog and experimental attached forks. Inspected main.js exec/app-server flags, preload bridge and renderer integration; installed exec help checked. No compatible integration changes required; existing user settings preserved.
- Moved folder actions into the first tree row, preserving controls across redraws. Removed top tree padding; stop toolbar click/double-click/context-menu propagation to folder row. Empty project retains toolbar.
- Verification: Node syntax main/preload/renderer passed; markup and drawTree lifecycle reviewed. Hidden Electron layout probe could not start (exit 1, no diagnostic output); no GUI verification claimed.
- Release: Windows build and SHA-512 validation passed. Public release draft=false; installer, latest.yml and blockmap HEAD requests all returned HTTP 200.

## 2026-10-28 - 2.0.383
- Fresh OpenAI Docs check: official changelog fetched with Node after web size limit; CLI and configuration reference opened with official redirects. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.165.0 Vertex provider, Terra catalog, supported reasoning changes, memory defaults and experimental app-server forks.
- Installed PATH/global npm CLI 0.164.0; fresh npm dist-tags latest stable 0.165.0. Installation at C:/Users/julia/AppData/Roaming/npm is outside writable workspace; upgrade deferred by filesystem policy. Inspected main.js exec flags/app-server, preload bridge and renderer update integration; installed exec help verified. No integration migration required for CSS size change; user settings preserved.
- Update button reduced from 88x30px to 76x26px, retaining 15px text.
- Verification: Node syntax checks main/preload/renderer passed; final CSS dimensions and UTF-8 release notes checked. No GUI visual verification performed.
- Release: Windows installer build and SHA-512 manifest validation passed; publication script uploaded installer, latest.yml and blockmap and published v2.0.383.

## 2026-10-28 - 2.0.384
- Fresh OpenAI Docs check: official changelog retrieved using Node after web size limit; CLI and configuration reference opened with official redirects. Sources: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.165.0 Vertex provider, Terra catalog, reasoning overrides, memory defaults and experimental attached app-server forks.
- Installed PATH/global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd; fresh npm stable 0.165.0. Global upgrade deferred because installation is outside writable workspace. Inspected main.js exec JSON/sandbox/reasoning/service_tier and app-server, preload.js bridge and renderer.js integration; installed exec help verified. No integration migration needed for this CSS fix; preserve user settings and defer experimental features.
- Fixed selector specificity: normal, hover and active Codex label now consistently use transparent background and no transition. Previously the normal rule lost to #ai .assistant-label while hover won, causing a background change.
- Verification: Node syntax main/preload/renderer and release notes JSON passed; CSS specificity reviewed. No GUI visual verification performed.
- Release: Windows installer build and SHA-512 manifest validation passed. Publication blocked: Publish-Update.ps1 found no GitHub authentication (GitHub Desktop login or GH_TOKEN missing). Local installer: dist/Programmer-Setup-2.0.384.exe.

## 2026-10-28 - 2.0.385
- Fresh official documentation check: https://developers.openai.com/codex/changelog retrieved using Node following redirects after web size limit; https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference opened with official redirects. Reviewed stable 0.165.0 Vertex provider, Terra catalog, supported reasoning changes, memory defaults and experimental attached app-server forks.
- Installed CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd (global npm installation); fresh npm dist-tags stable 0.165.0. Global upgrade deferred because installation is outside writable workspace. Inspected main.js exec JSON/sandbox/reasoning/service_tier and app-server, preload bridge and renderer integration; installed exec help checked. No integration migration needed for this CSS change; user settings preserved and experimental features deferred.
- File tabs now use 14px Segoe UI, 26px height, 4px gaps and dark rounded backgrounds within a 36px bar, matching the supplied reference proportions. Close controls visible on active, hovered, dirty or keyboard-focused tabs.
- Verification: headless Chromium computed layout passed in normal and compact modes (14px font, 26px tabs, 36px bar). Node syntax main/preload/renderer passed. No full application visual verification performed.
- Previous unpublished v2.0.384 successfully published using existing build; script confirmed uploads of installer, latest.yml and blockmap.
- Release: Windows build and SHA-512 manifest validation passed. v2.0.384 and v2.0.385 public releases verified (draft=false); installer, latest.yml and blockmap HEAD checks returned HTTP 200 for both versions.

## 2026-10-28 - 2.0.386
- Fresh official documentation check: https://developers.openai.com/codex/changelog fetched with Node after web size limit; CLI https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference opened following official redirects. Reviewed stable 0.165.0 Vertex provider, Terra catalog, reasoning overrides, memory defaults and experimental app-server forks.
- Installed global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd; fresh npm dist-tags latest stable 0.165.0. Upgrade deferred because global installation is outside writable workspace. Inspected main.js exec flags/service tier, preload bridge and renderer effort integration; installed exec help checked. No integration migration required for CSS sizing; preserve settings and defer experimental features.
- Effort card width reduced from 256px to 208px; explicitly override inherited 250px minimum, cap to viewport and preserve borderless surface.
- Verification: Node syntax main/preload/renderer passed. CSS width, inherited minimum override, viewport cap and UTF-8 release notes checked. No GUI visual verification performed.
- Release: Windows installer build and SHA-512 manifest validation passed. Publication blocked: Publish-Update.ps1 found no GitHub authentication (GitHub Desktop login or GH_TOKEN missing). Local installer: dist/Programmer-Setup-2.0.386.exe. No public download claimed.

## 2026-10-28 - Version 2.0.387
- Installed global npm PATH CLI: 0.164.0; fresh npm dist-tags latest stable: 0.165.0. Installation C:/Users/julia/AppData/Roaming/npm lies outside writable workspace; upgrade deferred by filesystem policy.
- Consulted https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (latter redirect to learn.chatgpt.com). CLI/config pages retrieved. Changelog verification blocked: web fetch content exceeds 4 MiB; shell fallback returns HTTP 308; alternate markdown URL 404. No complete changelog verification claimed.
- Inspected main.js exec sandbox, reasoning, service_tier and app-server, preload IPC and renderer integration; installed exec help verified. No integration changes indicated by this CSS-only update. Experimental features and unrelated migrations deferred; user settings preserved.
- Minimap cursor background increased from rgba(180,180,180,.18) to rgba(205,205,205,.42), retaining size and position for a restrained highlight.
- Verification: existing minimap cursor regression passed (line positioning, backward selection, scrolling, no active file); renderer syntax passed. No visual GUI verification performed.
- Publication: installer build and SHA-512 manifest verification passed; release v2.0.387 published with installer, latest.yml and blockmap. Public unauthenticated API asset listing verified.

## 2026-10-28 - Version 2.0.388
- Fresh official OpenAI Docs check: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference opened following official redirects. Changelog https://developers.openai.com/codex/changelog blocked by web 4 MiB limit; official learn.chatgpt.com/docs/codex/changelog.md fallback returned 404. Full changelog verification unavailable, not claimed.
- Installed PATH global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd; fresh npm dist-tags stable 0.165.0. Upgrade deferred because installation lies outside writable workspace. Installed exec help checked. Inspected main.js exec JSON/sandbox/reasoning/service_tier and app-server integration, preload IPC and renderer; no integration migration indicated for this search change. Preserve user settings, defer unrelated experimental changes.
- Search opens on click, compact borderless dropdown below titlebar with transparent backdrop. Windows WM_NCLBUTTONDOWN/HTCAPTION notification closes search while preserving native drag behavior.
- Verification: Node syntax main/preload/renderer passed; targeted VM regression passed for caption filtering, IPC notification, close/focus behavior and click binding. Electron diagnostic startup exits 1 with no stderr (also --version); GUI validation blocked, not claimed.
- Release: Windows installer build and SHA-512 manifest validation passed. Public unauthenticated GitHub API verified v2.0.388 draft=false and installer/latest.yml/blockmap assets. A redundant retry found existing release and made no changes.

## 2026-10-28 - Version 2.0.389
- Fresh official OpenAI Docs check: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference opened with official redirects. Changelog https://developers.openai.com/codex/changelog retrieval blocked by web 4 MiB content limit; full changelog review unavailable, not claimed.
- Installed global npm PATH CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd; fresh npm dist-tags latest stable 0.165.0. Upgrade deferred because global installation is outside writable workspace. Installed exec help checked; main.js sandbox/reasoning/service tier and app-server, preload and renderer integration inspected. No integration migration indicated for button CSS; preserve user settings and defer unrelated experimental changes.
- Updates button reduced from 76x26px with 15px font to 64x22px with 13px font, retaining centered label and existing states.
- Verification: Node syntax main/preload/renderer passed; final titlebar CSS specificity and fixed width/flex basis checked. No GUI visual verification performed.
- Release: Windows installer build and SHA-512 manifest validation passed; published v2.0.389. Public unauthenticated GitHub API verified draft=false and installer, latest.yml and blockmap assets.

## 2026-10-28 - 2.0.390
- Fresh official sources: https://developers.openai.com/codex/changelog (Node fetch after web size limit), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects). Reviewed 0.165.0 Vertex provider, Terra catalog, reasoning changes, memory defaults and experimental attached forks.
- Installed global npm PATH CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd; fresh npm dist-tags latest 0.165.0. Global upgrade deferred: installation outside writable workspace. Inspected main.js exec JSON, sandbox, reasoning, service_tier and app-server; preload bridge and renderer integration. Installed exec help verified. No compatible integration changes required for title search removal; preserve user settings and defer experimental features.
- Removed titlebar search markup and listeners; preserved draggable center space and Ctrl+P quick open. Node syntax checks passed. Full GUI visual verification not performed.
- Release: Windows build and SHA-512 manifest verification passed. Published v2.0.390; public non-draft release and installer, latest.yml, blockmap HTTP 200 verified.

## 2026-10-28 - 2.0.391
- Fresh official sources: https://developers.openai.com/codex/changelog (Node fetch after web size limit), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects). Current stable 0.165.0 includes Vertex provider and Terra catalog; no integration migration required for panel positioning. Existing model, reasoning and permission settings preserved. Experimental features deferred.
- Installed PATH global npm CLI 0.164.0; npm dist-tags latest stable 0.165.0. Global upgrade deferred because installation is outside writable workspace. Inspected main.js exec JSON/sandbox/reasoning/service tier and app-server, preload bridge and renderer actions; verified installed exec help.
- Expanded Codex now uses the workspace as positioning container and resets grid placement, covering the available workspace while preserving titlebar and activity bar. Original panel width returns on restore.
- Verification: 32 headless Chrome panel layout/interaction checks and 34 motion checks passed; Node syntax checks for main/preload/renderer passed. Full application visual inspection not performed.
- Release: Windows installer 2.0.391 built and SHA-512 manifest validation passed. Publication blocked: Publish-Update.ps1 found no GitHub login (GitHub Desktop credential or process GH_TOKEN). No public update claimed. Local installer: dist/Programmer-Setup-2.0.391.exe.

- Publication retry 2026-10-28: existing 2.0.391 build published successfully. Public unauthenticated GitHub API confirmed draft=false; installer, latest.yml and blockmap HEAD checks returned HTTP 200.

## 2026-10-28 - 2.0.392
- Fresh official sources checked: https://developers.openai.com/codex/changelog (Node fetch after web content-size limit), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed).
- Installed global npm CLI from PATH: 0.164.0; latest stable npm: 0.165.0. Global update deferred because installation is outside writable workspace. Stable release adds Vertex provider, Terra catalog, reasoning overrides and experimental app-server forks; no migration needed for this asset update. Experimental options deferred; user settings preserved.
- Inspected main.js exec JSON events, sandbox, model reasoning/service tier and app-server handlers, preload.js bridge and renderer.js model/effort actions. Installed exec help verified. No integration changes required for logo replacement.
- Replaced build/icon.png with the supplied logo, fitted proportionally to a transparent 1024x1024 canvas. Existing titlebar, favicon, Discord preview, BrowserWindow and Windows installer references use this shared asset.
- Verification: generated PNG visually inspected; transparency and dimensions checked; main.js, preload.js and renderer.js Node syntax checks passed. Windows build and release verification follow below.
- Release verification: packaged ASAR logo matches source bytes; extracted Windows EXE icon visually verified. Windows build and SHA-512 manifest validation passed. Version 2.0.392 published; public unauthenticated GitHub API confirmed draft=false and all three assets returned HTTP 200.


## 2026-10-28 - App-Version 2.0.393

- Logo in index.html von 36 auf 22 Pixel reduziert.
- Installiert: Codex CLI 0.164.0 (npm-Shim unter AppData/Roaming/npm); npm latest: 0.165.0. Globales Upgrade ausserhalb des beschreibbaren Workspace durch Dateisystemrichtlinie blockiert; nicht ausgefuehrt. Installer aktualisiert die externe CLI nicht.
- Offizielle Quellen frisch abgerufen: https://developers.openai.com/codex/changelog (Web-Abruf wegen Groessenlimit fehlgeschlagen; offizielles Suchergebnis gelesen), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (Weiterleitungen zu learn.chatgpt.com). Changelog-Markdown lieferte 404. Aktuelle 0.165-Aenderungen damit nicht vollstaendig verifiziert.
- Integration in main.js, preload.js und renderer.js geprueft: exec --json, Sandbox/Reasoning, app-server. Installierte exec/app-server-Hilfe erfolgreich. Keine erforderliche Integrationsaenderung aus verfuegbaren Quellen abgeleitet; globale Konfiguration und gespeicherte Modellauswahl unveraendert. Kein Modellaufruf.
- Verifikation: Electron/Chromium bestaetigt berechnete Logogroesse 22 x 22 Pixel bei Fensterbreiten 800 und 1400 Pixel. Erster Diagnoseaufruf ohne auswertbare Ausgabe; wiederholter Lauf mit Ergebnisdatei erfolgreich.
- Release 2.0.393 erfolgreich veroeffentlicht; SHA512-Abgleich im Publisher erfolgreich. Oeffentliche API bestaetigt drei Assets und draft=false; alle drei Download-URLs per HTTP HEAD mit Status 200 geprueft.

## 2026-10-28 - App-Version 2.0.394
- Titelleisten-Projektname um 70px nach rechts versetzt, passend zu Ordnernamen (48px Aktivitaetsleiste + 10px Baumrand + 14px Zeilenrand + 16px Pfeil + 7px Abstand + 18px Symbol + 7px Abstand = 120px).
- Frisch geprueft: codex.cmd 0.164.0; npm dist-tags latest 0.165.0. Globales Upgrade ausserhalb beschreibbarem Workspace nicht moeglich.
- Offizielle CLI- und Konfigurationsreferenz mit Weiterleitungen gelesen; Changelog durch Web-Groessenlimit blockiert, Markdown-Fallback 404. Vollstaendige Aktualitaetspruefung daher eingeschraenkt. Quellen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- main.js, preload.js und renderer.js auf exec JSON, Sandbox, Reasoning und app-server geprueft; installierte exec/app-server-Hilfe verfuegbar. Keine Integrationsaenderung fuer diese CSS-Korrektur erforderlich; Modellaufruf nicht ausgefuehrt. Globale Einstellungen unveraendert.
- Verifikation: Electron/Chromium misst fuer Projektnamen und Ordnernamen jeweils x=120px. Diagnosefenster unsichtbar und beendet. Beide Messungen erfolgten bei innerWidth=1384; keine schmale Fensterbreite bestaetigt.
- Release 2.0.394: Build und SHA512-Pruefung erfolgreich; oeffentliche GitHub-API draft=false; alle drei Assets HTTP HEAD 200.

## 2026-10-28 - App-Version 2.0.395
- Codex panel size toggle animates left/top/width/height for 280ms; interruption and close cancel motion, reduced-motion skips animation.
- Fresh official CLI/config reference read with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. https://developers.openai.com/codex/changelog blocked by web content limit; Markdown fallback 404. Full changelog verification unavailable.
- Installed PATH npm CLI 0.164.0; fresh npm dist-tags stable 0.165.0. Global upgrade outside writable workspace deferred. Inspected main.js exec JSON/sandbox/reasoning/service_tier and app-server, preload bridge and renderer. Installed exec/app-server help checked. No integration migration indicated; experimental changes deferred and user settings preserved.
- Node syntax checks pass. Isolated Electron diagnostic failed to start (exit 1, no output); GUI verification unavailable. Code inspected for interruption, final geometry and reduced motion. Temporary diagnostic removed.
- Release 2.0.395: installer build and publisher SHA512 verification passed. Public GitHub API draft=false; installer, latest.yml and blockmap HEAD HTTP 200.

## 2026-10-28 - App-Version 2.0.396
- Project title margin reduced from 70px to 22px: text starts at x=72px, aligned with top-level tree chevrons (48px activity bar + 10px tree inset + 14px row padding). Verified source geometry and Node syntax for main.js, preload.js, renderer.js. No GUI verification performed.
- Fresh official sources: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference, redirects followed. Changelog https://developers.openai.com/codex/changelog failed with web content-size limit; full freshness verification remains limited.
- Installed PATH npm CLI 0.164.0; fresh npm stable 0.165.0. Global upgrade outside writable workspace deferred. Actual main.js exec JSON, sandbox, reasoning/service tier and app-server integration, preload bridge and renderer inspected; installed exec help verified. No required integration change established for this CSS adjustment; experimental changes deferred, user settings preserved.
- Release 2.0.396: build and publisher SHA512 verification passed; public API draft=false, three assets, all download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.397
- Pane resize batches pointer input through requestAnimationFrame, caches bounds and uses relative pointer coordinates. Explicit hover reset and cleanup on pointerup/cancel/lostpointercapture/window blur. Keyboard resizing preserved.
- Fresh sources: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed). https://developers.openai.com/codex/changelog blocked by content-size limit; redirected Markdown fallback returned 404. Full changelog verification remains unavailable.
- Installed PATH npm CLI 0.164.0; fresh npm dist-tags and version stable 0.165.0. Global installation outside writable workspace; upgrade deferred. Inspected main.js exec JSON/sandbox/reasoning/service tier/app-server, preload bridge and renderer. Installed exec help verified. No integration migration established for pane resizing; experimental settings deferred, user configuration preserved.
- Verification: Node syntax main/preload/renderer passed; 34 browser motion checks passed; focused resize checks passed for batching, final position, capture loss and blur. Existing check-codex-panel.cjs failed parsing its DOM result; no successful visual inspection or measured smoothness claimed.
- Release 2.0.397: build and publisher SHA512 validation passed; public unauthenticated API draft=false and three assets; all download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.398
- Removed both horizontal active-line shadows; replaced with subtle #ffffff08 background. Cursor tracking and minimap behavior preserved. CSS rule inspected; Node syntax checks main/preload/renderer passed. No visual GUI verification performed.
- Fresh official CLI/config reference fetched, redirects followed: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog blocked by web content-size limit; redirected Markdown fallback 404. Full changelog verification unavailable.
- Installed PATH npm CLI 0.164.0; fresh npm dist-tags stable 0.165.0. Global npm shim under AppData/Roaming/npm outside writable workspace; upgrade deferred. Inspected main.js exec JSON/sandbox/reasoning/service tier/app-server, preload bridge and renderer. Installed exec help verified. No required integration change established for this CSS adjustment; experimental changes deferred, user configuration preserved.
- Release 2.0.398: build and publisher SHA512 validation passed; public API draft=false with three assets; all download HEAD requests HTTP 200. Active-line CSS and release-note encoding checks passed.

## 2026-10-28 - App-Version 2.0.399
- Automatic cursor-word highlighting removed while typing. Explicit whole-word selections still highlight occurrences; blur clears highlighting, focus restores explicit selection highlights.
- Verification: focused VM behavior checks passed for typing, explicit selection, collapsing selection, blur and refocus; Node syntax main/preload/renderer and existing editor assistance/minimap checks passed. No GUI visual check performed.
- Fresh official sources read with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. https://developers.openai.com/codex/changelog fetch failed with content-size limit; complete changelog verification unavailable.
- Installed npm PATH CLI 0.164.0, fresh npm dist-tags latest stable 0.165.0. Global installation at AppData/Roaming/npm outside writable workspace; upgrade deferred. Reviewed main exec JSON/sandbox/reasoning/service tier/app-server, preload bridge and renderer settings; installed exec help verified. No required integration migration established for this editor adjustment; user configuration preserved.
- Release 2.0.399: build and publisher SHA512 validation passed; public unauthenticated API draft=false and three assets, all download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.400
- Automatic completions start with the first character; expanded JS built-ins, contextual members for document/console/Math/JSON/window/localStorage/Promise, current-file identifiers preserved. Cursor navigation dismisses stale suggestions.
- Verification: Node syntax and editor assistance/regression checks passed, including CJS first-character completion, member trigger, accepting members without duplicating the receiver, local identifiers and unknown receivers. No visual GUI verification performed.
- Fresh official CLI/config reference read with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. https://developers.openai.com/codex/changelog blocked by content-size limit; redirected Markdown fallback 404. Complete changelog verification unavailable.
- Installed npm PATH CLI 0.164.0, fresh npm stable 0.165.0. Installation at AppData/Roaming/npm outside writable workspace, upgrade deferred. Inspected main exec JSON/sandbox/reasoning/service tier/app-server, preload bridge and renderer. Installed exec/app-server help verified. No integration migration established for local editor completions; user configuration preserved.
- Release 2.0.400: build and publisher SHA512 validation passed; public unauthenticated API draft=false with three assets; all three download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.401
- Code now extends behind the transparent minimap with a CSS alpha mask (40% text opacity in the right strip). Minimap opacity 65%, cursor marker alpha 18%, dragging viewport alpha 22%. Mask disabled for hidden minimap, wrapping and narrow containers.
- Verification: Node syntax main/preload/renderer and existing editor assistance checks passed. Isolated hidden Electron computed-style check confirmed right=0px, minimap opacity=0.65 and mask removal when hidden. Diagnostic exited and temporary script removed. No screenshot visual inspection performed.
- Fresh official CLI/config reference read with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. https://developers.openai.com/codex/changelog blocked by web content-size limit; redirected Markdown fallback 404. Complete changelog verification unavailable.
- Installed npm PATH CLI 0.164.0; fresh npm stable 0.165.0. Installation at AppData/Roaming/npm outside writable workspace; upgrade deferred. Inspected main exec JSON/sandbox/reasoning/service tier/app-server, preload bridge and renderer. Installed exec/app-server help verified. No integration migration established for this CSS change; user settings preserved.
- Release 2.0.401: build and publisher SHA512 validation passed; public unauthenticated API draft=false with three assets; all three download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.402
- Increased minimap opacity .65 to .85, added translucent background .24 and raised viewport/cursor alpha; underlying code mask preserved.
- Verified CSS values and UTF-8 release notes with Node; existing editor assistance checks passed. No screenshot verification.
- Fresh official sources: https://developers.openai.com/codex/changelog (web content size limit; redirected Markdown fallback 404), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (read after redirects). Full changelog verification blocked.
- Installed npm PATH CLI 0.164.0; fresh npm dist-tags latest 0.165.0. Global npm installation outside writable workspace; upgrade deferred by filesystem policy. Installer does not update CLI.
- Inspected main.js exec JSON/sandbox/reasoning/service tier/app-server, preload bridge and renderer; installed exec/app-server help verified. No required integration change established for this CSS update; settings preserved.
- Release 2.0.402: publisher build and SHA512 validation passed; public API draft=false and all three assets HTTP HEAD 200.

## 2026-10-28 - App-Version 2.0.403
- Minimap background alpha .06 over code, fading to opaque below actual scaled code end over 100px. Boundary follows content and scrolling; separate minimap text opacity .85.
- Verification: Node syntax and focused VM tests for short/long files and scrolled boundary passed; no screenshot inspection.
- Fresh official sources: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference read following redirects. Changelog https://developers.openai.com/codex/changelog blocked by content-size limit; redirected Markdown fallback 404; full changelog verification unavailable.
- Installed npm PATH CLI 0.164.0, fresh npm stable 0.165.0. Global npm shim outside writable workspace; upgrade deferred due filesystem restrictions. Installer does not update CLI.
- Reviewed main exec JSON/sandbox/reasoning/service tier/app-server integration, preload bridge and renderer; installed exec/app-server help verified. No required integration migration established for this UI change; model/client-specific reasoning and user settings preserved.
- Release 2.0.403: publisher build and SHA512 verification passed; public API draft=false and all three assets HTTP HEAD 200.

## 2026-10-28 - App-Version 2.0.404
- Minimap background alpha now .32 at top, .58 at scaled code end, fully opaque 100px below; underlying words remain visible with progressively less transparency.
- Verification: isolated hidden Electron computed-style check confirmed gradient alpha and dynamic 200px/300px boundary; temporary diagnostic removed. UTF-8 release notes parsed and checked. No screenshot inspection.
- Fresh official CLI/config reference read following redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog blocked by content-size limit; redirected Markdown fallback 404. Full changelog verification unavailable.
- Installed npm PATH CLI 0.164.0; fresh npm stable 0.165.0. Global installation at AppData/Roaming/npm outside writable workspace; upgrade deferred by filesystem restrictions. Installer does not update CLI.
- Inspected main.js exec JSON/sandbox/reasoning/service tier/app-server and preload/renderer integration references; installed exec/app-server help verified. No required integration migration established for CSS update; user settings preserved.
- Release 2.0.404: publisher build and SHA512 validation passed; unauthenticated public API draft=false with three assets; all three download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.405
- Added Tokens insgesamt to usage popover, summing cumulative totals once per local session ID across sessions and archived_sessions. CODEX_HOME supported, unchanged files cached, streams avoid loading entire logs. UI explains local scope and missing deleted/ephemeral sessions; missing data shown explicitly.
- Verification: Node syntax checks main/renderer/preload/token module passed. check-token-usage.cjs passed cumulative snapshots, duplicate IDs, archives, malformed trailing JSON, cache invalidation and missing data. No screenshot verification.
- Fresh official sources read following redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. https://developers.openai.com/codex/changelog failed with 4194305+ content-size limit; redirected Markdown fallback 404. Full changelog verification blocked.
- Installed npm PATH CLI 0.164.0; fresh npm stable 0.165.0. Global npm installation outside writable workspace; upgrade deferred by filesystem restrictions. Installer does not update CLI.
- Inspected main.js exec JSON/sandbox/reasoning and account app-server integration, preload bridge and renderer usage handler. Installed exec and app-server help verified. Settings and models preserved; no additional required integration migration established.
- Release 2.0.405: publisher build and SHA512 validation passed; packaged module verified. Actual local scan returned 298 sessions without read failures. Public API draft=false with three assets; all download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.406
- Plan button swaps lightbulb for existing X icon on hover and keyboard focus. Existing click exits mode; fixed button dimensions retained.
- Node renderer syntax passed; installed exec/app-server help verified.
- Fresh official CLI and configuration reference read after redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog blocked by tool content-size limit; full changelog verification unavailable.
- Installed npm PATH CLI 0.164.0; fresh npm dist-tags stable 0.165.0. Global npm installation outside writable workspace; upgrade deferred due filesystem restrictions. Installer does not update CLI.
- Inspected main exec JSON/sandbox/reasoning/app-server integration, preload bridge and renderer. No integration migration established for icon change; user settings preserved.
- Hidden Electron computed-style check with simulated hover selector passed: bulb/X swap and return, dimensions 28x28 unchanged. Temporary diagnostic removed.
- Release 2.0.406: build and SHA512 validation passed; public API draft=false with three assets, all download HEAD requests HTTP 200.

- Release 2.0.407 retry and 2.0.408: publisher SHA512 validation passed; public API draft=false, all three download HEAD requests HTTP 200 for both releases.

## 2026-10-28 - App-Version 2.0.409
- Minimap gradient limited to actual code height; viewport highlight capped at code end. Remaining navigation area stays transparent.
- Verification: existing cursor VM scenarios and short-file background/viewport bounds passed; Node syntax checks passed. No screenshot inspection.
- Fresh official CLI/config-reference pages read following redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog blocked by tool content-size limit; full changelog verification unavailable.
- Installed PATH npm CLI 0.164.0; fresh npm dist-tags stable 0.165.0. Global installation outside writable workspace; upgrade deferred by filesystem restrictions. Installer does not update CLI.
- Inspected main exec JSON/sandbox/reasoning/app-server, preload bridge and renderer integration. Installed exec/app-server help verified. No required compatible integration migration established for this UI change; settings preserved.
- Release 2.0.409: publisher build and SHA512 validation passed; unauthenticated public API draft=false with three assets; all download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.410
- Centered effort/model cards over composer; 260ms upward fade/scale entrance respecting reduced motion. Borderless surfaces retained.
- Node syntax and VM checks passed: effort/model center, viewport clamp, vertical anchor and reduced motion. No screenshot verification.
- Fresh official CLI/config-reference read following redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog failed with content-size limit; full changelog verification unavailable.
- Installed npm PATH CLI 0.164.0 at AppData/Roaming/npm; fresh npm dist-tags stable 0.165.0. Global installation outside writable workspace; upgrade deferred by filesystem restriction. Installer does not update CLI.
- Inspected main exec JSON/sandbox/reasoning/app-server, preload bridge and renderer settings. Installed exec/app-server help verified. No required compatible integration migration established for this UI change; settings preserved.
- Release 2.0.410: publisher build/SHA512 validation passed; public API draft=false with three assets; all download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.411
- Usage button shows used and remaining percentage, clamped to 0..100; unavailable values show Limits. Removed CSS hiding button text.
- Fresh official CLI/config-reference read following redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog failed with content-size limit; full changelog verification unavailable.
- Installed npm PATH CLI 0.164.0 at AppData/Roaming/npm; fresh npm stable 0.165.0. Global installation outside writable workspace; upgrade deferred by filesystem restrictions. Installer does not update CLI.
- Inspected main exec JSON/sandbox/reasoning/service tier/app-server, preload bridge and renderer usage integration. Installed exec/app-server help verified. No required compatible integration migration established; settings preserved.
- Verification: Node syntax main/preload/renderer passed; corrected VM extraction verified 19%, 0%, 100%, out-of-range and missing data. UTF-8 release notes parsed. No screenshot verification.
- Release 2.0.411: publisher build/SHA512 validation passed; public API draft=false with three assets; all download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.412
- Button and limit card consistently show remaining percent (frei); card bars show remaining capacity.
- Verification: VM checks button/card/bar for used 0,19,100,-4,107 passed. Node syntax main/preload/renderer passed; UTF-8 notes parsed. No screenshot verification.
- Fresh official CLI and configuration reference read, following redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog failed with content-size limit; markdown fallback 404. Full changelog verification blocked.
- Installed PATH npm CLI 0.164.0; fresh npm dist-tags latest stable 0.165.0. Installation confirmed under AppData/Roaming/npm outside writable workspace; upgrade deferred due to filesystem restriction. Installer does not update CLI.
- Inspected main exec JSON/sandbox/reasoning/app-server, preload bridge and renderer usage integration. Installed exec/app-server help verified. No required compatible integration migration established for this display change; model and user settings preserved.
- Release 2.0.412: publisher build/SHA512 validation passed; public API draft=false with three assets; all download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.413
- Added italic inline completion suffix and borderless word-anchored suggestion card, preferring space above the line; keyboard selection updates preview. Click, scroll, blur and Escape dismiss preview.
- Verification: Node syntax main/preload/renderer and editor assistance plus suggestion regression checks passed, including preview suffix, acceptance and dismissal. No screenshot verification.
- Fresh official CLI and configuration reference read following redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog failed with content-size limit; redirected markdown fallback returned 404. Full changelog verification blocked.
- Installed npm PATH CLI 0.164.0 under AppData/Roaming/npm; fresh npm stable 0.165.0. Global installation outside writable workspace; upgrade deferred due filesystem restriction. Installer does not update CLI.
- Inspected main exec JSON/sandbox/reasoning/service tier/app-server integration, preload bridge and renderer. Installed exec/app-server help verified. No required compatible integration migration established for editor display change; settings preserved.
- Release 2.0.413: publisher build/SHA512 validation passed; public API draft=false with three assets; all download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.414
- Update dialog: full-width thin progress track, status below, improved spacing and stronger backdrop; borderless surface preserved. Shortened installation message and removed duplicate download percentage from body.
- Verification: Node syntax main/preload/renderer passed. Isolated hidden Electron diagnostic exited 1 without stdout/stderr; visual/layout runtime verification blocked. CSS inspected for narrow viewport sizing and stacked progress.
- Fresh official CLI/config-reference pages read following redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog failed with content-size limit; full changelog verification blocked.
- Installed npm PATH CLI 0.164.0 under AppData/Roaming/npm; fresh npm dist-tags stable 0.165.0. Global installation outside writable workspace; upgrade deferred by filesystem restrictions. Installer does not update CLI.
- Inspected main exec JSON/sandbox/reasoning/service tier/app-server, preload bridge and renderer. Installed exec/app-server help returned successfully. No required compatible integration migration established for this UI change; settings preserved.
- Release 2.0.414: publisher build/SHA512 validation passed; public API draft=false with three assets; all download HEAD requests HTTP 200.

## 2026-10-28 - App-Version 2.0.415
- Inline-only completion; removed floating suggestion list and decoupled keyboard acceptance from popup visibility.
- Fresh official CLI and config-reference read: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (official redirects followed). https://developers.openai.com/codex/changelog failed with content-size limit; full changelog check blocked.
- Installed npm PATH CLI 0.164.0 under AppData/Roaming/npm; fresh npm dist-tags latest 0.165.0. Global upgrade outside writable workspace deferred by filesystem restriction; installer does not update CLI.
- Inspected main exec JSON/sandbox/reasoning/app-server integration, preload bridge and renderer; installed exec/app-server help succeeded. No required integration change established for completion styling; user settings preserved.
- Verification: Node renderer syntax and existing editor assistance / suggestion regression checks passed. Visual screenshot comparison not performed.
- Release 2.0.415 upload interrupted before completion after discovering damaged German notes; corrected UTF-8 text and rebuilding as 2.0.416 without reusing the tag. Same-session CLI/docs check and editor verification apply to final 2.0.416 build.
- Release 2.0.416: publisher build/SHA512 validation passed; public release draft=false with three assets verified; installer, latest.yml and blockmap download HEAD returned HTTP 200. UTF-8 release notes verified. Full changelog and visual screenshot comparison remain unverified as documented above.

## 2026-10-28 - 2.0.417
- UI: Nutzungslimits verwenden ein eigenes circle-SVG (geschlossener Kreis ohne Zeiger); Denkaufwand behaelt gauge. Initiales und dynamisches Symbol angepasst.
- CLI installiert: 0.164.0, npm global unter AppData/Roaming/npm; npm dist-tags latest: 0.165.0. Globales Upgrade zurueckgestellt: Schreibrechte dieser Sitzung sind auf den Workspace beschraenkt. Installer aktualisiert die globale CLI nicht.
- Offizielle Quellen erneut konsultiert: https://developers.openai.com/codex/changelog (Abruf blockiert: content length >4194305; Markdown-Fallback 404), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (offizielle Redirects erfolgreich). Vollstaendige Changelog-Pruefung deshalb nicht moeglich.
- main.js, preload.js und renderer.js Integration gelesen: exec --json, --sandbox, --ephemeral, model_reasoning_effort und optional service_tier; installierte exec --help geprueft. Keine durch diese Symbolaenderung erforderliche Integrationsanpassung festgestellt; Modelle, Reasoning und Nutzereinstellungen unveraendert. Kein kostenpflichtiger Modellaufruf.
- Verifikation: node --check renderer.js erfolgreich. Geschlossenes SVG-circle in initialer und dynamischer Anzeige geprueft.
- Release 2.0.417: Build und SHA512-Pruefung im Publisher erfolgreich; oeffentliches Release mit drei Assets sowie HTTP-200-Downloads fuer Installer, Manifest und Blockmap bestaetigt. Keine visuelle GUI-Pruefung durchgefuehrt.

## 2026-10-28 - 2.0.418
- UI: Geschlossener Kreis neben Prozent frei um diagonalen Zeiger ergaenzt; initiale und dynamische Anzeige verwenden dasselbe SVG.
- Frisch geprueft: codex-cli 0.164.0 aus AppData/Roaming/npm; npm dist-tags latest und npm version 0.165.0. Globales Upgrade ausserhalb des beschreibbaren Workspace weiterhin blockiert; Installer aktualisiert CLI nicht.
- Offizielle CLI- und Konfigurationsreferenz erneut gelesen (Redirects verfolgt): https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog Abruf erneut wegen Inhaltsgroesse blockiert, Markdown-Fallback 404; vollstaendige Aktualitaetspruefung daher eingeschraenkt.
- main.js exec JSON/sandbox/reasoning und app-server, preload.js IPC sowie renderer.js geprueft; installierte exec-Hilfe erfolgreich. Keine erforderliche Integrationsanpassung fuer diese Symbolkorrektur festgestellt; bestehende Nutzereinstellungen erhalten.
- Verifikation: node --check renderer.js erfolgreich; SVG besteht aus geschlossenem Kreis und Pfad vom Mittelpunkt nach rechts oben. Keine visuelle GUI-Pruefung.
- Release 2.0.418: Publisher erfolgreich inklusive SHA512-Abgleich; oeffentliche API draft=false und drei Assets; alle drei Download-HEADs HTTP 200.

## 2026-10-28 - 2.0.419
- Editor: Enter owns newline insertion and eases horizontal viewport over 180 ms, revealing only the necessary distance; visible indentation preserves viewport. Paired delimiters retain inner caret. Input, pointer, wheel and focus changes cancel motion; reduced motion respected.
- Verification: Node syntax main/preload/renderer passed; check-newline-scroll.cjs passed (intermediate/final offsets, visible indent, reduced motion, plain Enter, autoindent, paired braces, selection replacement). Existing editor assistance and suggestion regressions passed. check-word-highlights.cjs fails: stale fixture expects caret-only matches although current syncCursorWord explicitly highlights only selections. Highlight implementation unchanged. GUI screenshot verification not performed.
- Fresh installed PATH CLI: codex-cli 0.164.0, npm installation at C:/Users/julia/AppData/Roaming/npm/codex.cmd. Fresh npm dist-tags latest stable 0.165.0. Global upgrade deferred because installation is outside writable workspace; installer does not update CLI.
- Official sources freshly fetched, redirects followed: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. https://developers.openai.com/codex/changelog fetch blocked by content-size limit; redirected Markdown fallback https://learn.chatgpt.com/docs/codex/changelog.md returned 404. Complete changelog review remains blocked.
- Inspected main.js exec JSON/sandbox/ephemeral/reasoning/service_tier and app-server integration, preload.js bridge and renderer.js settings. Installed exec and app-server help succeeded. No required compatible integration migration established for newline scrolling; selected models and user configuration preserved.
- Release 2.0.419: Publisher build and SHA512 validation succeeded; public release draft=false with installer, latest.yml and blockmap; all three download HEAD requests HTTP 200.

## 2026-10-28 - 2.0.420
- UI: Titlebar and left activity rail share --frame-bg (#353535). Removed rail border and titlebar bottom border for continuous navigation frame. Hover, active state and keyboard focus retained.
- Verification: Node syntax main/preload/renderer passed. Final CSS cascade checked for shared background and zero borders; UTF-8 release notes parsed and checked for replacement characters. No visual GUI verification performed.
- Fresh PATH CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd (npm global install); npm dist-tags latest stable 0.165.0. Global upgrade outside writable workspace deferred due filesystem restrictions; installer does not update CLI.
- Official sources freshly consulted with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. https://developers.openai.com/codex/changelog blocked by content-size limit; https://learn.chatgpt.com/docs/codex/changelog.md returned 404. Full changelog review remains blocked.
- Inspected main.js exec JSON/sandbox/ephemeral/reasoning/service_tier and app-server, preload.js bridge and renderer.js model settings. Installed exec/app-server help verified. No required compatible integration change established for navigation styling; custom models and user settings preserved.
- Release 2.0.420: Publisher build and SHA512 validation succeeded; public release draft=false with all three assets; installer, latest.yml and blockmap HEAD requests returned HTTP 200.

## 2026-10-29 - 2.0.421
- UI: Continuous #353535 frame extended with 7px bottom/right main padding, 10px workspace corner radii, including side-closed and codex-closed states. Chat content clips to rounded corners.
- Verification: Node syntax main/preload/renderer passed. Isolated Electron rendered script-stripped index.html; frame-preview.png inspected: continuous bottom/right frame and rounded workspace corners. Diagnostic reached capture after geometry checks for normal, side-closed, codex-closed and both-closed states. Static layout verified, not full interactive app behavior.
- Fresh CLI 0.164.0; fresh npm dist-tags latest stable 0.165.0. Global npm installation outside writable workspace: upgrade deferred due filesystem restrictions. Installer does not update CLI.
- Official sources freshly consulted with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Reasoning effort remains model/client-dependent; service_tier fast remains supported for advertised models. main.js exec JSON/sandbox/ephemeral/reasoning/service_tier and app-server, preload bridge, renderer model settings inspected; installed exec/app-server help verified. No required integration migration established for frame styling; custom settings preserved.
- https://developers.openai.com/codex/changelog failed with content length limit 4194305+; Markdown fallback https://learn.chatgpt.com/docs/codex/changelog.md returned 404. Complete changelog review remains blocked.
- Release 2.0.421: Publisher build and SHA512 verification succeeded; public release draft=false with three assets; all three download HEAD requests HTTP 200.

## 2026-10-29 - 2.0.422
- UI: Increased only bottom workspace frame from 7px to 10px. Right inset remains 7px; rounded corners retained.
- Verification: Node syntax main/preload/renderer passed; final frame CSS and UTF-8 release notes validated. No GUI screenshot verification performed.
- Fresh installed PATH CLI 0.164.0, npm global installation C:/Users/julia/AppData/Roaming/npm/codex.cmd; fresh npm stable 0.165.0. Global upgrade deferred because installation is outside writable workspace. Installer does not update CLI.
- Official sources freshly opened with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. https://developers.openai.com/codex/changelog failed with content length limit 4194305+; full changelog review blocked.
- Inspected main.js exec JSON/sandbox/ephemeral/reasoning/service_tier and app-server, preload bridge and renderer model settings. Installed exec/app-server help passed. No required compatible migration established for this frame styling update; user settings preserved.
- Release 2.0.422: Publisher build and SHA512 validation passed; public release draft=false with three assets verified; installer, latest.yml and blockmap download HEAD returned HTTP 200.

## 2026-10-29 - 2.0.423
- UI: Tabs share grey frame background. Active tab uses editor background with rounded connecting contours and subtle lines.
- Verification: Node syntax main/preload/renderer passed. Isolated bounded Electron diagnostic verified shared frame/tab background and pseudo-element; tab-frame-423.png visually inspected with three tabs. Static preview only, no full interactive app test.
- Fresh CLI 0.164.0; npm latest stable 0.165.0. Global npm installation outside writable workspace; upgrade deferred. Installer does not upgrade CLI.
- Official sources freshly opened: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (redirects followed). Reasoning levels and service_tier remain model-dependent. Changelog https://developers.openai.com/codex/changelog blocked by content-size limit; redirected Markdown fallback returned 404. Full changelog review blocked.
- Inspected main.js exec JSON/sandbox/ephemeral/reasoning/service_tier and app-server, preload bridge, renderer integration. Installed exec/app-server help passed. No required compatible integration migration established for tab styling; user configuration preserved.
- Release 2.0.423: Publisher build, SHA512 validation and upload/publication succeeded. Independent public API verification initially returned 404.

- Independent cache-bypassed public API confirmed draft=false and three assets; all three download HEAD requests HTTP 200.

## 2026-10-29 - 2.0.424
- UI: Removed active-tab outline shadows, connecting contour borders and tab-bar separator. Rounded solid-color connections retained, matching the borderless reference.
- Verification: Node syntax main/preload/renderer passed. Fresh bounded isolated Electron diagnostic confirmed no tab/bar outline shadows, zero contour borders and retained 8px curves; tab-frame-424.png captured and visually inspected. Static preview only.
- Fresh PATH CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd (npm global installation); fresh npm dist-tags latest stable 0.165.0. Upgrade outside writable workspace deferred due filesystem restrictions. Installer does not update CLI.
- Official sources freshly opened: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference with redirects followed. Reasoning levels and service_tier remain model/client-dependent. https://developers.openai.com/codex/changelog blocked by content-size limit 4194305+; https://learn.chatgpt.com/docs/codex/changelog.md returned 404. Full changelog review remains blocked.
- Inspected main.js exec JSON/sandbox/ephemeral/reasoning/service_tier and app-server, preload IPC bridge and renderer model settings. Installed exec/app-server help passed. No required compatible integration migration established for this CSS-only change; user settings preserved.
- Release 2.0.424: Publisher build, SHA512 validation and publication passed. Independent public API draft=false with three assets; all three download HEAD requests HTTP 200.

## 2026-10-29 - 2.0.425
- UI: Reverted tab overrides from 2.0.423/424 to prior compact tabs. Added 7px grey gutters between folder/editor/Codex panes with 10px corners connecting top and bottom frame. Removed idle separator lines; resize hover and focus remain.
- Verification: Node syntax checks main/preload/renderer passed. Fresh bounded isolated Electron preview side-frame-425.png visually inspected: continuous side gutters and rounded corners. Computed CSS checked for 7px margins, 10px editor radius and 26px tab height; static preview only, no full interactive app test.
- Fresh CLI 0.164.0 from PATH npm global C:/Users/julia/AppData/Roaming/npm/codex.cmd; npm dist-tags stable 0.165.0. Global upgrade deferred because installation is outside writable workspace; installer does not update CLI.
- Official sources freshly consulted: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (redirects followed). Reasoning and service_tier remain model/client-dependent. Changelog https://developers.openai.com/codex/changelog failed with 4194305+ content length limit; https://learn.chatgpt.com/docs/codex/changelog.md returned 404. Complete changelog review blocked.
- Inspected main.js exec/app-server integration, preload bridge and renderer settings; installed exec/app-server help checked. No required compatible integration migration established for this CSS change; user settings preserved.
- Release 2.0.425: Publisher build, SHA512 validation and publication passed. Independent public API draft=false with three assets; installer, latest.yml and blockmap HEAD requests HTTP 200.

## 2026-10-29 - Release 2.0.426
- Frame background now references --code-bg, matching the editor and following theme changes.
- Fresh check: installed CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd; npm stable 0.165.0. Global upgrade outside writable workspace deferred; installer does not update CLI.
- Official CLI and configuration reference fetched with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog blocked by 4194305+ content limit; complete changelog review remains incomplete.
- Inspected main.js exec/app-server arguments and preload.js/renderer.js settings; CLI exec and app-server help queried. No integration migration established for this CSS-only change. User settings preserved.
- Verification: isolated Electron computed-style check passed for body, main, titlebar and activity bar versus #ed in default and overridden code backgrounds; bounded process exited successfully.
- Release result: Windows installer and blockmap built; publisher passed manifest/hash validation, then stopped because no GitHub login was available. Version 2.0.426 has not been published.

## 2026-10-29 - Release 2.0.427
- UI: Clip sidebar content at inherited rounded corners without clipping its resize handle; allow Codex resize handle outside the pane; round its header; give tabs distinct hover colors and close-button feedback.
- Verification: Node syntax checks main/preload/renderer and check-pane-resize.cjs passed. Fresh bounded Electron hover diagnostic attempted, but Electron exited with status 1 before executing the script, without stderr or screenshot. Interactive rendering verification blocked in this environment.
- Fresh PATH CLI 0.164.0 from global npm C:/Users/julia/AppData/Roaming/npm/codex.cmd; npm stable 0.165.0. Global upgrade outside writable workspace deferred; installer does not update CLI.
- Fresh official sources: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (redirects followed). Changelog https://developers.openai.com/codex/changelog failed with 4194305+ content-size limit; full review blocked.
- Inspected main.js exec JSON/sandbox/ephemeral/reasoning/service_tier and app-server usage, preload bridge and renderer integration. Installed exec/app-server help passed. No compatible integration migration established for this CSS change; user configuration preserved.
- Release result: Publisher build and SHA512 verification passed; release v2.0.427 published. Independent unauthenticated API confirmed draft=false; installer, latest.yml and blockmap download HEAD returned HTTP 200. CSS regression assertions and release text encoding check passed.

## 2026-10-29 - GitHub publication retry (2.0.426 and 2.0.427)
- Stored GitHub Desktop credential available; repository push permission verified without exposing the credential.
- Published original existing 2.0.426 installer and blockmap using staged Publish-Update.ps1 -UseExistingBuild -SkipLocalUpdateHint. Reconstructed latest.yml with the original installer size and SHA512; publisher hash validation passed. Explicit make_latest=false preserves 2.0.427 as latest.
- Independent unauthenticated verification: 2.0.426 draft=false, all three assets HTTP 200; all three 2.0.427 assets HTTP 200; latest release remains v2.0.427. No app code or installer changed; no new version built. Earlier Codex review limitations remain unchanged.

## 2026-10-29 - 2.0.428 Nexcode
- Installed PATH npm CLI: 0.164.0; current stable npm: 0.165.0. Global upgrade outside writable workspace deferred. Installer does not update CLI.
- Fresh official CLI and configuration reference opened, redirects followed: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog fetch blocked by 4194305+ content limit; full review remains incomplete.
- Inspected main.js exec JSON, sandbox, reasoning/service_tier and app-server initialization; preload IPC and renderer integration. Rename changes only client identity. No Codex settings changed.
- Preserved legacy userData directory and localStorage keys, appId and GitHub feed to retain settings and updates. Node syntax checks passed for main, renderer and preferences.
- Release verification: Windows installer built; publisher SHA512 validation passed. v2.0.428 published; all three public release asset URLs checked with HTTP HEAD. No visual Electron check performed.

## 2026-10-29 - 2.0.429 editor card
- Installed PATH npm CLI: 0.164.0; latest stable npm dist-tag: 0.165.0. Installation: AppData/Roaming/npm/codex.cmd. Global upgrade outside writable workspace deferred; installer does not update CLI.
- Official CLI and configuration reference freshly opened with redirects followed: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog blocked by 4194305+ fetch limit; alternate https://learn.chatgpt.com/docs/codex/changelog.md returned 404. Full release review remains incomplete.
- Inspected main.js exec JSON, sandbox, reasoning and service_tier flags; preload Codex IPC and renderer event integration. No integration changes for this CSS change; broader compatibility review deferred due to changelog fetch failure.
- Editor inherits sidebar gray locally, including gutter, empty state and tab header; transparent minimap preserves uniform card color. Rounded corners preserved for sidebar visibility states.
- Fresh bounded Electron computed-style diagnostic check-editor-card-429.cjs attempted with ELECTRON_RUN_AS_NODE removed; Electron exited 1 before script output, without stderr. Visual/runtime verification unavailable. Static CSS checks passed.
- Release verification: publisher completed build and SHA512 validation; v2.0.429 published. All three public release assets returned HTTP 200 on HEAD.

## 2026-10-29 - 2.0.430 manual update search
- GitHub custom provider extends the installed GitHubProvider; each metadata request gets a unique query and no-cache headers. Installer URLs and download verification remain handled by electron-updater. Custom HTTPS feeds retain the existing generic provider.
- Manual IPC queues a fresh check after an in-flight background request and coalesces repeated clicks. Opening update search also checks while checking/ready. Active downloads remain protected.
- Verification: Node syntax main/preferences-main/renderer passed. check-manual-updates.cjs passed against the real provider factory with a mocked executor: unique metadata paths, preserved accept/cache headers, background/manual sequencing and repeated clicks. No live installed-app end-to-end update test performed.
- Fresh installed PATH CLI: 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd (global npm); npm dist-tags latest stable 0.165.0. Global upgrade outside writable workspace deferred; installer does not update CLI.
- Fresh official sources: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference opened with redirects followed. https://developers.openai.com/codex/changelog blocked by 4194305+ content limit; complete changelog review remains incomplete.
- Inspected main.js exec JSON/sandbox/reasoning/service_tier and app-server integration, preload bridge and renderer integration. Installed exec/app-server help passed. No compatible migration established for this updater fix; user Codex configuration preserved.
- Release verification: publisher build and SHA512 verification passed; v2.0.430 published. Independent public GitHub API confirmed draft=false and three assets; installer, latest.yml and blockmap HEAD requests returned HTTP 200.

## 2026-10-29 - 2.0.431 sidebar hover and bottom frame
- Tree uses external 10px horizontal gutters instead of scrollable padding; sidebar columns and tree have min-width:0. Bottom frame increased 10 to 16px; horizontal tree/search scrollbar increased 8 to 12px.
- Fresh installed global npm PATH CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd; npm latest stable 0.165.0. Global installation outside writable workspace not upgraded; installer does not update CLI.
- Official sources freshly opened: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference, redirects followed. https://developers.openai.com/codex/changelog failed with 4194305+ content-size limit; complete freshness review blocked.
- Inspected main.js exec JSON/sandbox/reasoning/service_tier and app-server integration, preload Codex IPC and renderer event integration. Installed exec/app-server help and Node syntax checks passed. No integration settings changed; broader migration review deferred due to unavailable changelog.
- CSS verified by source inspection. Interactive Electron visual verification not performed.
- Release verification: publisher build and SHA512 validation passed; v2.0.431 public with draft=false and three assets. All public download HEAD requests returned HTTP 200. CSS and release notes encoding assertions passed.

## 2026-10-29 / 2.0.432
- Installiert: codex-cli 0.164.0 (npm-Installation unter AppData/Roaming/npm); npm dist-tags latest: 0.165.0.
- Offizielle CLI-Dokumentation und Konfigurationsreferenz via developers.openai.com nach learn.chatgpt.com gelesen. Changelog-Abruf gescheitert: Web-Tool meldet Content length is too large (4194305+), Markdown-Fallback HTTP 404. Vollstaendige Freshness-Pruefung daher offen.
- main.js exec --json / Sandbox / Reasoning, preload.js IPC und renderer.js gesichtet; keine Codex-Integration fuer diese Editor-CSS-Aenderung angepasst. Installierte exec-Hilfe erfolgreich abgerufen.
- Globales CLI-Upgrade nicht ausgefuehrt: npm-Installationspfad liegt ausserhalb des beschreibbaren Workspace; keine Aenderung der globalen Konfiguration.
- renderer.js Syntax erfolgreich. Cursorzeilen-Verhalten per Node VM geprueft: Zeilenwechsel, rueckwaertige Auswahl und Neuaufbau der Zeilennummern erfolgreich. Visuelle Electron-Pruefung nicht ausgefuehrt.
- Publish-Update.ps1 erfolgreich, inklusive SHA512-Abgleich. Oeffentliche GitHub-API bestaetigt draft=false und Installer/latest.yml/blockmap fuer v2.0.432.

## 2026-10-29 / 2.0.433
- Scroll path: cache newline index until text changes; share geometry and line height; update cursor once; coalesce native scroll events with requestAnimationFrame. ResizeObserver wrapper preserves default metrics arguments.
- Verification: node --check renderer.js and check-editor-scroll-433.cjs passed using actual package-lock.json, cached index identity, edit invalidation, cursor/geometry counts and event coalescing. Interactive smoothness has not been measured.
- Fresh installed PATH CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd (npm global); npm dist-tags latest 0.165.0. Upgrade outside writable workspace deferred; installer does not update CLI.
- Fresh official CLI and configuration reference opened with redirects followed: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog https://developers.openai.com/codex/changelog failed: content length exceeds 4194305. Full freshness review remains blocked.
- Inspected main.js exec JSON/sandbox/reasoning/service_tier and app-server, preload Codex IPC and renderer integration. Installed exec/app-server help passed. No integration settings changed for this scroll fix; broader review deferred due to changelog failure.
- Release verification: publisher build and SHA512 validation passed; public API draft=false and all three public assets HTTP HEAD 200.

## 2026-10-29 / 2.0.434
- Removed custom blocking wheel listener and spring animation; native scrolling now synchronizes overlay layers in the same scroll event rather than a second animation frame. Horizontal caret animation remains independent.
- Node syntax and check-editor-scroll-434.cjs passed: native wheel path, absence of competing spring, synchronous overlay updates, actual lockfile index cache and cursor/geometry checks. Interactive smoothness unverified.
- Fresh installed CLI: 0.164.0, global npm at C:/Users/julia/AppData/Roaming/npm/codex.cmd; fresh npm dist-tags stable: 0.165.0. Global upgrade outside writable workspace deferred; installer does not update CLI.
- Fresh official sources opened: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference (redirects followed). https://developers.openai.com/codex/changelog failed with content length exceeds 4194305; complete freshness review remains blocked.
- Inspected main.js exec JSON/sandbox/reasoning/service_tier/app-server integration, preload bridge and renderer. Installed exec and app-server help passed. No Codex settings changed for this scroll correction; broader review deferred due to unavailable changelog.
- Release verification: publisher build and SHA512 validation passed; public GitHub API draft=false with three assets; installer, latest.yml and blockmap HEAD HTTP 200.

## 2026-10-29 / 2.0.435
- Tree gets 6px external top margin, preserved when scrolling; horizontal gutters and row sizing unchanged. CSS source verified; interactive visual check not performed.
- Fresh CLI 0.164.0 at AppData/Roaming/npm/codex.cmd (global npm); npm stable 0.165.0. Global upgrade outside writable workspace deferred; installer does not update CLI.
- OpenAI Docs: freshly opened https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference with official redirects. https://developers.openai.com/codex/changelog failed with content length exceeds 4194305. Full freshness review remains incomplete.
- Inspected main.js exec JSON/sandbox/reasoning/service_tier/app-server, preload IPC and renderer. Installed exec/app-server help passed. No integration changes identified for this CSS change; broader review deferred due to blocked changelog.

- Release verification: publisher build and SHA512 validation passed; public GitHub API draft=false and three assets. All public asset HEAD requests returned HTTP 200. CSS and UTF-8 release notes checks passed.

## 2026-10-29 / 2.0.436
- News dialog renders one keyword row per release; hides repeated headings, introductions and paragraphs. Full release notes remain linked. Older releases retain their title as fallback; recent scroll/hover releases have explicit keywords.
- node --check whats-new.js passed. Source review: safe textContent rendering, release ordering and acknowledgement unchanged; dialog description points to visible keywords. Interactive visual verification not performed.
- Fresh CLI 0.164.0 at AppData/Roaming/npm/codex.cmd (global npm); npm stable 0.165.0. Global upgrade outside writable workspace deferred; installer does not update CLI.
- Opened official https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference with redirects followed. https://developers.openai.com/codex/changelog failed: content length exceeds 4194305. Complete freshness review remains incomplete.
- Inspected main.js exec JSON/sandbox/reasoning/service_tier/app-server, preload IPC and renderer integration; installed exec/app-server help returned. No Codex integration changes for news display; broader review deferred due to unavailable changelog.
- Release verification: publisher build and SHA512 validation passed; public GitHub release draft=false with three assets; all download HEAD requests HTTP 200.

## 2026-10-29 / 2.0.437
- Left activity rail indicator removed with display:none; button selection and keyboard focus preserved. Source checked; interactive visual check not performed.
- Fresh CLI 0.164.0, global npm at AppData/Roaming/npm/codex.cmd; npm latest 0.165.0. Global upgrade outside writable workspace deferred.
- Official CLI and config reference opened with redirects: https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. https://developers.openai.com/codex/changelog failed: content length exceeds 4194305. Complete review remains incomplete.
- main.js exec JSON/sandbox/reasoning/service_tier/app-server, preload IPC and renderer inspected. Installed exec/app-server help and Node syntax checks passed. No integration changes for CSS fix; broader review deferred.
- Release verification: publisher build and SHA512 passed; public release draft=false with three assets, all public download HEAD requests HTTP 200.

## 2026-10-29 / 2.0.438
- Native scroll events reuse the cursor row and line index: no textarea value reads, word highlight scans or line-number queries. Wrapped DOM selection/click/key events to prevent Event objects corrupting minimap geometry. Removed full-code transparency mask; isolated paint surfaces and promoted moving layers.
- node --check renderer.js and check-editor-scroll-438.cjs passed: 300 events on real lockfile without text reads/word scans/gutter queries, edit invalidation and existing native-scroll checks.
- Isolated Electron layout test check-scroll-layout-438.cjs failed at startup: exit 1 without stdout/stderr (ELECTRON_RUN_AS_NODE removed, 25-second timeout). Interactive smoothness and visual layout remain unverified.
- Fresh installed CLI 0.164.0, global npm at C:/Users/julia/AppData/Roaming/npm/codex.cmd; npm dist-tags stable 0.166.0. Global upgrade deferred: install path outside writable roots. Installer does not update CLI.
- Fresh official sources: https://developers.openai.com/codex/changelog (redirect https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Changelog now accessible: 0.166.0 adds transcript navigation, Terra catalogs, queue resume and diagnostics; fixes permission preservation and app-server lifecycle. CLI-managed improvements; no required new flags/event schema changes identified for this scroll fix. Configuration still documents sandbox_mode, model_reasoning_effort and service_tier fast. Custom models and preferences preserved.
- Inspected main.js exec JSON/sandbox/reasoning/model/fast and app-server bridge, preload.js Codex IPC and renderer integration. Installed exec help passed. No live Codex request sent or integration settings changed.
- Release verification: publisher succeeded with SHA512 validation. Public GitHub release draft=false, three assets; installer/latest.yml/blockmap all HEAD HTTP 200.

## 2026-10-29 / 2.0.439
- Redesigned all update states with borderless card, status icon, version badge, shorter German copy and larger buttons. Syntax, all nine renderer states, pending prompt protection and UTF-8 checks passed (check-update-439.cjs). Interactive visual verification not performed.
- Fresh installed global npm CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd; fresh npm stable 0.166.0. Upgrade deferred because global installation is outside writable roots; installer does not update CLI.
- Official sources freshly searched and opened: https://developers.openai.com/codex/changelog (redirect https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli and https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 transcript navigation, Terra catalogs, queue resume, diagnostics, permission preservation and app-server lifecycle fixes. These are CLI-managed changes; no required integration changes identified for this UI release. Config still documents sandbox_mode, model_reasoning_effort and service_tier.
- Inspected main.js exec JSON/sandbox/model/reasoning/fast and app-server, preload IPC and renderer integration. Installed exec/app-server help passed. Custom models and user configuration preserved. No live Codex request sent.
- Release verification: publisher build and SHA512 validation passed; public GitHub release draft=false with three assets; all three download HEAD requests returned HTTP 200.

## 2026-10-29 / 2.0.440
- Added short frame-time-based easing for discrete vertical wheel ticks, immediate reversal, bounded targets and cancellation on typing, pointer input, blur, native navigation and reduced motion. Precision wheel deltas stay native. Fixed undefined minimap wheel handler. Scroll frames retain cached line/cursor state.
- node --check renderer.js and check-editor-scroll-440.cjs passed: easing, accumulation, reversal, cancellation, trackpad, zoom, reduced motion, boundaries, external navigation; 300 real lockfile scroll events without full-text reads, word scans or gutter queries.
- Isolated Electron layout check passed: 120 real lockfile scroll positions in 57 ms, gutter alignment and hidden-minimap layouts passed. ELECTRON_RUN_AS_NODE removed, bounded timeout, clean exit. Interactive perceived smoothness remains unverified.
- Fresh installed CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd (global npm); npm stable 0.166.0. Global update deferred because installation is outside writable roots. Installer does not update CLI.
- Official OpenAI sources freshly opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 transcript selection, Terra catalogs, queue resume, diagnostics, permission preservation and app-server lifecycle fixes. CLI-managed improvements; no required integration changes for editor scrolling. Configuration still supports sandbox_mode, model_reasoning_effort and service_tier fast. New shell_environment_policy.filters has no corresponding app-managed configuration to migrate.
- Inspected main.js exec JSON, sandbox, model, reasoning, fast and app-server paths, preload Codex bridge and renderer settings. Installed exec/app-server help passed. User configuration and custom models preserved; no live Codex request sent.
- Release verification: publisher build and SHA512 validation passed; public GitHub release draft=false with three assets; installer, latest.yml and blockmap HEAD requests HTTP 200. A repeated Electron diagnostic exited without output; interactive smoothness remains unverified.

## 2026-10-29 / 2.0.441
- Reduced discrete wheel distance by 45 percent (0.55 gain) and increased exponential easing time constant from 42 to 85 ms. Immediate reversal and cancellation retained; precision trackpads remain native.
- node --check renderer.js and check-editor-scroll-441.cjs passed: gentle initial movement below 15px, reduced accumulated distance, reversal, cancellation, native input, bounds and 300 lockfile events without full-text reads. Fresh bounded Electron layout diagnostic produced no output; visual layout and perceived smoothness remain unverified.
- Fresh installed CLI 0.164.0, global npm at C:/Users/julia/AppData/Roaming/npm/codex.cmd; npm dist-tags latest 0.166.0. Global upgrade deferred because installation is outside writable roots. Installer does not update CLI.
- Fresh official OpenAI sources opened: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (official redirects followed). Reviewed 0.166.0 transcript navigation, Terra catalogs, queue resume, diagnostics, permission preservation and app-server lifecycle fixes. Config retains sandbox_mode, model_reasoning_effort and service_tier fast; environment filters migration does not affect app-managed settings.
- Inspected main.js exec JSON/sandbox/reasoning/service tier/app-server, preload IPC and renderer integration. Installed exec and app-server help passed. No required integration changes identified for this scrolling adjustment. Custom models and user preferences preserved; no live Codex request sent.
- Release verification: publisher build and SHA512 validation passed; public GitHub release draft=false with three assets, all download HEAD requests HTTP 200.

## 2026-10-29 / 2.0.442
- Compact borderless update dialog: 14px radius, small inline status icon, quiet version text, grouped actions with inherited UI font, fine progress track and shorter German copy. All update states and pending-prompt protection passed check-update-439.cjs; renderer syntax and UTF-8 passed.
- Bounded isolated Electron diagnostic exited 0 but captured only the underlying app; visual dialog verification remains inconclusive. No diagnostic window left open.
- Fresh CLI 0.164.0, global npm at C:/Users/julia/AppData/Roaming/npm/codex.cmd; fresh npm dist-tags stable 0.166.0. Global upgrade deferred because installation is outside writable roots; installer does not update CLI.
- Official sources freshly opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 transcript navigation, Terra catalogs, queue resume, diagnostics, permission preservation and app-server lifecycle fixes. CLI-managed improvements do not require integration changes for this dialog redesign.
- Inspected main.js exec JSON/sandbox/reasoning/service tier/app-server, preload bridge and renderer settings. Installed exec/app-server help passed. Custom models and user preferences preserved; no live Codex request sent.
- Release verification: publisher succeeded with SHA512 validation; public release draft=false with three assets, all three public download HEAD requests returned HTTP 200.

## 2026-10-29 / 2.0.443
- Active line highlight now eases between cursor rows over 150 ms using an independent translate animation. Reversals retain the current animated offset; viewport scrolling remains aligned. File switches and reduced motion snap immediately.
- node --check renderer.js, check-line-motion-443.cjs and check-editor-scroll-441.cjs passed, including reversal continuity, file switching, reduced motion and 300 lockfile scroll events without full-text reads. Interactive visual smoothness remains unverified.
- Fresh installed CLI 0.164.0 at C:/Users/julia/AppData/Roaming/npm/codex.cmd (global npm); npm latest stable 0.166.0. Global update deferred because installation is outside writable roots. Installer does not update CLI.
- Official sources freshly opened, redirects followed: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 transcript navigation, Terra catalogs, queue resume, diagnostics, permission preservation and app-server lifecycle fixes. No required integration changes for this line-highlight adjustment.
- Inspected main.js exec JSON, sandbox, reasoning, model, fast tier and app-server paths; preload bridge and renderer integration. Installed exec/app-server help passed. User settings and custom models preserved; no live request sent.
- Release verification: publisher build and SHA512 validation passed; public release draft=false with all three assets, all download HEAD requests HTTP 200.

## 2026-10-29 / 2.0.444
- Large documents (100000 characters or over 5000 lines) use native textarea text and viewport-only gutter rows. Full syntax DOM, diagnostics, minimap text and document-wide suggestion scans bypassed. Active line navigation retained. Small-file pipeline retained.
- Fresh node syntax check and check-large-editor-444.cjs passed: 100 edits on 100000 lines in 190ms total in isolated VM, at most 42 gutter nodes, deep viewport movement and trailing newline verified. This measures application logic, not native input latency or interactive smoothness.
- Official documentation freshly opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Existing CLI integration uses exec --json, sandbox, reasoning and optional fast service tier; app-server bridge retained. No integration change required for editor performance.
- Fresh installed global npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0. npm dist-tags latest stable: 0.166.0. Upgrade deferred because global installation is outside writable roots; installer does not update CLI. Installed exec and app-server help passed. Main/preload/renderer integration inspected; user preferences retained.
- Existing line-motion and wheel regression tests passed after adapting their mocks for the viewport offset and large-file class. Includes 300 small-file scroll events without full-text reads. Fresh bounded hidden Electron layout diagnostic exited without captured results; real-browser layout and native typing latency remain unverified.
- Release verification: publisher succeeded, installer SHA512 validated, public draft=false with three assets; cache-busted public HEAD requests returned HTTP 200 for installer, latest.yml and blockmap.

## 2026-10-29 / 2.0.445
- Rebuilt update and release-note surfaces with shared borderless 520px layout, consistent typography, anchored actions, blue primary buttons, responsive spacing and reduced-motion dismissal. Current release descriptions now visible.
- Node syntax checks and check-update-439.cjs passed. Fresh bounded isolated Electron check-update-layout-445.cjs passed for both cards; screenshots inspected and primary-button contrast corrected. No diagnostic windows remain.
- Fresh official sources opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 transcript navigation, Terra catalogs, queue resume, diagnostics, permission preservation and app-server lifecycle fixes. Environment filters do not affect app-managed configuration; no integration migration required for this UI change.
- Installed global npm CLI at C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm dist-tags latest stable: 0.166.0. Global upgrade blocked by writable-root restriction. Installer does not update CLI. Inspected main/preload/renderer exec JSON, reasoning, service tier and app-server integration. Installed exec/app-server help passed; custom models and user settings preserved.
- Release verification: publisher build and SHA512 passed; public draft=false with three assets; all three cache-busted public download HEAD requests HTTP 200.

## 2026-10-29 / 2.0.446
- Removed the 2.0.445 shared update-surface overrides, restoring the previous compact 400px update dialog and 480px release-note card with their former spacing, colors and buttons. Release-note content and accessibility behavior retained.
- Node syntax checks and check-update-439.cjs passed. Fresh bounded hidden Electron check-update-layout-446.cjs passed: update 400x232px, news 480x488px, no outer border or horizontal overflow. Both screenshots visually inspected.
- Fresh official OpenAI documentation opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.166.0 transcript selection, Terra catalogs, queue resume, diagnostics, permission preservation and app-server lifecycle fixes; no integration migration required for this UI restoration. Environment filters do not affect app-managed settings.
- Installed global npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0. Fresh npm dist-tags latest stable 0.166.0. Global upgrade deferred because installation is outside writable roots; app installer does not update CLI. Inspected main/preload/renderer exec JSON, sandbox, reasoning, fast service tier and app-server integration. Installed exec/app-server help passed. User-selected settings and custom models preserved; no live request sent.
- Release verification: publisher build and SHA512 passed; public draft=false with three assets, all three cache-busted public download HEAD requests returned HTTP 200.

## 2026-10-29 / 2.0.447
- Fresh official changelog, CLI and configuration reference opened (developers.openai.com redirects to learn.chatgpt.com). Stable 0.166.0 adds transcript navigation, Terra catalogs, queue resume and app-server lifecycle fixes. No integration migration required for this dialog change.
- Installed npm CLI: 0.164.0; npm latest stable: 0.166.0. Global npm installation outside writable roots, upgrade deferred. Installer does not update CLI.
- Inspected main.js exec flags and app-server bridge, preload.js IPC and renderer.js settings. Existing model selections preserved; installed exec --help confirms JSON, sandbox, ephemeral, model and config flags. No live model request.
- Verification: renderer syntax and update state/UTF-8 checks passed. Fresh bounded hidden Electron layout checks passed for checking/current at 900px and 360px; screenshots visually inspected. Diagnostic cache access warnings only; process exited.
- Publication blocked: Publish-Update.ps1 built dist/Nexcode-Setup-2.0.447.exe but found no GitHub authentication (GitHub Desktop credential / GH_TOKEN). No public download verified; release not published.

- Publication retry 2026-10-29 succeeded using the existing 2.0.447 build. Publisher SHA512 validation passed; public release draft=false with all three assets. Cache-busted public installer, latest.yml and blockmap HEAD requests returned HTTP 200.

## 2026-10-30 / 2.0.448
- Redesigned update dialog with centered status medallion, larger typography, separate version row, full-width actions and responsive mobile stacking. Borderless surface, theme variables and reduced-motion support retained.
- Fresh hidden bounded Electron diagnostic checked checking/current/downloading/ready/error at 900 and 360px: no overflow or outer border. Screenshot visually inspected. Update state and UTF-8 regression checks passed.
- Fresh official sources opened and redirects followed: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.166.0 transcript navigation, Terra catalogs, queue resume, permission preservation and app-server fixes. No required integration migration for this UI change.
- Installed global npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm stable: 0.166.0. Global upgrade deferred because installation is outside writable roots; application installer does not update CLI. Main exec JSON/sandbox/reasoning/service-tier and app-server bridge, preload and renderer inspected; installed exec/app-server help available. User settings preserved.
- Release verification: publisher completed build and SHA512 validation; public draft=false with three assets; all three cache-busted public download HEAD requests returned HTTP 200.

## 2026-10-30 / 2.0.449
- Fixed blank large-file minimap using bounded visible miniature rows (120 columns per row). Normal highlighting retained for small files.
- Node syntax and fresh minimap regression passed: actual release-history.json, 100000 rows, long single line, top/bottom and small-file transition.
- Fresh official sources opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Stable 0.166.0: transcript navigation, Terra catalog, queue resume, permission preservation and app-server lifecycle fixes; no required integration migration for minimap. Legacy environment filters not used by app.
- Installed global npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; npm latest stable 0.166.0. Global upgrade outside writable roots deferred; app installer does not update CLI. Main exec JSON/sandbox/reasoning/service tier and app-server integration, preload bridge and renderer inspected. Installed exec/app-server help passed. User settings retained; no live model request.
- Release verification: publisher build and SHA512 passed; public draft=false with three assets; public cache-busted HEAD requests returned HTTP 200 for installer, manifest and blockmap.

## 2026-10-30 / 2.0.450
- Redesigned titlebar update button: visible download icon, 112x28 fixed layout, theme-aware background, blue available/ready states, percentage and bounded progress line, descriptive accessible label.
- Node syntax and fresh isolated VM verification passed for nine states, invalid/out-of-range percentages and UTF-8. Fresh hidden bounded Electron diagnostic attempted with isolated user data; Electron exited 1 without diagnostics before app readiness. Native visual layout remains unverified.
- Fresh official sources opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.166.0 transcript navigation, Terra catalog, queue resume, permission preservation and app-server lifecycle fixes. No required integration change for this button; legacy environment filters not used by app.
- Installed npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm dist-tags latest stable 0.166.0. Global installation outside writable roots, upgrade deferred. App installer does not update CLI. Inspected main exec JSON/sandbox/reasoning/service tier and app-server bridge, preload IPC and renderer settings. Installed exec/app-server help passed; user settings preserved. No live model request.
- Release verification: publisher build and SHA512 passed; public draft=false with three assets; cache-busted public HEAD requests returned HTTP 200 for installer, manifest and blockmap.

## 2026-10-30 / 2.0.451
- Redesigned update card: compact left-aligned layout, status tile, blue action and accessible close button. Backdrop and Escape dismiss through existing animation; update jobs continue.
- Renderer syntax, fresh check-update-card-451.cjs (inside/outside clicks, Escape, button, animation) and nine-state/progress/UTF-8 checks passed. Legacy check-update-439.cjs mock lacks style.setProperty from 2.0.450; newer nine-state check passes. Hidden Electron launch produced no usable diagnostics; native visual verification unavailable.
- Fresh official sources opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Stable 0.166.0 transcript selection, Terra catalogs, queue resume, permission preservation and app-server lifecycle fixes reviewed; no integration migration required.
- Installed global npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd 0.164.0; fresh npm stable 0.166.0. Global upgrade outside writable roots deferred; installer does not update CLI. Main exec JSON/sandbox/reasoning/service-tier and app-server bridge, preload and renderer inspected; exec/app-server help passed. User settings preserved; no live model request.
- Publication: publisher build and SHA512 passed; public draft=false with three assets; public HEAD checks returned HTTP 200 for installer, manifest and blockmap.

## 2026-10-30 / 2.0.452
- Both update-card actions now brighten on hover with 220ms background-color easing in both directions. Removed primary opacity dimming; disabled actions excluded, reduced-motion global override retained.
- Verification: renderer Node syntax and nine-state/progress/UTF-8 check passed. CSS cascade inspected: explicit enabled hover colors, opacity/filter reset, existing reduced-motion !important rule. Native visual animation not verified.
- Fresh official changelog, CLI and configuration reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.166.0 transcript selection, Terra catalogs, queue resume, permission preservation and app-server lifecycle fixes. No integration migration required for this CSS change; legacy environment filters not used.
- Installed global npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm latest stable: 0.166.0. Upgrade deferred because global installation is outside writable roots; installer does not update CLI. Inspected main exec JSON/sandbox/reasoning/service tier and app-server integration, preload and renderer. Installed exec/app-server help passed; user settings preserved, no live model request.
- Publication: publisher build and SHA512 passed; public draft=false and all three assets verified by HTTP 200 HEAD requests.

## 2026-10-30 / 2.0.453
- Dark update card with warm/cool lighting, dot texture and no outer border. Dark buttons with masked gradient contours and 280ms hover transitions. Focus, reduced motion and dismissal preserved.
- Renderer syntax, nine update states/progress/UTF-8 and dismissal checks passed. Both hover selectors inspected. Native visual rendering not verified.
- Fresh official sources opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Stable 0.166.0 transcript selection, Terra catalog, queue resume, permission preservation and app-server lifecycle fixes reviewed. No integration migration required for CSS change.
- Installed global npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd 0.164.0; fresh npm dist-tags stable 0.166.0. Upgrade outside writable roots deferred; installer does not update CLI. Main exec JSON/sandbox/reasoning/service tier, app-server bridge, preload and renderer inspected. Installed exec/app-server help available. User settings preserved; no live model request.
- Publication: build and SHA512 passed; public draft=false and three assets verified by HTTP 200 HEAD requests.

## 2026-10-30 / 2.0.454
- Rebuilt update card as centered matte surface with circular status, compact version field and stacked actions. Removed dot texture and luminous contours. Both buttons brighten over 220ms; backdrop/Escape dismissal and reduced motion retained.
- Renderer syntax, dismissal and nine-state/progress/UTF-8 checks passed. Fresh bounded hidden Electron diagnostic exited 1 without diagnostic output; native visual verification unavailable.
- Fresh official changelog, CLI and configuration reference opened: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (official redirects followed). Stable 0.166.0 transcript selection, Terra catalog, queue resume and app-server lifecycle fixes reviewed. Configuration service_tier and sandbox remain compatible; no integration change required.
- Installed global npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm dist-tags latest: 0.166.0. Upgrade outside writable roots deferred; installer does not update CLI. Inspected main exec JSON/sandbox/reasoning/service tier and app-server integration, preload IPC and renderer. Installed exec/app-server help returned expected flags. User settings preserved; no live model request.
- Publication blocked: installer 2.0.454 built, publisher found no GitHub authentication (GitHub Desktop / GH_TOKEN). No public release or download verified.

- Publication retry 2026-10-30 succeeded with the existing 2.0.454 build. Publisher SHA512 validation passed; public draft=false with all three assets. Cache-busted public HEAD requests returned HTTP 200 for installer, latest.yml and blockmap.

## 2026-10-30 / 2.0.455
- Removed the checking card from manual checks and retry transitions. Status appears in the update button; duplicate checks are ignored while checking. Other update dialogs retained.
- Fresh official sources opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 transcript selection, Terra catalogs, queue resume, permission preservation, diagnostics and app-server lifecycle fixes. No required integration migration for this UI change.
- Installed npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd is 0.164.0; fresh npm dist-tags stable is 0.166.0. Global upgrade deferred: installation outside writable roots. Installer does not update CLI. Inspected main.js exec JSON/sandbox/reasoning/service-tier and app-server invocation, preload update IPC and renderer settings. Existing selections preserved. Installed exec/app-server help available; no live request sent.
- Verification: Node syntax and isolated update visibility/state transition checks passed, including duplicate clicks, completed checks, downloads, ready state and UTF-8. No new surface or layout introduced.
- Publication succeeded: public release draft=false with three assets; cache-busted public HEAD checks returned HTTP 200 for installer, latest.yml and blockmap. Publisher SHA512 verification passed.

## 2026-10-30 / 2.0.456
- Rebuilt update center: quiet fixed-width titlebar trigger, compact left-aligned borderless card, inline search/download, horizontal actions. Opening never starts another check; ready updates remain accessible. Checks survive dismissal without reopening the card. Rejected checks show an error and allow retry; duplicate checks guarded.
- Fresh official sources opened (redirects followed): https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.166.0 transcript selection, Terra catalogs, queue resume, permission and app-server lifecycle fixes. Existing exec JSON/sandbox/reasoning/service_tier and app-server integration in main.js, update IPC in preload.js and renderer settings inspected. No required migration for this UI change; user selections preserved.
- Installed global npm CLI 0.164.0 (Roaming/npm); fresh npm dist-tags stable 0.166.0. Global upgrade deferred because installation is outside writable roots. Installer does not update CLI. Installed exec/app-server help checked; no live model request.
- Verification: Node renderer syntax and fresh isolated state tests passed (open, explicit check, duplicate prevention, background completion, ready reopening, download progress). Fresh bounded hidden Electron diagnostic returned without output or screenshot; native visual verification unavailable. CSS includes narrow viewport layout and reduced motion support.
- Visual follow-up: fresh Electron diagnostic produced update-center-456.png with animations disabled for capture; compact desktop layout visually inspected. The status icon is populated by drawUpdate in the running app (static preview omits renderer).
- Publication succeeded: publisher SHA512 validation passed; public draft=false with all three assets, verified by fresh public HTTP HEAD requests.

## 2026-10-30 / 2.0.457
- Enter now explicitly reveals the final caret vertically, including paired delimiters and automatic indentation. Visible lines retain their position; horizontal easing retained.
- Verification: Node syntax, fresh isolated caret tests (consecutive bottom newlines, upward reveal, visible position, final paired caret) and existing wheel/large-file scroll regression checks passed. Native GUI not verified.
- Fresh official sources opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.166.0 Terra catalog, transcript selection, queue resume, permission preservation and app-server lifecycle fixes. No required integration change for editor scrolling.
- Installed global npm CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.164.0; fresh npm dist-tags latest stable: 0.166.0. Global update deferred because installation is outside writable roots. Installer does not update CLI. Inspected main exec JSON/sandbox/reasoning/service_tier, app-server invocation, preload and renderer. Installed exec/app-server help returned expected usage. User settings preserved; no live model request.
- Publication succeeded: publisher SHA512 validation passed; public draft=false and all three assets verified by fresh HTTP 200 HEAD requests.

## 2026-10-30 - App-Version 2.0.458
- OpenAI Docs skill used. Fresh official sources read with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 transcript selection, Terra catalogs, queue resume, network doctor, permission preservation and app-server lifecycle fixes. No required compatible integration change for this CSS fix; new TUI/experimental features deferred and user configuration preserved.
- Installed PATH CLI: 0.164.0 (global npm at C:/Users/julia/AppData/Roaming/npm/codex.cmd). Fresh npm dist-tags latest: 0.166.0. Upgrade deferred because global installation is outside writable workspace. App installer does not upgrade CLI.
- Inspected main.js exec --json, sandbox/reasoning and app-server integration, preload.js bridge and renderer.js update states. Installed exec and app-server help available. No live account/model request performed.
- UI: dark ready-update button with green status dot, intrinsic width and 12px horizontal padding. Existing dialog and update actions retained.
- Verification: Node syntax checks main.js, renderer.js, preload.js passed. Bounded hidden Electron diagnostic attempted but executable exited before script startup without output; no visual verification claimed. Source selectors and UTF-8 release notes checked.
- Publish-Update.ps1 completed: installer, SHA-512 manifest verification and all three uploads succeeded. Public unauthenticated GitHub API confirms draft=false and three release assets.


## 2026-10-31 / 2.0.459
- Renamed app branding, package, Windows installer and shortcuts to Replace Studio. Preserved appId de.yekeez.app and Programmer userData path so existing profiles remain available. Renamed GitHub repository through authenticated API to strazedevsCrew/Replace-Studio; updated build/runtime feeds, release links and publisher. Historical notes retained.
- OpenAI Docs skill used. Fresh official sources read with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.166.0 transcript selection, Terra catalogs, queue resume, permission preservation and app-server lifecycle fixes. Inspected main exec JSON/sandbox/reasoning/service_tier and app-server, preload bridge and renderer. No integration migration required for branding; user selections preserved.
- Installed global npm CLI 0.164.0 at Roaming/npm; fresh npm dist-tags stable 0.166.0. Global upgrade deferred because outside writable roots; installer does not update CLI. Installed exec help verified; no live model request.
- Verification: Node syntax main/renderer/preferences-main/whats-new passed; package/product/installer identity, stable appId/profile path, build feed and active branding assertions passed. Native GUI not visually verified.
- Publication succeeded: publisher SHA512 validation passed; public API confirms draft=false and three assets. Fresh public HEAD requests returned HTTP 200 for installer, latest.yml and blockmap. Bundled app-update.yml verified with Replace-Studio feed. Local AppData hint intentionally skipped because outside writable roots.

## 2.0.460 - 2026-10-31
- Official sources reviewed: https://developers.openai.com/codex/changelog (redirects to https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Latest stable npm dist-tag: 0.166.0; installed npm-global CLI: 0.164.0.
- 0.166.0 includes transcript controls, model catalog and app-server lifecycle fixes; no mandatory integration rename identified. Inspected main.js exec JSON events/app-server integration, preload.js IPC, renderer.js settings. Existing model selection and global configuration preserved. Installed exec --help confirms sandbox and config flags.
- CLI upgrade deferred: npm-global installation is outside writable Downloads workspace; this release does not update Codex.
- Renamed outer project directory to Replace Studio, inner directory to replace-studio, nested repository directory to Replace Studio; updated IDE paths and local origin URL. App ID de.replacestudio.app, explicit existing NSIS GUID preserves installer identity.
- New Replace Studio profile copies existing profile once; localStorage migration preserves current values and does not resurrect cleared terminal history. Legacy identifiers remain only as compatibility inputs and historical records.
- Verification: all root JS/CJS syntax checks passed; tests/rename-migration.cjs passed profile copy, existing-value preservation, repeated startup, terminal-history clearing and NSIS identity. Isolated bounded Electron startup passed (Replace Studio title, preferences loaded).
- Existing test limitations: image-arguments lacks proc stub; minimap tests lack editorLineStarts stub; prompt-regression expected 29 vs 0; sketch-controls requires Electron rather than Node; check-preferences.cjs UI selector returns null. These older harness failures do not exercise renamed behavior; no all-tests-pass claim. Editor suggestions, global chat history, HTML attribute fixes and template storage passed.
- Release 2.0.460 built and published successfully; SHA512 matches latest.yml; public unauthenticated GitHub API confirms published release and all three nonempty assets.

## 2026-10-31 / 2.0.461
- OpenAI Docs skill used. Fresh official changelog, CLI and config-reference opened with official redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 Terra catalogs, transcript selection, queue resume, permission preservation and app-server lifecycle fixes. No mandatory integration change for this project-button update.
- Installed PATH npm-global CLI 0.164.0; fresh npm dist-tags latest stable 0.166.0. Global upgrade deferred because installation is outside writable roots; installer does not update CLI. Inspected main.js exec JSON/sandbox/reasoning/service_tier and app-server invocation, preload IPC and renderer settings. Installed exec help checked. User settings preserved; no live model request.
- Compact folder button beside logo, folder and switch icons, subtle background, ellipsis and full-path tooltip. Direct native folder selection retained; empty state says Ordner oeffnen.
- Verification: renderer Node syntax passed. Fresh bounded isolated Electron layout check passed at 1100 and 760px for normal, long and empty-state labels; button containment, ellipsis and no-drag checked. Captured folder-switch-461.png for visual inspection. Static preview omits app logo and renderer; real folder dialog not invoked.
- Publication succeeded: publisher SHA512 validation passed; fresh unauthenticated GitHub API confirms draft=false and all three nonempty release assets.

## 2026-10-31 / 2.0.462
- OpenAI Docs skill used. Fresh official changelog, CLI and configuration reference read with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 Terra catalogs, transcript selection, queue resume, permissions and app-server lifecycle fixes. No mandatory compatible integration change for update-service rebuild. Inspected main.js exec JSON/sandbox/reasoning/service_tier and app-server invocation, preload.js bridge and renderer.js. User settings preserved.
- Installed PATH npm-global CLI: 0.164.0; fresh npm stable: 0.166.0. Installed exec help verified. Global upgrade deferred because AppData/Roaming/npm is outside writable roots; app installer does not update CLI.
- Rebuilt updater as update-service.js: serialized check/download operations, explicit download, semantic version comparison, monotonic renderer snapshots, offline retention of verified installer, install guard, hourly automatic checks. Existing embedded feed, HTTPS custom URL and channel preferences retained; electron-updater handles integrity and native installer.
- Rebuilt borderless update center, installed/latest versions, last successful check, transfer statistics, retry actions, focus trap and reduced motion support.
- Verification: tests/update-service.cjs passed concurrency, explicit download, failed-download retry, offline-ready retention, revision order, semantic versions, newer-release invalidation and install guards. Real drawUpdate tested in bounded isolated Electron across nine states at 900/360px; no overflow/border; installed version and download action asserted. update-center-462.png visually inspected. Native installer handoff is not executed during testing.
- Release result: 2.0.462 Windows installer and blockmap built. Publisher SHA512/manifest validation passed before credential lookup. Publication blocked: CredReadW cannot retrieve GitHub credential in this session although cmdkey lists its target. No GH_TOKEN available. No public release/download claimed. Archive service/CSS and explicit semver dependency verified using native Windows archive paths; initial forward-slash nested lookup was corrected. Local installer: dist/Replace-Studio-Setup-2.0.462.exe.

## 2026-10-31 / 2.0.463
- OpenAI Docs skill used. Fresh official changelog, CLI and config reference opened: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (official redirects followed). Reviewed stable 0.166.0 transcript controls, Terra catalog, queue resume, permission preservation and app-server lifecycle fixes; no required integration migration for this UI change. Inspected main.js exec sandbox/JSON/reasoning/service_tier and app-server, preload bridge and renderer preferences. User settings preserved.
- Installed PATH npm-global CLI 0.164.0 at AppData/Roaming/npm; fresh npm stable 0.166.0. exec help verified. Global upgrade deferred because installation is outside writable roots. Installer does not update CLI.
- Simple black update view with current software version, persistent blue search/checking button and persisted automatic-check switch. Download, retry, progress and guarded installation retained.
- Verification: renderer syntax and update-service tests passed. Fresh bounded isolated Electron diagnostic produced a screenshot with real drawUpdate; visually inspected and corrected an inherited close-button style. Repeat diagnostic exited before output, so full nine-state completion is not claimed.
- Final verification: fresh bounded hidden Electron run passed real drawUpdate in all nine states at 900/360px, switch visibility, checking button text/disabled state, installed version, no horizontal overflow and borderless card. Final screenshot update-simple-463.png visually verified after close-button correction.
- Publication succeeded: publisher SHA512 validation passed and installer, manifest and blockmap uploaded; release published as v2.0.463.

## 2026-10-31 / 2.0.464
- OpenAI Docs skill used. Fresh official changelog, CLI, configuration reference and app-server documentation opened with official redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference, https://developers.openai.com/codex/app-server. Reviewed 0.166.0 transcript controls, Terra catalogs, queue resume, image restoration, permissions and app-server lifecycle fixes. No required configuration migration. Existing user settings preserved.
- Installed PATH npm-global CLI at AppData/Roaming/npm: 0.166.0; fresh npm stable: 0.166.0. Initial npm query failed because default cache is outside writable roots; query repeated successfully using workspace cache. No CLI upgrade needed. Installed exec help verified; inspected main exec JSON/image/sandbox/reasoning/service_tier, app-server, preload bridge and renderer.
- account/read documents email and plan, with no avatar field. Added bottom account avatar and account/read profile query; use picture/name only if supplied in current login identity metadata, otherwise initials or neutral fallback. Credentials never enter renderer; no undocumented ChatGPT profile endpoint used. Actual ChatGPT photo cannot be guaranteed when login omits it.
- Native mixed file picker now imports images into existing persisted image attachment storage, previews and --image submission; ordinary files remain context references. Per-image failures and size checks retained. Gray update card and white fixed-size button with reserved status/progress space; direct open-folder action in empty explorer.
- Verification: main/renderer/preload Node syntax, update-service tests and tests/attachments-profile.cjs passed (mixed imports, cancellation, oversized/unsupported images, renderer classification, 15-image limit, profile identity and credential isolation). Fresh bounded Electron diagnostic attempted twice; executable exited before script startup with status 1 and no diagnostic error. Native layout/screenshots therefore not verified in this session. No live model call or account credentials inspected during development.
- Additional verification: repaired missing process/preferences/timer stubs in existing image-arguments harness; actual codex:run IPC arguments and installed CLI debug parser passed with zero, one and two image attachments. UTF-8 source checks and release/package version agreement passed.
- Release result: Publish-Update.ps1 built dist/Replace-Studio-Setup-2.0.464.exe and blockmap, and validated installer SHA512 against latest.yml. Publication stopped at credential lookup: Windows CredReadW did not return the configured GitHub credential and no GH_TOKEN was available. No public release/download claimed. Local AppData update hint skipped because outside writable roots.

## 2026-10-31 / 2.0.465
- OpenAI Docs skill used. Fresh official changelog, CLI and configuration reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 model catalogs, transcript controls, permission preservation, image restoration and app-server lifecycle fixes. No integration migration required for this asset-only update; user settings preserved.
- Installed PATH npm-global CLI: 0.166.0 (AppData/Roaming/npm); latest stable npm: 0.166.0. Initial query failed on restricted default cache; repeated successfully with workspace cache. No CLI upgrade needed. Inspected main.js exec JSON/image/sandbox/reasoning/service_tier and app-server integration, preload bridge and renderer; installed exec help verified.
- Replaced central build/icon.png with supplied PNG logo, proportionally fitted into transparent 1024x1024 canvas without cropping. Original preserved as build/logo-source.png. Existing window/titlebar/favicon/Discord preview and Windows builder references use this central asset.
- Verification: source PNG inspected visually; output dimensions and central asset references checked. Windows build and generated icon verification recorded below after packaging.
- Final verification: 1024x1024 output visually inspected; packaged app.asar icon matches build/icon.png byte-for-byte. Native executable icon extracted and visually checked. Windows installer and blockmap built successfully; publisher validated SHA512 and latest.yml before credential lookup.
- Publication blocked: Windows CredReadW returned no GitHub credential and GH_TOKEN is unavailable. No public release claimed. Local installer: dist/Replace-Studio-Setup-2.0.465.exe. Local AppData update hint skipped because outside writable roots.
- 2.0.466 publication: Publish-Update.ps1 succeeded; public GitHub release and all three assets verified. Installed 2.0.466 locally. Two installed app launches using normal machine/user PATH report Codex 0.166.0 and loggedIn=true. Diagnostic inspector closed.

## 2026-10-31 / 2.0.467
- OpenAI Docs skill used; fresh official changelog, CLI and config reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. No integration migration required for CSS-only change. Inspected main.js exec JSON/sandbox/reasoning/service_tier and app-server, preload bridge and renderer. User settings preserved.
- Installed CLI 0.166.0; fresh npm dist-tags stable 0.166.0 using workspace cache. No upgrade needed.
- Replaced blue update-dialog accents with neutral white; active switch thumb dark for contrast. Release notes updated. Verification: CSS changes reviewed; packaging result follows.
- Verification: installed exec help checked; update-service regression tests passed. Windows build completed; publisher validated SHA512/manifest and published installer, latest.yml and blockmap. No native visual run performed. Public release assets verified using unauthenticated GitHub API.

## 2026-10-31 / 2.0.468
- OpenAI Docs skill used. Fresh official changelog, CLI and config reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 transcript controls, Terra catalog, permissions/image restoration and app-server fixes. No migration needed for CSS-only change; existing settings preserved.
- Installed npm-global PATH CLI 0.166.0; fresh npm dist-tags latest 0.166.0 using workspace cache. No upgrade required. Installed exec help verified; main.js exec JSON/sandbox/reasoning/service_tier and app-server, preload bridge and renderer inspected.
- Update card uses explicit gray background, white button and reserved grid rows for stable dimensions during checking. Verification and publication results follow.
- Verification: fresh bounded Electron diagnostic passed real drawUpdate across nine states at 900/360px, identical card dimensions per viewport, gray card and white button, no overflow and no border. Screenshot inspected.
- Windows installer and blockmap built; publisher validated SHA512 and latest.yml. Publication blocked: no GitHub credential found by Publish-Update.ps1 (CredReadW/GH_TOKEN). Local installer dist/Replace-Studio-Setup-2.0.468.exe. No public release claimed.

## 2026-10-31 / 2.0.469
- OpenAI Docs skill used; fresh official changelog, CLI and config reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed stable 0.166.0 transcript controls, model catalog, permission preservation and app-server lifecycle fixes. No integration migration needed for icon/titlebar changes; settings preserved.
- Installed npm-global PATH CLI 0.166.0; fresh npm dist-tags latest 0.166.0. No upgrade required. Installed exec help verified; main.js JSON/sandbox/reasoning and app-server, preload bridge and renderer inspected.
- Added clean black transparent Windows icon with reduced padding for taskbar, desktop shortcuts and both Electron windows. White in-app logo retained for contrast; titlebar image increased from 22px to 32px.
- Verification: main.js/preload.js/renderer.js syntax passed; fresh bounded Electron diagnostic verified actual image loading, 32x32 titlebar logo without overflow and Windows image decoding. Titlebar screenshot and black icon on white preview visually inspected. Generated Windows image normalized to 1024x1024. Packaging/publication result follows.
- Final verification: packaged app.asar icons match source byte-for-byte; native executable icon extracted and visually checked. Publish-Update.ps1 succeeded including SHA512/manifest validation and all three uploads. Fresh cache-busted unauthenticated GitHub API verified public v2.0.469 with draft=false and installer/latest.yml/blockmap. Local update hint skipped to respect writable roots.

## 2026-10-31 / 2.0.470
- OpenAI Docs skill used. Fresh official changelog, CLI and config reference opened with official redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 transcript controls, Terra catalog, permission preservation and app-server lifecycle fixes. Inspected main exec JSON/sandbox/reasoning/service_tier, app-server, preload bridge and renderer. No required migration; user settings preserved.
- Installed npm PATH CLI 0.166.0; fresh npm dist-tags stable 0.166.0 using workspace cache. Installed exec help checked; no upgrade needed.
- Added dark borderless account menu with profile/plan, actual quota summaries, usage, preferences, updates and logout. Keyboard navigation, Escape and outside dismissal supported.
- Node syntax checks and attachments/profile regression passed. First bounded Electron diagnostic produced screenshot after interaction/layout assertions. Repeat process exited 1 before output; no repeat success claimed. Publication result follows.
- Screenshot inspection: hidden diagnostic window dismissed the menu on blur before capture; screenshot does not verify menu appearance. Interaction/layout assertions completed before capture; full-app visual verification remains unavailable.
- Publication succeeded: Publish-Update.ps1 built installer/blockmap, validated SHA512 and manifest, uploaded all three assets and published v2.0.470. Fresh unauthenticated GitHub API confirms draft=false and three assets. Local AppData hint skipped to respect writable roots.

## 2026-10-31 / 2.0.472
- OpenAI Docs skill used; fresh official changelog, CLI and config reference read with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Stable 0.166.0 transcript/model catalog and app-server fixes reviewed. Installed PATH CLI and npm stable both 0.166.0; no upgrade needed. Installed exec help and main.js/preload.js/renderer.js integration inspected. No migration required for menu icon; settings preserved.
- Replaced Software-Updates refresh glyph with a dedicated download arrow and rounded tray. Verification/publication follows.
- Verification: renderer syntax, update polling and service regressions passed; dedicated SVG and UTF-8 notes checked. No native visual check performed. Publisher completed Windows build, SHA512/manifest verification and three uploads. Fresh unauthenticated GitHub API confirms public v2.0.472, draft=false and installer/latest.yml/blockmap.

## 2026-10-31 / 2.0.473
- Installiert: codex-cli 0.166.0; npm dist-tags latest: 0.166.0. Kein Upgrade erforderlich.
- Offizielle Quellen gelesen: https://developers.openai.com/codex/changelog (Weiterleitung https://learn.chatgpt.com/docs/changelog), https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- 0.166.0: Transcript-Auswahl, Terra-Katalog, queue --resume, doctor --network-only, App-Server-Lebenszykluskorrekturen. Keine für die neue Git-Oberfläche notwendige Codex-Integrationsänderung; benutzerdefinierte Modelle und Einstellungen bleiben erhalten. main.js, preload.js und renderer.js überprüft; installierte exec-Hilfe bestätigt JSON, Sandbox und Reasoning-Konfiguration.
- Verifikation: Node-Syntaxprüfungen erfolgreich; lokaler Integrationstest mit zwei Projekten und Bare-Remote prüft Push/Pull, lokale Änderungen, divergierende Commits, Unterordnerschutz und URL-Validierung. Keine echte GitHub-Benutzeranmeldung getestet.
- UI-Diagnose: isolierter Electron-Prozess beendet sich in dieser Umgebung mit Exitcode 1 ohne stdout/stderr; visuelle Prüfung nicht erfolgt.
- Veröffentlichung: Publish-Update.ps1 erfolgreich, SHA512 geprüft; öffentliche GitHub-API bestätigt v2.0.473 mit draft=false und Installer, latest.yml sowie Blockmap.

## 2026-10-31 / 2.0.474
- OpenAI Docs skill used; official changelog, CLI and config reference read with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. No integration migration needed for avatar fallback and menu animation. main.js account/read and identity metadata, preload bridge and renderer integration inspected; existing user settings preserved.
- Installed PATH CLI: 0.166.0; fresh npm stable: 0.166.0. Installed exec help verified; no upgrade required. Account/read has no personal avatar field; identity photo retained when supplied, bundled ChatGPT logo otherwise.
- Verification: renderer syntax and isolated animation state test passed for open/close, rapid reversal, focus, inert and reduced motion. Packaging/publication follows.
- Real Chromium diagnostic: visible bounded Electron window passed animated opening and delayed hiding after closing. Hidden-window animation diagnostic was throttled; visible rerun succeeded. Data-URL harness emitted an unrelated URL warning. Windows installer built; publication result follows.
- Publication succeeded: publisher validated SHA512/manifest and uploaded installer, latest.yml and blockmap. Public GitHub API verified v2.0.474 with draft=false and all three assets.

## 2026-10-31 / 2.0.475
- OpenAI Docs: fresh official changelog, CLI and config reference opened with official redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 model catalog, permission preservation and app-server fixes. main.js exec/reasoning/service_tier and account/app-server integration, preload bridge and renderer inspected; no migration required for CSS colors, user settings preserved.
- Installed PATH CLI 0.166.0; fresh npm stable 0.166.0. Installed exec help verified. No upgrade needed.
- Titlebar update action now white with dark foreground across states and light gray hover. Verification/publication follows.
- Verification: fresh bounded Electron diagnostic passed computed white background and dark foreground across titlebar states. Node syntax and update-service regressions passed.
- Windows installer and blockmap built successfully. Publication blocked: Publish-Update.ps1 found no GitHub credential (GitHub Desktop/GH_TOKEN). No public release claimed. Local installer: dist/Replace-Studio-Setup-2.0.475.exe.

- Publication retry succeeded: Publish-Update.ps1 -UseExistingBuild -SkipLocalUpdateHint validated SHA512/manifest and published all three assets. Fresh unauthenticated GitHub API confirms public v2.0.475 with draft=false and installer/latest.yml/blockmap.

## 2026-10-31 / 2.0.476
- OpenAI Docs: fresh official changelog, CLI and config reference read with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 transcript selection, model catalog, permission preservation and app-server lifecycle fixes. Inspected main.js, preload.js and renderer.js integration; no migration needed for CSS-only update. User settings preserved.
- Installed PATH CLI 0.166.0; fresh npm stable 0.166.0 using workspace cache. Installed exec help verified; no upgrade required.
- Update button gray by default/checking/error, white when available/downloading/ready/installing. Source cascade and renderer state mapping reviewed; renderer syntax and update-service regressions passed. Bounded Electron diagnostic exits 1 without output, including isolated workspace user-data-dir; computed-style visual check unavailable.
- Publication succeeded: installer hash/manifest validated by publisher; unauthenticated GitHub API confirms public v2.0.476 and installer, latest.yml, blockmap.

## 2026-10-31 / 2.0.477
- Fresh official OpenAI changelog, CLI and configuration reference consulted with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalog, permission preservation and app-server lifecycle fixes. Installed PATH CLI and npm stable both 0.166.0; exec help verified. No CLI upgrade needed.
- Inspected main.js exec/reasoning/service_tier and account app-server integration, preload.js bridge and renderer.js account rendering. No integration migration required for this CSS change; user settings preserved. Optional reasoning levels remain model-dependent and intentionally unchanged.
- Account icon enlarged to 34px, logo background/padding removed; bottom auto margin retained and hover card explicitly enabled.
- Verification: renderer Node syntax passed; fresh bounded Electron layout diagnostic attempted. Publication results follow.
- Electron computed-style diagnostic passed: 34px icon, transparent logo background, 12px bottom gap. Renderer syntax passed.
- Publication succeeded: installer hash/manifest validated, all three files uploaded. Fresh unauthenticated GitHub API confirms public v2.0.477 with draft=false and installer/latest.yml/blockmap.
## 2026-10-31 - App-Version 2.0.478
- Fresh official sources reviewed (redirects followed): https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference.
- Installed PATH CLI: codex-cli 0.166.0, npm installation at AppData/Roaming/npm/codex.cmd; fresh npm stable latest: 0.166.0. No upgrade needed.
- Reviewed 0.166.0 transcript selection, Terra catalogs, queue resume, network diagnostics, preserved permissions, app-server lifecycle and reasoning accounting fixes. Main.js CLI spawning/JSON event processing, preload IPC and renderer integration inspected. No compatible integration change required for collaboration styling; TUI and experimental changes deferred. User models and settings preserved.
- Actual installed exec and app-server help verified. Syntax and UTF-8/source integration checks passed. Fresh bounded Electron diagnostic attempted with normal, no-sandbox and workspace user-data flags: each exits 1 without stdout diagnostics or stderr before test completion. Visual verification could not be completed in this environment; no visual test success claimed.
- This installer does not upgrade the external Codex CLI. Release outcome recorded after publication attempt.
- Publish-Update.ps1 completed successfully with installer SHA512 validation and upload of installer, latest.yml and blockmap. Public release/API and installer availability checked separately.


## 2026-10-31 / 2.0.479
- OpenAI Docs: fresh official changelog, CLI and configuration reference read with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 model catalogs, permission preservation and app-server lifecycle fixes; reasoning levels remain model/client dependent. Inspected main.js CLI spawning/event processing, preload IPC and renderer integration. No migration required for compact update CSS; experimental/TUI changes deferred and user settings preserved.
- Installed PATH CLI and fresh npm stable both 0.166.0; installed exec help verified. No upgrade required.
- Fresh bounded Electron diagnostic passed desktop and narrow viewport: content-driven card rows, bottom padding below 40px, hidden progress consumes no space and active progress remains visible. Nonfatal GPU diagnostics emitted. Release notes saved as UTF-8. Publication follows.
- Publication succeeded: publisher validated installer SHA512 and uploaded installer, latest.yml and blockmap. Unauthenticated GitHub API verified public v2.0.479 and all three assets.

## 2026-10-31 / 2.0.480
- OpenAI Docs: fresh official changelog, CLI and config reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalogs, preserved permissions and app-server lifecycle fixes. Installed PATH CLI and fresh npm stable both 0.166.0; exec help verified. No upgrade needed.
- Inspected main.js account/read and app-server/service_tier, preload IPC and renderer account integration. No migration required for CSS sizing; model-dependent reasoning and user settings preserved. TUI features deferred as unrelated.
- Sidebar avatar reduced from 34px to 24px; transparent default, hover background, bottom placement and menu avatar retained. CSS source verification passed; publication follows.
- Renderer syntax and CSS size/release JSON verification passed. Windows installer built successfully. Publication blocked: Publish-Update.ps1 reports no GitHub authentication (GitHub Desktop/GH_TOKEN). Local installer: dist/Replace-Studio-Setup-2.0.480.exe. No public update claimed.

## 2026-10-31 / 2.0.481
- Fresh official changelog, CLI and configuration reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 model catalogs, permission preservation and app-server lifecycle fixes. Inspected main.js exec/service_tier/app-server, preload bridge and renderer account integration. No migration required for icon/CSS change; unrelated TUI features deferred, user settings preserved.
- Installed PATH npm CLI and fresh npm stable both 0.166.0. Installed exec help verified; no upgrade required.
- Three-person inline SVG and opening/backdrop animations added, with reduced-motion support. Node syntax and source/UTF-8 checks passed. Publication follows.
- Installer built and SHA512/manifest validated. Publication blocked: no GitHub authentication found by Publish-Update.ps1. Local installer: dist/Replace-Studio-Setup-2.0.481.exe. Visual runtime verification not completed; diagnostic invocation failed at shell parsing. No visual success claimed.

## 2026-10-31 / 2.0.482
- Fresh official OpenAI changelog, CLI and config reference read with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 model catalog, preserved permissions and app-server lifecycle fixes. Inspected main.js CLI spawning/service_tier, preload bridge and renderer integration. No integration migration required for motion styling; unrelated TUI features deferred, user settings preserved.
- Installed npm PATH CLI and fresh npm stable both 0.166.0; installed exec help verified. No upgrade required.
- Removed scaling from collaboration, account menu and update card animations; reserved collaboration status space. Node syntax passed. Fresh bounded Electron diagnostic sampled opening at 0/55/110/220ms: constant width and height (within 0.1px). Nonfatal GPU diagnostics emitted. German release notes UTF-8 verified. Publication follows.
- Publication succeeded: publisher validated installer SHA512 and uploaded installer, latest.yml and blockmap. Fresh unauthenticated GitHub API confirms public v2.0.482 with all three assets.

## 2026-10-31 / 2.0.483
- OpenAI Docs: fresh official changelog, CLI and config reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 Terra catalog, preserved permissions, app-server lifecycle and reasoning accounting fixes. Reasoning levels remain model/client dependent. Inspected main.js exec JSON/service_tier/app-server spawning, preload bridge and renderer integration. No Codex migration needed for GitHub chat; unrelated TUI features deferred, user settings preserved.
- Installed npm PATH CLI at AppData/Roaming/npm/codex.cmd: 0.166.0. Fresh npm stable: 0.166.0. Installed exec help verified; no upgrade needed. Installer does not upgrade external Codex installations.
- GitHub REST issue/comment API docs consulted. Repository chat uses an issue marker, in-memory token, ten-second visible polling, textContent and modeless editor access. Code remains explicit pull/push, not live co-editing.
- Node syntax, mock two-account shared-room/history/auth/URL tests and real two-working-copy Git synchronization/conflict tests passed. Live two-account GitHub chat not tested. Fresh bounded Electron diagnostic attempted normally and with isolated user data/no-sandbox; process exits 1 without diagnostics before UI checks complete. Visual verification blocked by Electron startup.
- German release notes UTF-8 verified. Publication follows.
- Publication succeeded: installer SHA512 validated; installer, latest.yml and blockmap uploaded. Fresh unauthenticated API confirms public v2.0.483 and all three assets; installer HEAD returns HTTP 200.

## 2026-10-31 / 2.0.484
- Fresh official OpenAI changelog, CLI and configuration reference fetched with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalog, permission preservation, app-server lifecycle and reasoning accounting fixes. Inspected main.js service_tier/app-server and preload/renderer integration. No integration migration needed for collaboration styling; unrelated TUI changes deferred, user settings preserved.
- Installed CLI 0.166.0; fresh npm latest stable 0.166.0. Installed exec help verified. No CLI upgrade required.
- Compact themed collaboration dialog, folded Git controls, composer shown after joining. Node syntax passed. Fresh bounded Electron diagnostic exits 1 before UI execution without output; visual runtime verification blocked, not claimed. German release JSON and source UTF-8 checked. Publication follows.
- Publication succeeded: publisher validated SHA512 and uploaded installer, latest.yml and blockmap. Fresh unauthenticated GitHub API confirms public v2.0.484; installer HEAD returned HTTP 200.

## 2026-10-31 / 2.0.485
- OpenAI Docs freshly opened with official redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 Terra catalog, permission preservation, app-server lifecycle fixes and model/client-dependent reasoning settings. Inspected main.js exec JSON/service_tier/app-server, preload update bridge and renderer. No integration migration required for update orchestration; unrelated TUI features deferred and user settings preserved.
- Installed npm PATH CLI: 0.166.0; fresh npm dist-tags latest: 0.166.0. Installed exec help verified. No upgrade needed; installer does not upgrade external CLI installations.
- One click checks, downloads, saves dirty files/chats and invokes guarded installation. Pending prompts defer restart. Node syntax, update-service, update-polling and new one-click VM behavior tests passed, including no-update/download-error/save-error cases and exactly-once installation. Actual installer restart and visual Electron runtime were not exercised. German source and release notes checked as UTF-8.
- Publication succeeded: publisher validated installer SHA512 and uploaded installer, latest.yml and blockmap. Fresh unauthenticated GitHub API confirms public v2.0.485 and all three assets.

## 2026-10-31 / 2.0.486
- Fresh official changelog, CLI and config reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Main/preload/renderer integration reviewed; CSS-only change requires no CLI migration. User settings preserved.
- Installed CLI and fresh npm stable: 0.166.0. Installed exec help verified; no upgrade required.
- Update hint hidden using display:none, removing its layout space. Release JSON and CSS rule verified. Visual runtime not exercised.
- Publication succeeded: publisher checked SHA512 and uploaded all three files. Fresh unauthenticated GitHub API confirms public v2.0.486 with installer, latest.yml and blockmap.


## 2026-10-31 / 2.0.487
- OpenAI Docs: fresh official changelog, CLI and config reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalog, permission preservation, app-server lifecycle fixes and model/client dependent reasoning. Main exec JSON/service_tier/app-server and preload/renderer bridge inspected. No integration migration needed for CSS change; unrelated TUI changes deferred and user settings preserved.
- Installed npm PATH CLI and fresh npm stable: 0.166.0. Installed exec help verified; no upgrade required.
- Collaboration input, textarea, button and summary focus outlines replaced by subtle inset indicators. CSS and UTF-8 release JSON checked. Visual runtime not exercised.
- Publication succeeded: publisher validated SHA512 and uploaded installer, latest.yml and blockmap. Fresh unauthenticated GitHub API confirms public v2.0.487 with all three assets.

## 2026-10-31 / 2.0.488
- OpenAI Docs: freshly opened official changelog, CLI and config reference with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 release, permission preservation, app-server lifecycle fixes and model/client-dependent reasoning. Main.js exec/app-server/service_tier and preload/renderer integration inspected. No migration required for collaboration copy; unrelated TUI changes deferred. User settings preserved.
- Installed PATH CLI and fresh npm stable/dist-tags: 0.166.0. Installed exec help verified. No upgrade required.
- Simplified collaboration labels, own-code explanation, expandable GitHub setup steps, missing-code error and help styles. Instructions checked against official GitHub personal access token documentation.
- Node syntax and existing collaboration tests passed. Live GitHub chat and visual runtime not exercised. UTF-8 checked before publication.
- Publication succeeded: publisher validated installer SHA512 and uploaded all three assets. Fresh unauthenticated GitHub API confirmed public v2.0.488 with installer, latest.yml and blockmap.

## 2026-10-31 / 2.0.489
- Fresh official changelog, CLI and configuration reference consulted with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 model catalogs, permission preservation, app-server lifecycle fixes and model-dependent reasoning. Installed PATH CLI and fresh npm stable both 0.166.0; exec help verified. No upgrade required.
- Inspected main.js exec JSON/sandbox/service_tier and app-server integration, preload codex bridge and renderer. No integration migration required for CSS focus fix; unrelated TUI features deferred, user settings preserved.
- CSS source assertions and release JSON validation passed. Fresh bounded hidden Electron diagnostic exited with code 1 without output; runtime focus verification unavailable. No runtime success claimed.
- Windows installer build and SHA512 verification succeeded. Publication blocked: no GitHub authentication found by Publish-Update.ps1. Local installer: dist/Replace-Studio-Setup-2.0.489.exe; no public update claimed.

## 2026-10-31 / 2.0.490
- OpenAI Docs freshness check: opened official changelog, CLI and config reference (redirects followed): https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 Terra catalog, permission preservation, app-server startup/shutdown and reasoning accounting fixes. Model reasoning levels remain client/model dependent.
- Installed npm PATH CLI C:/Users/julia/AppData/Roaming/npm/codex.cmd: 0.166.0; fresh npm dist-tags stable: 0.166.0. No upgrade required. Inspected main.js exec JSON, sandbox, reasoning, service_tier and app-server integration, preload.js update bridge and renderer.js. Installed exec --help verified. No compatible Codex integration changes required for this update; unrelated TUI features deferred, user settings preserved. Installer does not upgrade external Codex installations.
- Added preference-driven automatic download and existing guarded save/install flow; immediate check on enabling; disable prevents pending automatic install. Node syntax and update-service, update-polling, update-one-click and update-automatic tests passed. No visual runtime verification performed.
- Build 2.0.490 stopped before publication to correct release-note encoding. Checks also apply to 2.0.491, same application code. UTF-8 release texts corrected and verified before rebuild.
- Publication 2.0.491 succeeded: installer hash validated; public release and installer/latest.yml/blockmap verified with unauthenticated HTTP 200.

## 2026-10-31 / 2.0.492
- Fresh official OpenAI Docs changelog, CLI and configuration reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 model catalogs, permission preservation, app-server lifecycle fixes and model/client-dependent reasoning settings. Installed PATH CLI and fresh npm stable both 0.166.0; exec help checked. No upgrade required.
- Inspected main.js exec JSON/sandbox integration and preload.js/renderer.js bridges. No integration migration needed for title-bar SVG change; unrelated TUI features deferred and user settings preserved.
- Folder stroke increased from 1.6 to 2; switch SVG and unused CSS removed. Source assertions and renderer syntax passed. No visual runtime verification performed. UTF-8 release notes written with proper German spelling.
- Publication succeeded: installer SHA512 validated; public GitHub v2.0.492 and all three asset URLs verified with unauthenticated HTTP 200.

## 2026-11-01 / 2.0.493
- Fresh official OpenAI changelog, CLI and config reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 model catalog, permission preservation and app-server lifecycle fixes; service_tier remains model-dependent. Inspected main.js exec JSON/sandbox/service_tier/app-server and preload/renderer integration. No compatible integration change required for this UI update; unrelated TUI features deferred and user settings preserved.
- Installed PATH CLI 0.166.0; npm dist-tags latest 0.166.0. Actual exec help verified; no CLI upgrade needed.
- Added modal/content entrance animations, button and switch interactions, and borderless close tooltip for hover and keyboard focus. Reduced-motion override included. Automatic and one-click update tests passed. Bounded hidden Electron diagnostic returned no validation output; visual runtime verification unavailable.
- Publication succeeded: installer SHA512 validated by publisher; fresh unauthenticated GitHub API confirms public v2.0.493 and all three assets.

## 2026-11-01 / 2.0.494
- Fresh official OpenAI changelog, CLI and config reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalogs, permission preservation, app-server lifecycle fixes and model/client-dependent reasoning. Inspected main.js exec JSON/sandbox/service_tier/app-server and preload/renderer bridges. No compatible integration change needed for SVG centering; unrelated TUI features deferred, user settings preserved.
- Installed CLI and fresh npm stable both 0.166.0; installed exec help verified, no upgrade needed.
- Replaced font-based close glyph with symmetric 16px SVG centered by flex layout. Source geometry/alignment verified; no visual runtime verification performed. UTF-8 German release notes updated.
- Publication succeeded: publisher validated installer SHA512; fresh unauthenticated GitHub API confirms public v2.0.494 with installer, latest.yml and blockmap.

## 2026-11-01 / 2.0.496
- Fresh official changelog, CLI and configuration reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalogs, permission preservation, app-server lifecycle and model-dependent service_tier. Main.js exec/sandbox/app-server and preload/renderer integration inspected. No integration migration required for hover CSS; unrelated TUI features deferred; user settings preserved.
- Installed npm PATH CLI and fresh npm stable: 0.166.0; exec help verified; no upgrade required.
- Removed hover translateY lifts from update and collaboration buttons, template cards and shortcut labels, including inline fallback CSS. UTF-8 release notes validated. Visual runtime not verified.
- Publication succeeded: publisher validated installer SHA512 and uploaded installer, latest.yml and blockmap. Fresh unauthenticated GitHub API confirmed public v2.0.496 with all three assets.

- 2.0.497 publication succeeded: installer SHA512 validated by publisher; public unauthenticated GitHub API verifies release with installer, latest.yml and blockmap.


## 2026-11-02 / 2.0.498
- Fresh official sources opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 model catalogs, permission preservation, app-server lifecycle fixes, model-dependent service_tier and configuration. Inspected main.js exec JSON/sandbox/model/reasoning/service_tier/app-server, preload bridges and renderer invocation. No compatible integration changes required; unrelated TUI features deferred and user settings preserved.
- Installed npm PATH CLI 0.166.0; fresh npm stable 0.166.0; exec help verified. No upgrade required.
- Fixed accent gradient endpoints; added animated close for X/Escape with reduced-motion support and bounded fallback. Bounded hidden Electron runtime checks passed for close/reopen/reduced motion and gradient sizing. Chat and collaboration tests passed. Hidden screenshot animation did not progress reliably, so visual animation quality is not confirmed. UTF-8 release notes checked.
- Publication succeeded: publisher validated installer SHA512; unauthenticated GitHub API confirms public v2.0.498 with installer, latest.yml and blockmap.

## 2026-11-02 / 2.0.499
- Opened current official changelog, CLI and config reference (including official redirects): https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 model catalogs, permission preservation and app-server fixes; configuration sandbox/service_tier compatibility. Inspected main.js, preload.js and renderer.js integration. No integration change needed for scrollbar CSS; unrelated TUI updates deferred and user preferences preserved.
- Installed PATH CLI 0.166.0; fresh npm stable 0.166.0. Exec help verified; no upgrade required.
- Removed native thin/color overrides from collaboration, model menus and templates; explicitly suppressed scrollbar buttons and rounded track/thumb ends. Source assertions and UTF-8 release notes passed. Hidden Electron diagnostic exited 1 without output in this environment; runtime/visual verification unavailable.
- Publication succeeded: publisher validated installer SHA512; unauthenticated GitHub API confirms public v2.0.499 with installer, latest.yml and blockmap.

## 2026-11-02 / 2.0.500
- OpenAI Docs: freshly opened official changelog, CLI and configuration reference with official redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalog, permission preservation, app-server lifecycle fixes, sandbox and model-dependent service_tier. Inspected main.js exec/app-server integration and preload.js/renderer.js invocation. No integration change needed for button decoration; unrelated TUI features deferred and user settings preserved.
- Installed npm PATH CLI 0.166.0; fresh npm dist-tags stable 0.166.0. Installed exec help verified; no upgrade required.
- Removed both chat button arrows; retained a separate spinner visible only while connecting. Node syntax, source assertions and UTF-8 release notes passed. Visual runtime not verified.
- Publication succeeded: publisher validated installer SHA512 and uploaded all three assets. Fresh unauthenticated GitHub API confirmed public v2.0.500 with installer, latest.yml and blockmap.

## 2026-11-02 / 2.0.501
- Fresh official OpenAI Docs changelog, CLI and config reference opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalog, permission preservation, app-server lifecycle fixes and model-dependent service_tier. Inspected main.js exec/sandbox/app-server integration and preload.js/renderer.js references. No compatible integration change required for this disclosure styling; unrelated TUI features deferred, user settings preserved.
- Installed PATH CLI 0.166.0 and fresh npm stable 0.166.0. Installed exec help verified; no upgrade needed.
- Restyled project setup disclosure with padded rounded neutral hover, shorter German label and plus/minus state indicators. Preserved native details keyboard behavior and added explicit focus outline. Node syntax and UTF-8 validation passed. Visual runtime verification not performed.
- Publication succeeded: publisher verified installer SHA512; fresh unauthenticated GitHub API confirms public v2.0.501 with all three assets.

## 2026-11-02 / 2.0.502
- OpenAI Docs: freshly opened official changelog, CLI and configuration reference with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalog, permission preservation, app-server lifecycle and model-dependent service_tier. Inspected main.js exec/sandbox/app-server and preload/renderer integration. No compatible integration migration required; unrelated TUI features deferred and user settings preserved.
- Installed npm PATH CLI 0.166.0; fresh npm dist-tags stable 0.166.0. Installed exec help verified; no upgrade needed.
- Update status events now advance automatic updates immediately without depending on background renderer timers; disabling cancels pending preference-driven restart before persistence completes. Clarified settings help and switch tooltip. Syntax, update-service, automatic update, one-click, polling and event/rollback tests passed. No live installer restart or visual verification performed.
- Publication succeeded: publisher validated installer SHA512; fresh unauthenticated GitHub API confirms public v2.0.502 with installer, latest.yml and blockmap.


## 2026-11-02 / 2.0.503
- Official OpenAI Docs freshly opened: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (redirects followed). Reviewed 0.166.0 features and model-dependent reasoning configuration. Inspected main.js exec JSON/sandbox/reasoning arguments and preload/renderer integration. No integration migration required for tooltip removal; unrelated TUI features deferred, user settings preserved.
- Installed CLI and fresh npm stable: 0.166.0. No upgrade required. CLI exec help verified.
- Removed close tooltip markup, aria-describedby and associated CSS; accessible button label and keyboard focus preserved. Source assertions passed; visual runtime verification not performed.
- Publication succeeded: publisher verified installer SHA512; fresh unauthenticated GitHub API confirms public v2.0.503 and all three assets.

## 2026-11-02 / 2.0.504
- Official OpenAI Docs freshly opened: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (redirects followed). Reviewed 0.166.0 catalog, permission preservation, app-server fixes and model-dependent reasoning. Inspected main.js exec/app-server integration and preload.js/renderer.js references. No integration migration needed for CSS colors; unrelated TUI changes deferred; user settings preserved.
- Installed CLI 0.166.0; fresh npm stable 0.166.0; exec help verified. No upgrade required.
- Changed collaboration purple accents, gradients, glows, focus outlines and button text/spinner to neutral white/gray. Green connected status preserved. Collaboration and project-chat tests passed; syntax check passed. Visual runtime not verified.
- Publication succeeded: publisher verified installer SHA512; fresh unauthenticated GitHub API confirmed public v2.0.504 with all three assets.

## 2026-11-02 / 2.0.505
- Official OpenAI Docs freshly opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalogs, permission preservation, app-server lifecycle and model-dependent service_tier. Inspected main.js exec/sandbox/app-server and preload/renderer integration. No compatible integration change required for CSS; unrelated TUI changes deferred, user preferences preserved.
- Installed PATH CLI and fresh npm stable: 0.166.0; exec help verified. No upgrade needed.
- Flattened join/send buttons and removed join sheen; replaced outer input focus outline/glow with a subtle inset keyboard focus indicator. Release notes checked as UTF-8. Visual runtime not verified.
- Collaboration functional tests and CSS source checks passed. Publication succeeded: publisher validated installer SHA512; fresh unauthenticated GitHub API confirms public v2.0.505 with installer, latest.yml and blockmap.

## 2026-11-02 - Version 2.0.506
- Dekorativen grünen Punkt am Chat-Emblem und zugehörige CSS-Regel entfernt. Node-Syntaxprüfung erfolgreich; SVG-Markup ohne Punkt geprüft.
- Codex installiert und npm stable: 0.166.0, live mit --version und npm dist-tags/version geprüft. Kein Update erforderlich.
- Offizielle Quellen am 2026-11-02 gelesen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (offiziellen Weiterleitungen gefolgt).
- 0.166.0: TUI, Modellkatalog, queue resume, doctor, app-server-Lebenszykluskorrekturen geprüft. main.js exec/app-server, preload.js IPC und renderer.js Ereignisse geprüft; installierte exec-Hilfe abgerufen. Keine erforderliche Integrationsänderung für diesen UI-Fix. Modellabhängige zusätzliche Reasoning-Stufen bewusst nicht pauschal aktiviert; Nutzereinstellungen erhalten.
## 2026-11-02 / 2.0.507
- Fresh official OpenAI Docs reviewed with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Installed npm PATH CLI and latest stable npm dist-tag both 0.166.0. Exec help verified. Reviewed Terra catalogs, permission preservation, app-server lifecycle fixes and model-dependent service tiers; inspected main.js exec JSON/sandbox/reasoning/service tier/app-server and preload/renderer integration. No required compatible integration change for this CSS update; unrelated TUI features deferred, user settings preserved.
- Removed inset focus rings from collaboration inputs and chat textarea. Existing focus background remains for focus visibility. Collaboration regression passed. CSS focus cascade inspected. Hidden Electron diagnostic produced no result; visual runtime verification unavailable.
- Publication succeeded: installer SHA512 checked, installer/latest.yml/blockmap uploaded. Unauthenticated GitHub API confirms v2.0.507 public with all three assets.

## 2026-11-02 / 2.0.508
- Fresh official sources opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 Terra catalogs, permission preservation, app-server lifecycle fixes, model-specific service tiers and CLI usage.
- Installed npm PATH CLI (AppData/Roaming/npm/codex.cmd) and fresh npm stable both 0.166.0; exec help verified. No CLI upgrade necessary. Inspected main.js exec JSON/sandbox/reasoning/service tier/app-server plus preload.js and renderer.js integration references. No required integration change for this UI update; unrelated TUI changes deferred and user-selected configuration preserved.
- Fixed dialog height on project-setup disclosure; animated inner content with interruptible 360ms height/opacity animation and reduced-motion support. Node syntax check passed. Hidden Electron diagnostic was attempted: minimal harness reported horizontal overflow; real-page harness subsequently exited with status 1 without diagnostics, so full runtime/visual verification remains unavailable. No successful GUI check claimed.
- Publication succeeded: publisher verified installer SHA512 and uploaded all assets; fresh unauthenticated GitHub API confirmed public v2.0.508 with installer, latest.yml and blockmap.

## 2026-11-02 / 2.0.509
- Fresh official OpenAI changelog, CLI and configuration reference opened (official redirects followed): https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalogs, permission preservation, app-server lifecycle and model-dependent service_tier. Inspected main.js exec/app-server, preload bridge and renderer integration. No required integration changes for this CSS adjustment; unrelated TUI changes deferred and user settings preserved.
- Installed npm PATH CLI and fresh stable npm dist-tag: 0.166.0. Exec help verified; no upgrade needed.
- Usage card now starts 12px below the measured chat header, with a matching 64px fallback. CSS placement and UTF-8 notes verified; visual runtime not verified.
- Publication succeeded: installer SHA512 validated; unauthenticated GitHub API confirmed public v2.0.509 with installer, latest.yml and blockmap.

## 2026-11-02 / 2.0.510
- Fresh official OpenAI Docs opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalogs, permission preservation, app-server fixes and model-dependent service_tier. Inspected main.js exec/app-server and preload/renderer integration. No required integration change for CSS; unrelated TUI features deferred, user settings preserved.
- Installed npm PATH CLI and fresh npm stable both 0.166.0; exec help verified. No upgrade needed.
- Collaboration dialog scrollbar hidden with scrollbar-width:none and WebKit pseudo-element. Existing overflow:auto preserved. CSS source verified; visual runtime not verified.

## 2026-11-03 / 2.0.511
- Fresh official OpenAI Docs opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalogs, permission preservation, app-server lifecycle fixes and model-dependent service_tier. Inspected main.js exec/app-server, preload bridge and renderer integration. No required integration change for CSS; unrelated TUI changes deferred, user settings preserved.
- Installed npm PATH CLI and fresh npm stable both 0.166.0; exec help verified. No upgrade needed.
- Removed activity bottom border and obsolete border color. Visual runtime not verified.

- Renderer syntax, CSS source and UTF-8 notes checks passed. Publication succeeded: installer SHA512 verified; unauthenticated GitHub API confirmed public v2.0.511 with installer, latest.yml and blockmap.

## 2026-11-03 / 2.0.512
- Fresh official OpenAI Docs opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 model catalogs, permission preservation, app-server lifecycle fixes and model-dependent service_tier. Inspected main.js exec/app-server and preload/renderer integration. No compatible integration change required for CSS; unrelated TUI changes deferred, user configuration preserved.
- Installed npm PATH CLI and latest stable npm: 0.166.0. Exec help verified; no upgrade necessary.
- Increased usage-button horizontal padding from 8px to 20px (24px wider hover area). CSS source verified; visual runtime not verified.
- Syntax, CSS and UTF-8 notes checks passed. Publisher verified installer SHA512; unauthenticated GitHub API confirmed public v2.0.512 with all three assets.

## 2026-11-03 / 2.0.513
- Fresh official sources opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalogs, permission preservation, app-server lifecycle fixes and model-dependent service_tier. Inspected main.js exec/app-server, preload bridge and renderer integration. No compatible integration change required for menu separators; unrelated TUI features deferred, user settings preserved.
- Installed npm PATH CLI and fresh npm stable both 0.166.0; exec help inspected. No upgrade required.
- Removed limits top border and separator after usage action; separator before logout remains.
- Node renderer syntax, menu source and corrected UTF-8 German notes checks passed. Windows installer rebuilt with corrected notes. Visual runtime not verified.
- Publication succeeded: publisher verified installer SHA512; fresh unauthenticated GitHub API confirmed public v2.0.513 and installer/latest.yml/blockmap assets.

## 2026-11-03 / 2.0.514
- Fresh official OpenAI Docs read with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.166.0 catalogs, permission preservation, app-server lifecycle fixes and model-dependent service_tier. Inspected main.js exec/app-server, preload bridge and renderer integration. No compatible integration change needed for menu animation; unrelated TUI features deferred and user settings preserved.
- Installed npm PATH CLI and fresh stable npm dist-tag: 0.166.0. Exec help checked; no upgrade needed.
- Removed opening scale, softened translation to 6px, adjusted opening/closing easing and duration, added hover fade. Interruptible animation and reduced motion behavior preserved. Node syntax and source checks passed; visual runtime not verified.
- Publication succeeded: installer SHA512 verified by publisher; unauthenticated GitHub API confirmed public v2.0.514 with installer, latest.yml and blockmap.

## 2026-11-03 / 2.0.515
- Fresh official documentation checked: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (official redirects followed). Reviewed 0.166.0 catalog additions, permission preservation, app-server lifecycle fixes and model-dependent service_tier. Inspected main.js exec/app-server, preload.js and renderer.js integration references. No required compatible integration change for this UI update; unrelated TUI features deferred and custom settings preserved.
- Installed npm PATH CLI 0.166.0; fresh npm stable 0.166.0. CLI exec help verified. No CLI upgrade needed.
- Collaboration redesigned with project/chat cards and three file workflow cards, new field/button styles, clearer copy and narrow-screen rules. Node syntax passed. Hidden Electron layout/disclosure checks passed with reduced motion; screenshot inspected. Animation completion could not be verified in hidden Electron; the original animation implementation is unchanged. Diagnostic data-URL page logs a resource URL warning.
- Publication succeeded: publisher verified SHA512 and uploaded installer/latest.yml/blockmap. Fresh unauthenticated GitHub API confirmed public v2.0.515 with all three assets.

## 2026-11-18 / 2.0.516
- Applied OpenAI Docs workflow. Fresh official sources opened with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. Reviewed 0.170.0 Windows file replacement, sandbox permission preservation, reconnect and OAuth fixes; service_tier remains model-dependent. Inspected main.js exec/app-server, preload.js bridge and renderer.js model integration; no required integration change for icon assets, experimental features deferred. User settings preserved.
- Installed npm PATH CLI 0.166.0, latest stable npm 0.170.0. Exec help verified. Global upgrade deferred: npm installation is outside the writable workspace and elevation is unavailable under the current permission policy. Installer does not update the global CLI.
- Windows logo rebuilt as vector with native ICO sizes 16/20/24/32/40/48/64/128/256, runtime and installer reference the same ICO.
- Node syntax checks passed. Native Windows System.Drawing loaded and rendered ICO sizes 16 through 128 without errors; contact sheet visually inspected on white. Desktop/taskbar after installation not yet verified.
- Build 2.0.516 succeeded; ICO structure checked and embedded EXE icon extracted and visually inspected. Publisher validated installer SHA512 against latest.yml, then stopped: no GitHub authentication (GitHub Desktop / GH_TOKEN). No public update published. Local installer: dist/Replace-Studio-Setup-2.0.516.exe.

- Publication retry 2026-11-18 succeeded using the existing build: publisher verified installer SHA512 and uploaded all three assets. Fresh unauthenticated GitHub API confirmed public v2.0.516 with installer, latest.yml and blockmap.

## 2026-11-18 / 2.0.517
- Fresh official OpenAI sources opened and read with redirects: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference and https://learn.chatgpt.com/docs/models. Current catalog explicitly documents gpt-6.2-sol and gpt-6.2-astra for Codex. Both added above existing choices; saved/custom models preserved.
- Installed PATH CLI: 0.166.0, npm stable: 0.170.0 (fresh dist-tags). Actual installation: C:/Users/julia/AppData/Roaming/npm/codex.cmd. Global upgrade blocked by writable-root policy; installer does not update CLI. Installed exec --help passed. Reviewed 0.170.0 realtime TUI, OTel auth, experimental MCP changes and current model-dependent reasoning/service_tier configuration; no additional compatible exec migration required. Inspected main.js exec/model flags and account app-server, preload IPC and renderer model/effort handling. Experimental/TUI features deferred.
- Publisher now fetches official model cards before every build/publication, including existing-build retries. Missing picker IDs, HTTP/network errors and unrecognized source format stop release. AGENTS.md makes model comparison explicit. No cached success fallback.
- Node syntax check and model-freshness regression checks passed (missing model, duplicate, retired prose ID exclusion, malformed response/catalog). Fresh real official-source check passed for six catalog models. No paid model inference sent; account availability and installed UI not verified.
- Publication succeeded: publisher verified installer SHA512 and uploaded all three files. Fresh unauthenticated GitHub API returned HTTP 200, draft=false, installer/latest.yml/blockmap for v2.0.517.

## 2026-11-22 / 2.0.518
- Reviewed the official Codex changelog, CLI guide, configuration reference and model catalog: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference and https://learn.chatgpt.com/docs/models.
- Installed CLI: 0.166.0 via the global npm shim. Stable npm release: 0.171.0. The global npm installation is outside the writable workspace. The installer does not update it.
- CLI 0.171.0 adds GPT-6.2 Sol and Astra to its catalog, enables the TUI workspace, adds remote exec and improves session and permission handling. The app uses local exec and app-server. Reviewed the flags in main.js, the IPC bridge in preload.js and the model picker in renderer.js. No integration migration was required for this UI patch. Verified installed CLI exec flags via help. No live model request was made.
- Live official model check passed. All six detected Codex model IDs are already available in the picker. Node syntax checks passed for main.js, preload.js and renderer.js.
- Source verification passed for the centered icon rotation, stationary button and fade-only menu. The isolated Electron animation probe exited with code 1. Visual behavior remains unverified.
- A second isolated Electron probe verified fixed button bounds and zero icon translation during both transitions, with the expected final angles. The full chat was not opened.
## 2026-11-22 / 2.0.519

- OpenAI Docs geprüft: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference (offiziellen Weiterleitungen gefolgt). CLI 0.171.0 ergänzt den GPT-6.2-Katalog und `codex exec --remote`. Die Anwendung verwendet weiterhin den lokalen JSON-Exec-Pfad und die App-Server-Abfragen. Die Integration in main.js, preload.js und renderer.js geprüft. Benutzerdefinierte Modelle und Einstellungen bleiben erhalten.
- Offizieller Modellkatalog https://learn.chatgpt.com/docs/models mit der Modellauswahl verglichen. Alle sechs geprüften Codex-Modelle vorhanden, einschließlich `gpt-6.2-astra` und `gpt-6.2-sol`.
- Installierte npm-CLI über PATH: 0.166.0. Aktueller stabiler npm-Tag: 0.171.0. Das globale npm-Verzeichnis unter AppData/Roaming liegt außerhalb der beschreibbaren Umgebung. Die vorhandene CLI wurde mit `exec --help` und `app-server --help` geprüft. Es wurde kein Modellaufruf ausgeführt.
- Syntax-, Verlaufs-, Projektchat- und Modellkatalogtests bestanden. Electron-Prüfung mit dem echten Renderer und simuliertem Konto bestätigt die Anordnung bei schmaler Spalte, stabiles Hover, Verlauf, Umbenennen, Kopieren, Markdown-Export, Archiv und Wiederherstellung, Einstellungen und Fenstersteuerung. Die zwei Minimap-Tests und der Prompt-Regressionslauf scheitern mit denselben Fehlern auch gegen das veröffentlichte 2.0.518-Paket.
- Windows-Build und Veröffentlichung erfolgreich. Der Publisher hat die Installer-Prüfsumme gegen latest.yml geprüft. Unabhängige öffentliche GitHub-Prüfung ergab für Installer, Update-Manifest und Blockmap jeweils HTTP 200.

## 2026-11-22 / 2.0.520

- Offizielle Quellen frisch geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Modellabgleich hat alle sechs aktuellen Codex-Modell-IDs in der App gefunden.
- Installierte npm-CLI über PATH: 0.166.0. Stabiler npm-Tag: 0.171.0. Die globale npm-Installation unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. `exec --help` und `app-server --help` mit der installierten CLI geprüft.
- Änderungen an lokalem Exec, App-Server-Anbindung und Modellauswahl anhand von main.js, preload.js und renderer.js geprüft. Der GPT-6.2-Katalog ist bereits vorhanden. Die neue Remote-Exec-Option und TUI-Funktionen betreffen den lokalen Aufruf der App nicht. Die verfügbaren Reasoning-Stufen bleiben modellabhängig. Es wurde kein Modellaufruf ausgeführt.
- App-Updates erfordern je einen manuellen Klick für Prüfung, Download und Installation. Hintergrundprüfungen und der Schalter für automatische Updates wurden entfernt.
- Syntaxprüfung und fünf gezielte Tests bestanden. Sie prüfen den inaktiven Start mit alter Einstellung, getrennte Klicks, Wiederholungen nach Fehlern und den Modellkatalog.
- Windows-Build und Veröffentlichung erfolgreich. Der Publisher hat die Prüfsumme des Installers mit `latest.yml` abgeglichen. Unabhängige öffentliche Prüfung ergab für Installer, Manifest und Blockmap jeweils HTTP 200. Eine Live-Installation wurde für diese Prüfung nicht ausgeführt.

## 2026-11-22 / 2.0.521

- Offizielle Quellen mit Weiterleitungen geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestätigt alle sechs aktuellen Codex-Modell-IDs in der App.
- Installierte globale npm-CLI auf dem Windows-PATH: 0.166.0. Stabiler npm-Tag: 0.171.0. Die globale Installation unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. Die installierte CLI wurde mit `exec --help` und `app-server --help` geprüft.
- Lokale JSON-Exec-Argumente, App-Server-Anbindung, IPC und Modellauswahl in main.js, preload.js und renderer.js geprüft. GPT-6.2 steht bereits im Picker. Die neue Remote-Exec-Option und Änderungen am TUI-Arbeitsbereich sind für diese Animation nicht erforderlich. Es wurde kein Modellaufruf ausgeführt.
- Die Denkaufwand-Karte blendet von ihrer Unterkante aus ein und zieht sich dorthin zurück. Node-Syntaxprüfungen bestanden. Isolierter Electron-Lauf mit dem echten Renderer und simuliertem Konto hat Zwischenzustand, Unterbrechung, schnelles Wiederöffnen, Regler, Escape und reduzierte Bewegung geprüft. Animationsendpunkte wurden im versteckten Fenster gezielt angesteuert.
- Windows-Build und Veröffentlichung erfolgreich. Version und Animationsänderungen im gepackten app.asar verifiziert. Die Installer-Prüfsumme stimmt mit latest.yml überein. Die unabhängige öffentliche GitHub-Prüfung ergab HTTP 200 für Installer, Manifest und Blockmap.

## 2026-11-22 / 2.0.526

- Offizielle Quellen mit Weiterleitungen geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich fand alle sechs dokumentierten Codex-Modell-IDs in der App.
- Installierte globale npm-CLI: 0.166.0. Stabiler npm-Tag: 0.171.0. Die globale Installation unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. Auf der installierten CLI wurden `exec --help` und `app-server --help` geprüft.
- Die CLI-Version 0.171.0 ergänzt GPT-6.2 und Remote-Exec. Die App bietet GPT-6.2 bereits an und verwendet lokales JSON-Exec und den lokalen App-Server. Die Startargumente, IPC und Modellauswahl in main.js, preload.js und renderer.js erfordern für diese Korrektur keine Anpassung. Es wurde kein Modellaufruf durchgeführt.
- Isolierte Electron-Prüfung mit der App-CSS und acht Warteschlangeneinträgen: Der sichtbare Scrollgriff bleibt an beiden Enden innerhalb der Karte und oberhalb des Eingabefelds. Der letzte Eintrag ist vollständig sichtbar.
- Die CSS-Änderung im gepackten app.asar wurde geprüft. Der Publisher hat die Prüfsumme des Windows-Installers mit latest.yml abgeglichen. Die öffentliche GitHub-API bestätigt das veröffentlichte Release mit Installer, Manifest und Blockmap. Der lokale Update-Hinweis außerhalb des Arbeitsbereichs wurde übersprungen.

## 2026-11-22 / 2.0.527

- Offizielle Quellen geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestätigt alle sechs dokumentierten Modell-IDs im Picker.
- Globale npm-CLI auf dem Windows-PATH: 0.166.0. Stabiler npm-Tag: 0.171.0. Das globale Installationsverzeichnis unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. `exec --help` und `app-server --help` der installierten CLI geprüft.
- Lokales JSON-Exec, App-Server, IPC und Modellauswahl in main.js, preload.js und renderer.js mit der aktuellen Dokumentation verglichen. Der Picker enthält die GPT-6.2-IDs bereits. Die neue Remote-Exec-Option betrifft die lokale Integration für diese UI-Korrektur nicht. Kein Modellaufruf ausgeführt.
- JavaScript-Syntaxprüfung und isolierte Electron-Prüfung bestanden. Geprüft wurden die Drehung des X, schnelle Wiederholung, unveränderte Position der Karte, Klick auf die Kartenfläche, Escape, Klick außerhalb und reduzierte Bewegung.
- Windows-Build und GitHub-Veröffentlichung erfolgreich. Version und Änderung im gepackten app.asar geprüft. SHA512 des Installers stimmt mit latest.yml überein. Die öffentliche GitHub-API bestätigt Installer, Manifest und Blockmap. Der lokale Update-Hinweis außerhalb des Arbeitsbereichs wurde übersprungen.

## 2026-11-22 / 2.0.528

- Changelog, CLI-Dokumentation, Konfigurationsreferenz und Modellkatalog geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestätigt alle sechs dokumentierten Modell-IDs in der App.
- Installierte globale npm-CLI: 0.166.0. Stabiler npm-Tag: 0.171.0. Das globale Installationsverzeichnis unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. `exec --help` und `app-server --help` auf der installierten CLI geprüft.
- Lokales JSON-Exec, App-Server, IPC und Modellauswahl in main.js, preload.js und renderer.js geprüft. GPT-6.2 ist bereits in der Modellauswahl enthalten. Die bestehende lokale Anbindung benötigt für diese Änderung keine neuen CLI-Optionen. Kein Modellaufruf ausgeführt.
- Die isolierte Electron-Prüfung mit Original-Markup und App-CSS bestätigte bei reduzierter Bewegung in vier Zuständen (Ruhe, Hover, Fokus sowie Fokus mit Hover) den fehlenden Rahmen und die unveränderte Feldhöhe. Der Hintergrund unterscheidet die Zustände.
- Windows-Build und GitHub-Veröffentlichung erfolgreich. App-Version und CSS-Änderung im gepackten app.asar geprüft. Die Installer-Prüfsumme stimmt mit latest.yml überein. Die öffentliche GitHub-API bestätigt Installer, Manifest und Blockmap. Der lokale Update-Hinweis außerhalb des Arbeitsbereichs wurde übersprungen.


## 2026-11-22 / 2.0.529

- Offizielle Quellen geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestätigt die sechs im Katalog dokumentierten Codex-Modell-IDs im Renderer.
- Globale npm-CLI auf dem Windows-PATH: 0.166.0. Stabiler npm-Tag: 0.171.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Hilfe zu exec und app-server der installierten CLI wurde geprüft.
- JSON-Exec, der lokale App-Server, die IPC-Brücke und die Modellauswahl in main.js, preload.js und renderer.js wurden geprüft. Die UI-Korrektur verwendet die bestehende lokale CLI-Anbindung.
- Node-Syntaxprüfung und isolierte Electron-Prüfung mit Original-Markup, App-CSS und Renderer-Funktionen bestanden. Geprüft wurden der Animationszwischenstand, schnelles Wiederöffnen, der rahmenlose Aufbau mit zentriertem Titel, Tastaturbedienung, Escape mit Fokusrückgabe und reduzierte Bewegung.
- Windows-Build und GitHub-Veröffentlichung erfolgreich. Die Änderungen im gepackten app.asar und der SHA512-Abgleich mit latest.yml wurden verifiziert. Installer, Manifest und Blockmap sind öffentlich erreichbar (HTTP 200). Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-22 / 2.0.530

- Changelog, CLI-Dokumentation, Konfigurationsreferenz und Modellkatalog geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestätigt alle sechs offiziellen Codex-Modell-IDs im Renderer.
- Installierte globale npm-CLI: 0.166.0. Stabiler npm-Tag: 0.171.0. Das globale Installationsverzeichnis unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. `exec --help` und `app-server --help` auf der installierten CLI geprüft.
- Lokales JSON-Exec, App-Server, IPC und Modellauswahl in main.js, preload.js und renderer.js geprüft. GPT-6.2 steht bereits im Picker. Remote-Exec und die Neuerungen der Terminal-Oberfläche sind für die angepasste Kopfzeile nicht erforderlich.
- Isolierte Electron-Prüfung mit Original-Markup und App-CSS bestanden. Kopfbereich und Chat verwenden mit und ohne geöffneten Chat denselben Hintergrund. Die abgerundete, rahmenlose Codex-Karte hebt sich weiterhin ab. Beide Kopfzeilen-Schaltflächen sind vorhanden.
- Windows-Build und GitHub-Veröffentlichung erfolgreich. Version und CSS im gepackten app.asar geprüft. Die SHA512-Prüfsumme des Installers stimmt mit latest.yml überein. Installer, Manifest und Blockmap sind öffentlich erreichbar (HTTP 200). Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des Arbeitsbereichs übersprungen.


## 2026-11-22 / 2.0.531

- Aktuelle offizielle Quellen geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestätigt die sechs offiziell dokumentierten Modell-IDs im Renderer.
- Globale npm-CLI auf dem Windows-PATH: 0.166.0. Stabiler npm-Tag: 0.171.0. Die globale Installation unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Hilfe zu exec und app-server der installierten CLI wurde geprüft.
- Lokales JSON-Exec, App-Server, IPC und Modellauswahl in main.js, preload.js und renderer.js geprüft. Die Kartenfarben benötigen keine neuen CLI-Optionen. Remote-Exec und Änderungen an der Terminal-Oberfläche sind für diese Korrektur nicht erforderlich.
- Isolierte Electron-Prüfung mit Original-Markup, App-CSS und Renderer bestanden. Alle vier Karten öffnen sich mit dem gemeinsamen Hintergrund und ohne Außenrahmen. Schiene, Füllung und Griff des Reglers verwenden die App-Farben. Das Verlaufssuchfeld ist rahmenlos.
- Windows-Build und GitHub-Veröffentlichung erfolgreich. Version und Kartenfarben im gepackten app.asar geprüft. Die SHA512-Prüfsumme des Installers stimmt mit latest.yml überein. Installer, Manifest und Blockmap sind öffentlich erreichbar (HTTP 200). Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-22 / 2.0.532

- Changelog, CLI-Dokumentation, Konfigurationsreferenz und Modellkatalog frisch geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestätigt alle sechs offiziellen Codex-Modell-IDs im Renderer.
- Installierte globale npm-CLI: 0.166.0. Stabiler npm-Tag: 0.171.0. Die globale npm-Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. `exec --help` und `app-server --help` mit der installierten CLI geprüft.
- Lokales JSON-Exec, App-Server, IPC und Modellauswahl in main.js, preload.js und renderer.js geprüft. GPT-6.2 ist im Picker vorhanden. Die Menüanimation verwendet keine Codex-Optionen. Kein Modellaufruf ausgeführt.
- Node-Syntaxprüfung und isolierter Electron-Test mit Original-Markup, App-CSS und den Menüfunktionen bestanden. Geprüft wurden Zwischenstände, schnelles Wiederöffnen, Untermenüs, Escape mit Fokusrückgabe, Wechsel per Hover, sofortige Befehlsausführung und reduzierte Bewegung. Das separate Skript für das Editor-Kontextmenü scheitert auch gegen das gepackte Release 2.0.531 an derselben fehlenden Testattrappe für `syncCursorWord`.
- Windows-Build und GitHub-Veröffentlichung erfolgreich. Versionsnummer, Renderer, CSS und Release-Text im gepackten app.asar geprüft. Die SHA512-Prüfsumme stimmt mit latest.yml überein. Installer, Manifest und Blockmap sind öffentlich erreichbar (HTTP 200). Der lokale Update-Hinweis liegt außerhalb des Arbeitsbereichs und wurde übersprungen.

## 2026-11-22 / 2.0.536

- Offizielle Quellen geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestätigt alle sechs dokumentierten Modell-IDs im Renderer, einschließlich GPT-6.2 Sol und Astra.
- Global installierte npm-CLI: 0.166.0. Stabiler npm-Tag: 0.171.0. Die globale npm-Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Hilfe der installierten CLI bestätigt die verwendeten Exec-Optionen und den App-Server-Befehl.
- Lokales JSON-Exec, App-Server, IPC und Modellauswahl in main.js, preload.js und renderer.js geprüft. Die relevanten Modell-IDs sind bereits im Picker. Neue Remote-Exec- und Terminal-Funktionen betreffen die Änderung des Update-Dialogs nicht.
- Node-Syntaxprüfung und isolierter Electron-Test mit Original-Markup, CSS und Renderer bei 900 und 420 Pixeln bestanden. Geprüft wurden beide textlosen Zustände, der entfallene Leerraum, Zustandswechsel, Aktionsschaltflächen, Fortschritt und weiterhin sichtbare Hinweise.

## 2026-11-22 / 2.0.537

- Offizielle Quellen geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der aktuelle Modellabgleich bestätigt alle sechs dokumentierten Codex-Modelle im Renderer.
- Installierte npm-CLI unter AppData/Roaming: 0.166.0. Stabiler npm-Tag: 0.171.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die installierte Hilfe bestätigt die verwendeten Exec-Optionen und den App-Server-Befehl.
- JSON-Exec, Sandbox, Reasoning, App-Server, IPC und Modellwahl in main.js, preload.js und renderer.js geprüft. Die Modellwahl führt die in 0.171.0 ergänzten GPT-6.2-Modelle bereits. Die Änderungen am Update-Dialog benötigen keine neuen CLI-Optionen oder App-Server-Funktionen.
- Node-Syntaxprüfung, drei Update-Tests sowie der isolierte Electron-Test mit Original-Markup, CSS und Renderer bei 900 und 420 Pixeln bestanden. Geprüft wurden Hover, einmalige Rotation, Schließen per Klick, Fokusrückgabe, Statuszeile und Fortschrittsanzeige. Die Testattrappen in update-manual.cjs scheitern auch mit der identischen Installationslogik aus dem vorherigen Build.
- Windows-Build und GitHub-Veröffentlichung erfolgreich. Version, Dialogdateien und Release-Text im gepackten App-Archiv geprüft. Das Release-Skript hat die SHA512-Prüfsumme des Installers mit latest.yml abgeglichen. Installer, Manifest und Blockmap sind öffentlich erreichbar (HTTP 200). Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-22 / 2.0.538

- Offizielle Quellen frisch geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestätigt alle sechs dokumentierten Codex-Modell-IDs im Renderer.
- Globale npm-CLI: 0.166.0. Stabiler npm-Tag: 0.171.0. Der globale npm-Pfad unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. Die installierte Hilfe zu exec und app-server bestätigt die verwendeten Optionen.
- JSON-Exec, Sandbox, Reasoning, App-Server, IPC und Modellwahl in main.js, preload.js und renderer.js geprüft. Die dokumentierten Modelle sind im Picker vorhanden. Die Änderung am Eingabefokus benötigt keine neuen CLI-Optionen oder Protokolländerungen.
- Node-Syntaxprüfung und isolierter Electron-Test mit echtem Mausklick bestanden. Geprüft wurden Fokuserhalt beim Klick ins Feld, Fokusverlust beim Außenklick, Texterhalt, Beschriftung, Schließen über den abgedunkelten Hintergrund und eine offen bleibende Karte im Modellos-Modus.

- Windows-Build und GitHub-Veröffentlichung erfolgreich. Paketinhalt und SHA512-Prüfsumme geprüft. Installer, Manifest und Blockmap sind öffentlich erreichbar (HTTP 200). Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-22 / 2.0.540

- Offizielle Quellen frisch geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestätigt alle sechs offiziellen Codex-Modell-IDs im Renderer.
- Installierte globale npm-CLI: 0.166.0. Stabiler npm-Tag: 0.171.0. Der globale npm-Pfad unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Hilfe der installierten CLI bestätigt die verwendeten Exec-Optionen und den App-Server-Befehl.
- JSON-Exec, IPC, Sandbox, Reasoning, App-Server und Modellauswahl in main.js, preload.js und renderer.js geprüft. Die dokumentierten Modelle sind im Picker vorhanden. Die neuen CLI- und Konfigurationsfunktionen sind für die Änderung am Update-Dialog nicht erforderlich.
- Node-Syntaxprüfung, drei Update-Tests und isolierter Electron-Test mit Original-Markup, CSS und Update-Renderer bestanden. Geprüft wurden genau eine 360-Grad-Drehung pro Öffnen, wiederholtes Überfahren, Schließen per Klick, erneutes Öffnen und reduzierte Bewegung.
- Windows-Build und GitHub-Veröffentlichung erfolgreich. Version, Renderer, CSS und Release-Text im gepackten App-Archiv geprüft. Die SHA512-Prüfsumme stimmt mit latest.yml überein. Installer, Manifest und Blockmap sind öffentlich erreichbar (HTTP 200). Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-22 / 2.0.543

- Offizielle Quellen geprüft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestätigt alle sechs dokumentierten Codex-Modelle im Renderer.
- Installierte globale npm-CLI: 0.166.0. Stabiler npm-Tag: 0.171.0. Der globale Installationspfad unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. Die installierte Hilfe bestätigt die verwendeten Exec-Optionen und den App-Server-Befehl.
- JSON-Exec, IPC, Sandbox, Reasoning und Modellauswahl in main.js, preload.js und renderer.js geprüft. GPT-6.2 Sol und Astra sind bereits im Picker. Die neuen TUI- und Remote-Exec-Funktionen betreffen die Darstellung des Dateimenüs nicht.
- Node-Syntaxprüfung und isolierter Electron-Test bestanden. Geprüft wurden Position und Farbe des SVG-Häkchens im hellen und dunklen Design, Ein- und Ausschalten, das Speichern der Einstellung und der zugängliche Auswahlzustand.
- Windows-Build und GitHub-Veröffentlichung erfolgreich. App-Archiv und SHA512-Prüfsumme geprüft. Installer, Manifest und Blockmap sind öffentlich erreichbar (HTTP 200). Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.
## 2026-11-22 / 2.0.544

- Reviewed the official [changelog](https://learn.chatgpt.com/docs/changelog), [CLI guide](https://learn.chatgpt.com/docs/codex/cli), [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The live catalog check matched all six official model IDs in the renderer, including GPT-6.2 Sol and Astra from CLI 0.171.0.
- The user npm installation reports CLI 0.166.0. The npm stable tag is 0.171.0. Reviewed the JSON exec arguments, sandbox and reasoning configuration, app-server startup, preload IPC, and renderer model picker. The installed CLI help confirms the exec flags used by the app. The settings navigation fix requires no CLI integration changes. The user npm installation is outside the writable workspace.
- Node syntax and the live model check passed. An isolated Electron run verified that a double-click retains the rendered settings and scroll position, and that category changes and dismissing search results still work.
- Published v2.0.544 after verifying the installer SHA-512. The installer, blockmap, and manifest returned HTTP 200 without authentication. The public manifest matches the local build, and the packaged settings script and release notes match the workspace. The optional local update hint was skipped because its destination is outside the writable workspace.


## 2026-11-22 / 2.0.546

- Offizielle Quellen geprüft: [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models). Der Live-Abgleich bestätigt alle sechs Modell-IDs im Renderer.
- Die global per npm installierte CLI meldet 0.166.0. Der stabile npm-Tag ist 0.171.0. Das globale Installationsverzeichnis unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. Die installierte Hilfe bestätigt den App-Server-Befehl und die verwendeten Exec-Optionen.
- JSON-Exec, Sandbox, Reasoning, App-Server, IPC und Modellauswahl in main.js, preload.js und renderer.js geprüft. Die neuen Modelle sind bereits vorhanden. Die Änderungen für TUI und Remote-Exec werden für den Einstellungsdialog nicht benötigt.
- Node-Syntaxprüfung und isolierter Electron-Test im dunklen Design bei 900 Pixeln und im hellen Design bei 440 Pixeln bestanden. Geprüft wurden die X-Schaltfläche, das Schließen, das Speichern ohne Statusleiste und die Rückmeldung bei Speicherfehlern.
- Windows-Installer gebaut und auf GitHub veröffentlicht. Die gepackten Dateien und die Patchversion entsprechen dem Arbeitsbereich. Das Release-Skript hat die SHA-512-Prüfsumme bestätigt. Installer, Blockmap und Manifest sind öffentlich erreichbar (HTTP 200). Das öffentliche Manifest stimmt mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-22 / 2.0.547

- Offizielle Quellen geprüft: [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models). Der Live-Abgleich bestätigt alle sechs offiziellen Modell-IDs im Renderer.
- Global per npm installiert: Codex CLI 0.166.0. Aktueller stabiler npm-Tag: 0.171.0. Das globale Installationsverzeichnis unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs.
- JSON-Exec, App-Server, Sandbox, Reasoning, IPC und Modellauswahl in main.js, preload.js und renderer.js geprüft. Die Hilfe der installierten CLI bestätigt die verwendeten Exec-Optionen und den App-Server-Befehl. Die vorhandene Integration benötigt für die Symbolanimation keine Anpassung.
- Node-Syntaxprüfung, Zusammenarbeitstest und isolierter Electron-Test bestanden. Geprüft wurden die Drehung beim Öffnen und Schließen, schnelle Richtungswechsel, helles und dunkles Design sowie reduzierte Bewegung in der App und im Betriebssystem.
- Windows-Installer gebaut und auf GitHub veröffentlicht. Paketversion, CSS, Release-Text und SHA-512-Prüfsumme geprüft. Installer, Blockmap und Manifest sind öffentlich erreichbar (HTTP 200). Das öffentliche Manifest stimmt mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.


## 2026-11-22 / 2.0.549

- Offizielle Quellen geprüft: [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models). Der Live-Abgleich bestätigt die sechs offiziellen Modell-IDs im Renderer.
- Global per npm installiert: Codex CLI 0.166.0. Stabiler npm-Tag: 0.171.0. Das globale npm-Verzeichnis in AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Exec mit JSON-Ausgabe, Sandbox, Reasoning, App-Server, Preload-IPC und Modellauswahl im Quellcode geprüft. Die installierte CLI-Hilfe bestätigt die verwendeten Exec-Optionen und den App-Server-Befehl. Die Titelleistenänderung benötigt keine Anpassung der Codex-Integration.
- Node-Syntaxprüfung bestanden. Im isolierten Electron-Lauf schließt ein Klick rechts neben den drei Punkten das Menü auf mittlerer Höhe und am oberen Rand. Klicks im Menü, Escape und die Wiederherstellung der Ziehbereiche wurden ebenfalls geprüft.
- Windows-Installer gebaut und auf GitHub veröffentlicht. Paketversion, gebündelte Titelleistenänderung und Release-Text sowie SHA-512 geprüft. Installer, Blockmap und Manifest sind ohne Anmeldung erreichbar (HTTP 200). Das öffentliche Manifest stimmt mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-22 / 2.0.550

- Offizielle Quellen geprüft: [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models). Der Live-Abgleich bestätigt alle sechs offiziellen Codex-Modell-IDs im Renderer.
- Global per npm installiert: Codex CLI 0.166.0. Stabiler npm-Tag: 0.171.0. Die globale CLI liegt außerhalb des beschreibbaren Arbeitsbereichs. JSON-Exec, Sandbox, Reasoning, App-Server, Preload-IPC und Modellpicker im Quellcode geprüft. Die installierte CLI-Hilfe bestätigt die verwendeten Exec-Optionen und den App-Server-Befehl. Die Änderung der Projektchat-Überschrift erfordert keine CLI-Anpassung.
- Node-Syntaxprüfung, Zusammenarbeitstest und isolierter Electron-Test bestanden. Die Überschrift hat vor und nach dem simulierten Chatbeitritt keinen Punkt. Der Verbindungsstatus und der Schalter für Projekt und Dateien sind vorhanden.

- Windows-Installer gebaut und auf GitHub veröffentlicht. Paketversion, Projektchat-Markup, CSS und Release-Text im App-Archiv geprüft. Das Release-Skript hat die SHA-512-Prüfsumme bestätigt. Installer, Blockmap und Manifest sind öffentlich erreichbar (HTTP 200). Das öffentliche Manifest stimmt mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-22 / 2.0.551

- Offizielle Quellen geprueft: https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/codex/cli, https://learn.chatgpt.com/docs/config-file/config-reference und https://learn.chatgpt.com/docs/models. Der Live-Abgleich bestaetigt alle sechs Modell-IDs im Renderer.
- Installiert per npm: Codex CLI 0.166.0. Stabiler npm-Tag: 0.171.0. Das globale Installationsverzeichnis unter AppData liegt ausserhalb des beschreibbaren Arbeitsbereichs. Die vorhandene Integration fuer JSON-Exec, Sandbox, Reasoning, App-Server und Preload-IPC benoetigt fuer den Hover keine Anpassung. Die installierte CLI-Hilfe bestaetigt die verwendeten Optionen.
- Renderer-Syntax, Update-Ereignisse und Update-Service geprueft. Der isolierte Electron-Test mit Zeigerereignissen bestaetigt eine Drehung je Eintritt, keine Wiederholung beim Verweilen und die Beruecksichtigung reduzierter Bewegung. Der separate Installationstest erwartet einen anderen Ablauf beim Installieren und scheitert auch mit dem identischen Codeabschnitt aus dem vorherigen Build.
- Windows-Installer gebaut und auf GitHub veroeffentlicht. Gebuendelte Aenderung, Release-Text und SHA-512 geprueft. Installer, Blockmap und Manifest sind oeffentlich erreichbar (HTTP 200). Das oeffentliche Manifest stimmt mit dem lokalen Build ueberein. Der lokale Update-Hinweis wurde wegen fehlender Schreibrechte ausserhalb des Arbeitsbereichs uebersprungen.

## 2026-11-22 / 2.0.554

- Offizielle Quellen geprüft: [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models). Alle sechs offiziellen Modell-IDs sind in der vorhandenen Modellauswahl enthalten.
- Global per npm installiert: Codex CLI 0.166.0. Stabiler npm-Tag: 0.171.0. Das globale npm-Verzeichnis unter AppData/Roaming liegt außerhalb des beschreibbaren Arbeitsbereichs. Die CLI wurde dort nicht aktualisiert.
- JSON-Exec, Sandbox, Reasoning, App-Server und Preload-IPC im Quellcode und anhand der installierten CLI-Hilfe geprüft. Die neuen Modelle stehen bereits im Renderer. Die neue Remote-Option und die TUI-Funktionen werden für die Zahleneingaben nicht benötigt.
- Node-Syntaxprüfung und isolierter Electron-Test bestanden. Die neuen Pfeile, Tastaturbedienung, direkte Eingabe, Wertebereich, Übernahme der Schriftgröße, Speichern und Auffindbarkeit in der Einstellungssuche wurden geprüft.
- Windows-Installer gebaut und auf GitHub veröffentlicht. Gebündelten JavaScript-Code, CSS und Release-Text geprüft. Die SHA-512-Prüfsumme stimmt mit dem Manifest überein. Installer, Blockmap und Manifest sind öffentlich erreichbar (HTTP 200). Das öffentliche Manifest entspricht dem lokalen Build. Der lokale Update-Hinweis wurde wegen fehlender Schreibrechte außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-25 / 2.0.556

- Offizielle Quellen geprüft: [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models). Der aktuelle Live-Abgleich bestätigt alle sechs offiziellen Codex-Modell-IDs im Renderer.
- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag ist 0.172.0. Das globale npm-Verzeichnis unter AppData liegt außerhalb des beschreibbaren Arbeitsbereichs. Die CLI wurde dort nicht aktualisiert.
- `main.js`, `preload.js` und `renderer.js` auf JSON-Exec, Sandbox, Reasoning, Modellwahl und App-Server geprüft. Die installierte CLI-Hilfe bestätigt die verwendeten Exec-Optionen und den App-Server-Befehl. Die CLI-Änderungen an Resume, Bedrock und Code Mode betreffen den lokalen Chatwechsel nicht.
- Node-Syntax, Chatverlauf- und Modellprüfungen bestanden. Isolierter Electron-Test mit dem produktiven Renderer und simulierten IPC-Antworten bestätigt neuen Chat per Pfeil, Eingabefokus, Schließen des Verlaufs, Wiederherstellung des alten Entwurfs und die bestehende Neuer-Chat-Schaltfläche.

- Windows-Installer gebaut und veröffentlicht. SHA-512-Abgleich und Vergleich von Renderer, HTML und Release-Text im App-Archiv bestanden. Installer, Blockmap und Manifest sind öffentlich verfügbar (HTTP 200). Der lokale Update-Hinweis wurde wegen fehlender Schreibrechte außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-25 / 2.0.557

- Offizielle Quellen geprüft: [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models). Die Live-Prüfung bestätigt alle sechs offiziellen Codex-Modell-IDs im Renderer.
- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag ist 0.172.0. Das globale npm-Verzeichnis unter AppData liegt außerhalb des beschreibbaren Arbeitsbereichs. Die CLI bleibt auf der installierten Version.
- JSON-Exec, Sandbox, Reasoning, Modellwahl und App-Server in `main.js`, `preload.js` und `renderer.js` sowie anhand der installierten CLI-Hilfe geprüft. Die neuen Resume-, Bedrock- und TUI-Funktionen erfordern für die lokale Editor-Vorschau keine Änderung an der Codex-Anbindung.
- Node-Syntax und Editor-Tests bestanden. Isolierter Electron-Test mit dem Editor-Markup und der Vorschlagslogik bestätigt die Position bei drei Schriftgrößen, Tabs, horizontalem und vertikalem Scrollen und automatischem Zeilenumbruch. Die Vorschau bleibt bei vorhandenem Code rechts vom Cursor ausgeblendet. Das HTML-Kürzel lässt sich weiterhin übernehmen.
- Windows-Installer gebaut und auf GitHub veröffentlicht. SHA-512-Abgleich und Vergleich von Renderer, HTML und Release-Text im App-Archiv bestanden. Installer, Blockmap und Manifest sind öffentlich erreichbar (HTTP 200). Das öffentliche Manifest entspricht dem lokalen Build. Der lokale Update-Hinweis wurde wegen fehlender Schreibrechte außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-25 / 2.0.564

- Offizielle Quellen geprüft: [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models). Der Live-Abgleich bestätigt alle sechs veröffentlichten Codex-Modell-IDs im Renderer.
- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag ist 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Die CLI wurde dort nicht aktualisiert.
- JSON-Exec, Sandbox, Reasoning, Modellwahl und App-Server in main.js, preload.js und renderer.js sowie anhand der installierten CLI-Hilfe geprüft. Der CSS-Übergang benötigt keine Änderungen an der Codex-Anbindung.
- Isolierter Electron-Test mit den Produktionsstilen bestanden. Geprüft wurden animiertes Ein- und Ausblenden, 65 Prozent Deckkraft beim Hover, normale Links sowie reduzierte Bewegung in App und System.
- Windows-Installer gebaut und auf GitHub veröffentlicht. Paketversion, gebündeltes HTML und Versionshinweise geprüft. Das Release-Skript bestätigte die SHA-512-Prüfsumme. Installer, Blockmap und Manifest sind öffentlich erreichbar (HTTP 200). Das öffentliche Manifest entspricht dem lokalen Build. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-26 / 2.0.571

- [Changelog](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und [Modellkatalog](https://learn.chatgpt.com/docs/models) geprüft. Der Live-Abgleich hat alle sechs offiziell gelisteten Modell-IDs im Modellwähler gefunden.
- Global per npm installiert ist Codex CLI 0.166.0. Laut npm und offiziellem Changelog ist 0.172.0 stabil. Die installierte CLI liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Änderungen an `exec resume`, Bedrock-Einrichtung im App-Server und Code Mode erfordern für den Startbildschirm keine Umstellung.
- `main.js`, `preload.js` und `renderer.js` geprüft. Die installierte CLI-Hilfe bestätigt `exec --json`, `--sandbox`, Konfigurationsüberschreibungen und `app-server`. Die lokale Verfügbarkeitsprüfung beginnt parallel zur Projektwiederherstellung.
- Node-Syntaxprüfungen und Starttests für Codex und Updates bestanden. In isoliertem Electron mit dem produktiven Renderer und simulierten IPC-Antworten wurden rund 1,9 Sekunden bis zum Ausblenden und rund 0,55 Sekunden Übergang gemessen. Projektbaum, Tabs, Syntaxdarstellung und das verzögert geladene Bild waren vor dem Übergang bereit. App- und Systemoptionen für reduzierte Bewegung überspringen die Zusatzzeit. Die Versionshinweise erscheinen nach dem Startbildschirm.
- Fünf bestehende Node-Tests zu Minimap, Prompts, Migration und manuellen Updates scheitern mit denselben Fehlern auch mit den gebündelten Quellen aus 2.0.570.
- Windows-Installer gebaut und veröffentlicht. Paketversion, Startbildschirm-Dateien und UTF-8-Versionshinweise im gebündelten Archiv geprüft. SHA-512-Abgleich bestanden. Die öffentliche Release-API und alle drei Dateien lieferten HTTP 200. Das veröffentlichte Manifest stimmt mit dem lokalen überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-26 / 2.0.572

- Global per npm installiert ist Codex CLI 0.166.0. Das stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Die Graustufen im Update-Dialog erfordern keine neuere CLI. Die globale npm-Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die aktuelle CLI- und Konfigurationsdokumentation wurde mit der Integration in `main.js`, `preload.js` und `renderer.js` abgeglichen. Die installierte CLI-Hilfe bestätigt `exec --json`, Sandbox, Konfigurationswerte und `app-server`. Die neuen Funktionen für Terminalnavigation, Argumentvervollständigung und Remote-Sitzungen erfordern für die lokale Integration keine Anpassung. Der Live-Abgleich hat alle sechs offiziellen Modell-IDs im Renderer gefunden. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Isoliertes Electron mit dem produktiven Renderer bestätigt Graustufen in neun Update-Zuständen im dunklen und hellen Design sowie bei hohem Kontrast. Geprüft wurden auch Mauszeiger, Tastaturfokus, Statuspunkt, deaktivierte Schaltflächen und Download-Fortschritt. Node-Syntax sowie die Tests für Dienst, Ereignisse, Start und Modellabgleich waren erfolgreich. Der bereits in 2.0.571 dokumentierte Test für manuelle Updates scheitert weiter. Der geprüfte Renderer ist bytegleich mit dem aus 2.0.571 gebündelten Renderer.
- Windows-Installer gebaut und als v2.0.572 veröffentlicht. SHA-512-Prüfsumme, Paketversion, gebündeltes Stylesheet und Versionshinweise stimmen mit dem lokalen Build überein. Installer, Manifest und Blockmap liefern öffentlich HTTP 200. Das öffentliche Manifest ist bytegleich mit dem lokalen. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-26 / 2.0.573

- Global per npm installiert ist Codex CLI 0.166.0. Das stabile npm-Tag `latest` und das offizielle Änderungsprotokoll führen 0.172.0. Der Neustart benötigt kein CLI-Upgrade. Die globale Installation unter AppData liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die Codex-Anbindung in `main.js`, `preload.js` und `renderer.js` wurde mit der aktuellen Dokumentation und der installierten CLI-Hilfe abgeglichen. Die Hilfe bestätigt `exec --json`, `--sandbox`, Konfigurationsüberschreibungen und `app-server`. Die Änderungen an Terminalnavigation und Argumentvervollständigung betreffen den Neustart nicht. Der Live-Abgleich hat alle sechs offiziellen Modell-IDs im Renderer gefunden. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und der isolierte Electron-Test waren erfolgreich. Der Test prüfte die Position des Eintrags, Speichern vor dem Neustart, Abbruch bei Speicherfehler und in beiden Bestätigungsdialogen sowie das erneute Öffnen der gespeicherten Datei in einem neuen Electron-Prozess.
- Die fünf Node-Tests zu Codex-Start, Modellabgleich und Update-Verhalten waren erfolgreich. Der Windows-Installer wurde gebaut und als v2.0.573 veröffentlicht. Paketversion, gebündelte Quelldateien, UTF-8-Versionshinweise und SHA-512-Prüfsumme wurden geprüft. Installer, Manifest und Blockmap liefern öffentlich HTTP 200. Das öffentliche Manifest stimmt mit dem lokalen überein. Der optionale lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.


## 2026-11-26 / 2.0.574

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Das globale npm-Verzeichnis unter AppData liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Korrektur am Bildsymbol benötigt kein CLI-Upgrade.
- `main.js`, `preload.js` und `renderer.js` mit der offiziellen Dokumentation abgeglichen. Die installierte CLI-Hilfe bestätigt JSON-Ausgabe, Sandbox, Konfigurationswerte und App-Server. Die Änderungen an der Terminalnavigation, Argumentvervollständigung und Remote-Sitzungen betreffen das Bildsymbol nicht. Der Live-Abgleich fand alle sechs offiziell gelisteten Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und sechs Tests zu Bildargumenten, Modellabgleich, Codex-Start und Updates bestanden. Isoliertes Electron bestätigt den quadratischen Bildrahmen in Projektbaum und Tabs in beiden Designs. Höhe, Ausrichtung und Farbe stimmen mit 2.0.573 überein. Das ältere Skript `check-file-image-state.cjs` scheitert auch mit dem gebündelten Renderer aus 2.0.573, da der Test `resetMenuSelections` nicht bereitstellt.
- Windows-Installer als v2.0.574 veröffentlicht. SHA-512-Prüfsumme, gebündelten Renderer, Paketversion und UTF-8-Versionshinweise geprüft. Die öffentliche GitHub-API bestätigt die Freigabe und alle drei Dateien. Installer und Blockmap liefern HTTP 200. Das heruntergeladene Manifest stimmt mit dem lokalen überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-26 / 2.0.575

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die Installation unter AppData liegt außerhalb des beschreibbaren Arbeitsbereichs. Der Wechsel der Seitenansichten benötigt kein CLI-Upgrade.
- `main.js`, `preload.js` und `renderer.js` anhand der aktuellen Dokumentation geprüft. Die installierte CLI-Hilfe bestätigt `exec --json`, Sandbox, Konfigurationsüberschreibungen und `app-server`. Terminalnavigation, Argumentvervollständigung und Remote-Sitzungen erfordern für den Ansichtswechsel keine Änderung der Codex-Anbindung. Der Live-Abgleich bestätigt alle sechs offiziellen Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und fünf Tests für Modellabgleich, Codex-Start und Updates sind bestanden. Der isolierte Electron-Test mit produktivem Renderer und simulierten IPC-Antworten bestätigt den direkten Wechsel per Klick und Tastenkürzel in beiden Designs. Suchfokus, Suchergebnisse und das Schließen und Öffnen der Seitenleiste wurden ebenfalls geprüft. Der gleiche Test findet im gebündelten 2.0.574 die bisherigen Übergänge. Der Electron-Start lieferte zunächst Exitcode 1 ohne Ausgabe. Mit `ELECTRON_ENABLE_LOGGING=1` ließ sich der Test ausführen.
- Der Electron-Test ist auch mit dem gebündelten 2.0.575 bestanden. App-Archiv, Paketversion, UTF-8-Versionshinweise und SHA-512-Prüfsumme wurden geprüft. Das Windows-Update ist auf GitHub veröffentlicht. Die öffentliche Release-API, Installer, Blockmap und Manifest liefern HTTP 200. Das öffentliche Manifest stimmt mit dem lokalen Build überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-26 / 2.0.576

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die Menüschrift setzt keine neuere CLI voraus. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die aktuelle Dokumentation wurde mit `main.js`, `preload.js` und `renderer.js` abgeglichen. Die installierte CLI-Hilfe bestätigt `exec --json`, Sandbox, Konfigurationsüberschreibungen und `app-server`. Terminalnavigation, Argumentvervollständigung und optionale Remote-Sitzungen erfordern für die Menüschrift keine Integrationsänderung. Der Live-Modellabgleich bestätigt alle sechs offiziellen Modell-IDs im Renderer. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und fünf Tests zu Codex-Start, Modellabgleich und Updates bestanden. Isoliertes Electron mit dem produktiven Renderer und simulierten IPC-Antworten bestätigte 14 Pixel Schriftgröße, überlappungsfreie Menüschaltflächen sowie Öffnen per Klick und Bedienung mit Pfeiltasten und Escape bei 760 und 1440 Pixeln Fensterbreite. Beide Designs und die UTF-8-Versionshinweise wurden geprüft.

- Der Electron-Test war auch mit dem gebündelten App-Archiv erfolgreich. Paketversion, HTML, Versionshinweise und SHA-512-Prüfsumme wurden bestätigt. Das Windows-Update wurde als v2.0.576 veröffentlicht. Die öffentliche GitHub-API, Installer, Blockmap und Manifest liefern HTTP 200. Das öffentliche Manifest ist bytegleich mit dem lokalen Build. Der optionale lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.577

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Der Aktivitätsverlauf benötigt kein CLI-Upgrade. Das globale npm-Verzeichnis unter AppData liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die installierte CLI-Hilfe bestätigt `exec --json`, `--sandbox`, Konfigurationsüberschreibungen und `app-server`. Der Abgleich mit `main.js`, `preload.js` und `renderer.js` ergab für die Anzeige des Verlaufs keinen Anpassungsbedarf an den Ereignissen oder der CLI-Konfiguration. Die neu dokumentierte Terminalnavigation, Argumentvervollständigung und optionale Remote-Sitzungen sind für diese Anzeige nicht erforderlich. Der Live-Modellabgleich fand alle sechs offiziell gelisteten Codex-Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und fünf Tests zu Codex-Start, Chatverlauf, Modellabgleich und Updates bestanden. Isoliertes Electron mit produktivem Renderer bestätigt den Hover nur auf dem Statustext in beiden Designs, Öffnen mit Klick und Enter, animierte Höhe bei kurzen und langen Protokollen, Scrollen und sofortiges Öffnen bei reduzierter Bewegung in App und System.
- Electron-Test auch mit dem gebündelten App-Archiv bestanden. Paketversion, gebündelte Quelldateien, UTF-8-Versionshinweise und SHA-512-Prüfsumme stimmen mit dem lokalen Build überein. Windows-Installer als v2.0.577 veröffentlicht. Die öffentliche GitHub-API, der Installer, die Blockmap und das Manifest liefern HTTP 200. Das veröffentlichte Manifest ist bytegleich mit dem lokalen Build. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.578

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die neue Code-Schrift benötigt kein CLI-Upgrade. Die globale Installation unter AppData liegt außerhalb des beschreibbaren Arbeitsbereichs.
- `main.js`, `preload.js` und `renderer.js` mit der offiziellen Dokumentation abgeglichen. Die installierte CLI-Hilfe bestätigt `exec --json`, `--sandbox`, Konfigurationsüberschreibungen und `app-server`. Änderungen an Terminalnavigation, optionalem Bedrock und wiederaufgenommenen Remote-Sitzungen erfordern für die Editor-Schrift keine Anpassung. Der Live-Modellabgleich fand alle sechs offiziellen Modell-IDs im Renderer. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und fünf Tests für Codex-Start, Modellabgleich, Editor-Vorschläge, HTML-Attributkorrekturen und Updates bestanden. Electron bestätigt die gebündelte Schrift, übereinstimmende Textmaße, Auswahl, Syntaxfarben und Minimap in beiden Designs. Gespeicherte Schriftgröße und Zeilenhöhe sowie das Zoom-Zurücksetzen wurden geprüft. Zwei ältere Minimap-Tests scheitern auch mit dem App-Archiv aus 2.0.577 an `editorLineStarts`, das in ihren Testkontexten fehlt.
- Der Electron-Test bestand auch mit dem gebündelten App-Archiv. Paketversion, gebündelte Schriftdatei samt Lizenz, Quelltexte, UTF-8-Versionshinweise und SHA-512-Prüfsumme wurden geprüft. Windows-Patch v2.0.578 wurde veröffentlicht. Die öffentliche GitHub-API, Installer, Blockmap und Manifest lieferten HTTP 200. Das öffentliche Manifest ist bytegleich mit dem lokalen Build. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.579

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die Update-Hinweise verwenden Electron und benötigen kein CLI-Upgrade. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- `main.js`, `preload.js` und `renderer.js` mit der aktuellen Dokumentation abgeglichen. Die lokale CLI-Hilfe bestätigt `exec --json`, `--sandbox`, Modell- und Konfigurationsargumente sowie `app-server`. Änderungen an der Terminalnavigation, Argumentvervollständigung und Remote-Sitzungen betreffen die neue Update-Prüfung nicht. Der Live-Modellabgleich bestätigt alle sechs Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung sowie Tests für Update-Start, Ereignisse, manuelle Installation, Update-Dienst und Modellabgleich bestanden. Isoliertes Electron mit produktivem Renderer und simulierten IPC-Antworten bestätigte den Hinweis in beiden Designs, Versionsanzeige, Fokus, Ausblenden per „Später“ und Escape, erneutes Anzeigen bei neuer Version, Öffnen des bestehenden Update-Dialogs und den manuellen Download.
- Der Electron-Test bestand auch mit dem gebündelten App-Archiv. Gebündelte Dateien, Paketversion und SHA-512-Prüfsumme stimmen mit dem lokalen Build überein. GitHub führt v2.0.579 als öffentliches Release. Installer, Blockmap und Manifest liefern HTTP 200, und das öffentliche Manifest stimmt bytegenau mit dem lokalen Manifest überein. Der optionale lokale Hinweis des Veröffentlichungsskripts wurde wegen des Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.582

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Das App-Symbol benötigt kein CLI-Upgrade. Die globale Installation unter AppData liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die installierte CLI-Hilfe bestätigt `exec --json`, `--sandbox`, Modell- und Konfigurationsargumente sowie `app-server`. Der Abgleich mit `main.js`, `preload.js` und `renderer.js` ergab für den Logowechsel keinen Anpassungsbedarf. Die aktuelle CLI dokumentiert unter anderem Änderungen an der Terminalnavigation und Argumentvervollständigung. Der Live-Modellabgleich bestätigt alle sechs Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und ein isolierter Electron-Test für die Titelleiste, das Favicon und alle neun Windows-Symbolgrößen wurden abgeschlossen. Das Symbol behält die Proportionen und den transparenten Rand der Vorlage.
- Windows bestätigt das eingebettete Symbol in App und Installer bei 16, 32, 48 und 256 Pixeln. Paketversion, gebündelte Symbole, Versionshinweise und SHA-512-Prüfsumme wurden geprüft. GitHub führt v2.0.582 als öffentliches Release. Installer, Blockmap und Manifest liefern HTTP 200. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.584

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Animation der Seitenleiste benötigt kein CLI-Upgrade.
- `main.js`, `preload.js` und `renderer.js` mit den aktuellen OpenAI Docs abgeglichen. Die installierte CLI-Hilfe bestätigt `exec --json`, Sandbox, Modell- und Konfigurationsargumente sowie `app-server`. Änderungen an `exec resume`, Terminalnavigation und Bedrock betreffen den Wechsel der Projektansichten nicht. Der Live-Modellabgleich bestätigt alle sechs offiziell gelisteten Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference), [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntax und fünf Tests zu Codex-Start, Modellabgleich und Updates bestanden. Isoliertes Electron mit produktivem Renderer und simulierten IPC-Antworten bestätigt den gestaffelten Übergang, Klick und Tastenkürzel, Suchfokus, direktes Öffnen von Projektdateien, verzögerte Treffer, Schließen der Leiste sowie reduzierte Bewegung in App und System. Geprüft wurden beide Designs.
- Der Electron-Test bestand auch mit dem gebündelten App-Archiv. Paketversion, gebündeltes HTML, Renderer, UTF-8-Versionshinweise und SHA-512-Prüfsumme wurden geprüft. Windows-Patch v2.0.584 ist auf GitHub veröffentlicht. Installer, Blockmap und Manifest lieferten HTTP 200. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.


## 2026-11-27 / 2.0.585

- Global über npm installiert ist Codex CLI 0.166.0. Der aktuelle stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Der kompaktere Modellschalter benötigt kein CLI-Upgrade.
- OpenAI Docs mit `main.js`, `preload.js` und `renderer.js` abgeglichen. Die lokale CLI-Hilfe bestätigt `exec --json`, Sandbox-, Modell- und Konfigurationsargumente sowie `app-server`. Die Änderungen an `exec resume`, MCP-Prozessstart und Bedrock betreffen die Darstellung der Modellauswahl nicht. Der Live-Modellabgleich bestätigt alle sechs offiziell gelisteten Modell-IDs. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und die Modellkatalog-Tests bestanden. Im isolierten Electron-Test wurden der kompakte Hover-Bereich, die Modellauswahl per Klick, Escape, Fokus-Rückgabe, gekürzte lange Modellnamen und die Scrollleisten in beiden Designs geprüft.
- Der Electron-Test bestand auch mit dem gebündelten App-Archiv. Paketversion, gebündeltes HTML, Renderer, UTF-8-Versionshinweise und SHA-512-Prüfsumme wurden geprüft. Windows-Patch v2.0.585 ist öffentlich. GitHub-API, Installer, Blockmap und Manifest lieferten HTTP 200. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.588

- Global per npm installiert ist Codex CLI 0.166.0. Der aktuelle stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die Tab-Animation verwendet Electron und benötigt kein CLI-Upgrade. Die globale Installation unter AppData liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die CLI-Hilfe der installierten Version bestätigt `exec --json`, Modell-, Sandbox- und Konfigurationsargumente sowie `app-server`. Der Abgleich mit `main.js`, `preload.js` und `renderer.js` ergab für diesen Patch keinen Anpassungsbedarf. Die aktuellen Änderungen an `exec resume`, Bedrock und optionalen MCP-Prozessen betreffen die Tab-Leiste nicht. Der Live-Modellabgleich bestätigte alle sechs offiziell gelisteten Modell-IDs im Renderer. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und sechs Tests für Codex-Start, Editor-Vorschläge, Modellabgleich, Update-Dienst und Electron-Diagnose bestanden. Ein isolierter Electron-Test bestätigte Ausblenden und Nachrücken in beiden Designs, schnelle Klicks, den Wechsel zur nächsten Datei, das Schließen des letzten Tabs, den Abbruch eines ungespeicherten Entwurfs und reduzierte Bewegung in App und System.

- Der Electron-Test bestand auch mit dem gebündelten App-Archiv. Paketversion, gebündelte Dateien, UTF-8-Versionshinweise und SHA-512-Prüfsumme wurden geprüft. GitHub führt v2.0.588 als öffentliches Release. Installer, Blockmap und Manifest lieferten HTTP 200. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der lokale Update-Hinweis wurde übersprungen, da sein Speicherort außerhalb des beschreibbaren Arbeitsbereichs liegt.

## 2026-11-27 / 2.0.590

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die Logo-Animation benötigt kein CLI-Upgrade. Die globale Installation unter AppData liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die CLI-Hilfe und der Abgleich mit `main.js`, `preload.js` und `renderer.js` bestätigen die verwendeten Aufrufe und Optionen für `exec --json`, Sandbox, Modell, Konfigurationsargumente und `app-server`. Die Änderungen an Terminalnavigation, MCP-Prozessstart und Bedrock erfordern für diese Animation keine Anpassung. Der Live-Modellabgleich bestätigt alle sechs Modell-IDs im Renderer. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung sowie die Tests für Codex-Start und Modellabgleich bestanden.
- Isolierter Electron-Test mit dem originalen Logo-Markup und den App-Styles bestätigt rund 24–25 Pixel sichtbare Höhe bei einfacher Skalierung, freien Abstand zum Dateimenü, sichtbaren Fortschritt der Animation, korrekte Farben in beiden Designs und ein statisches R bei reduzierter Bewegung oder ausgeschalteter Logo-Animation.
- Paketversion, gebündelte Logo-Dateien, UTF-8-Versionshinweise und SHA-512-Prüfsumme bestätigt. GitHub führt v2.0.590 als öffentliches Release. Installer, Blockmap und Manifest lieferten HTTP 200. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-27 / 2.0.591

- Lokal über npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Dieser Patch erfordert kein CLI-Upgrade. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- `main.js`, `preload.js` und `renderer.js` mit der CLI-Hilfe und der Konfigurationsreferenz abgeglichen. Die App verwendet weiterhin `exec --json` mit expliziter Sandbox und `model_reasoning_effort` sowie `app-server` zur Kontoabfrage. Änderungen an `exec resume`, Terminalnavigation und Bedrock betreffen diesen Patch nicht. Der aktuelle Modellkatalog stimmt mit allen sechs IDs im Modellwähler überein. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Isoliertes Electron mit dem App-Markup, Renderer und simulierten IPC-Antworten bestätigt das statische 28-Pixel-R, abgerundete Suchtreffer im hellen und dunklen Design, veraltete Ergebnisantworten, manuelle Updates, die Wiederverwendung der Zeilennummern und die native Größenanpassung der Chat-Eingabe. Acht gezielte Node-Tests bestanden. Zwei vorhandene Minimap-Testskripte laden die von den getesteten Funktionen benötigte Funktion `editorLineStarts` nicht. Die betreffenden Funktionsblöcke stimmen bytegenau mit Version 2.0.590 überein.
- Der Electron-Test bestand auch aus dem gebündelten App-Archiv. Ein separater Test bestätigt den Abbruch überholter Suchläufe und die unabhängige Suche beim projektweiten Ersetzen. Das Veröffentlichungsskript prüfte SHA-512. GitHub bestätigt v2.0.591 als öffentliches Release. Installer, Blockmap und Manifest liefern HTTP 200, und das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der optionale lokale Update-Hinweis liegt außerhalb des beschreibbaren Arbeitsbereichs und wurde übersprungen.

## 2026-11-27 / 2.0.592

- Installiert ist Codex CLI 0.166.0 aus der globalen npm-Installation. Der aktuelle stabile npm-Tag führt 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Der Wechsel der Seitenansicht und die Farben des Suchfelds benötigen kein CLI-Upgrade.
- Die lokale CLI-Hilfe bestätigt die in `main.js` eingesetzten Optionen für `exec --json`, Sandbox, Modell, Konfiguration und flüchtige Sitzungen sowie `app-server`. IPC-Brücke in `preload.js` und Modellwahl in `renderer.js` abgeglichen. Die Neuerungen für Terminalnavigation, optionalen MCP-Prozessstart, App-Genehmigungen und Bedrock werden für diesen Patch nicht benötigt. Der Live-Abgleich bestätigt alle sechs aktuell dokumentierten Modell-IDs im Renderer. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Syntaxprüfung und Tests für Codex-Start, Modellabgleich, manuelle Updates und Electron-Diagnose bestanden. Isoliertes Electron bestätigt den sofortigen Wechsel per Schaltfläche und Tastenkürzel, das Verhalten der Ersetzen-Ansicht und die Suchfeldfarben bei Fokus und Hover im hellen und dunklen Design.
- Der Electron-Test bestand auch mit dem gebündelten App-Archiv. Paketversion, gebündelte Dateien und SHA-512-Prüfsumme des Installers geprüft. GitHub führt v2.0.592 als öffentliches Release. Installer, Blockmap und Manifest liefern HTTP 200. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der optionale lokale Update-Hinweis wurde übersprungen, da sein Speicherort außerhalb des beschreibbaren Arbeitsbereichs liegt.

## 2026-11-28 / 2.0.594

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Der Seitenleistenwechsel verwendet Electron und benötigt kein CLI-Upgrade.
- Die aktuelle Dokumentation mit `main.js`, `preload.js` und `renderer.js` abgeglichen. Die installierte CLI-Hilfe bestätigt `exec --json`, Sandbox-, Modell- und Konfigurationsargumente, `--ephemeral` und `app-server`. Die Änderungen an Terminalnavigation, MCP und Bedrock betreffen diesen Patch nicht. Der Live-Abgleich bestätigt alle sechs offiziell gelisteten Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Syntaxprüfung und fünf Node-Tests bestanden. Isoliertes Electron mit dem produktiven Renderer und simulierten IPC-Antworten bestätigt den animierten Wechsel in beide Richtungen per Klick und Tastenkürzel, den Suchfokus, schnelle Wechsel und reduzierte Bewegung in App und System. Geprüft wurden beide Designs.
- Paketversion, gebündelte Dateien und SHA-512 des Installers geprüft. GitHub führt v2.0.594 als öffentliches Release. Installer, Blockmap und Manifest liefern HTTP 200. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der lokale Update-Hinweis wurde übersprungen, da sein Speicherort außerhalb des beschreibbaren Arbeitsbereichs liegt.

## 2026-11-28 / 2.0.595

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Textformatierung verwendet Electron und die bestehende Übergabe des Prompts als Text.
- Die installierte CLI-Hilfe bestätigt den Aufruf von `exec --json`, die Optionen für Sandbox, Modell, Konfiguration und flüchtige Sitzungen sowie `app-server`. Der Abgleich von `main.js`, `preload.js` und `renderer.js` mit den aktuellen CLI- und Konfigurationsreferenzen ergab keinen Anpassungsbedarf bei der CLI-Anbindung. Der Live-Abgleich bestätigt alle sechs offiziell gelisteten Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Syntaxprüfung und sechs gezielte Node-Tests bestanden. Der isolierte Electron-Test mit produktivem Renderer und simuliertem Codex-Aufruf bestätigt Leiste und Tastenkürzel in beiden Designs, Linkprüfung und -entfernung, Entwürfe beim Chatwechsel, Zeilenumbrüche, Einfügen, Dateierwähnungen sowie Senden und Bearbeiten einer formatierten Nachricht. Der separate Warteschlangen-Test `prompt-regression.cjs` bricht im bestehenden Mock vor der Ausführung der Warteschlange ab. Der getestete Warteschlangencode stimmt mit dem gebündelten Renderer aus 2.0.594 überein.
- Der Electron-Test bestand auch mit dem gebündelten App-Archiv. Paketversion, UTF-8-Versionshinweise und SHA-512 des Installers sind geprüft. GitHub führt v2.0.595 als öffentliches Release. Installer, Blockmap und Manifest liefern HTTP 200 mit den erwarteten Dateigrößen. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der lokale Update-Hinweis wurde übersprungen, da sein Speicherort außerhalb des beschreibbaren Arbeitsbereichs liegt.

## 2026-11-28 / 2.0.597

- Die globale npm-Installation verwendet Codex CLI 0.166.0. Der stabile npm-Tag führt 0.172.0. Das Upgrade ist für den Hover-Effekt entbehrlich, und die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die CLI-Hilfe und der Abgleich von `main.js`, `preload.js` und `renderer.js` bestätigen die bestehende Anbindung über `exec --json` und `app-server` sowie Modell-, Sandbox- und Konfigurationsoptionen. Änderungen an `exec resume`, MCP-Start und Bedrock erfordern für den CSS-Effekt keine Anpassung. Der Live-Modellabgleich bestätigte alle sechs Modell-IDs. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Syntaxprüfung und fünf gezielte Node-Tests bestanden. Der isolierte Electron-Test bestätigte die Skalierung auf 120 Prozent in beiden Designs, die Rückkehr zur Ausgangsgröße und das Verhalten bei deaktivierter Schaltfläche und reduzierter Bewegung in App oder System.
- Renderer, Stylesheet und Versionshinweise im App-Archiv stimmen mit den Quelldateien überein. Das Veröffentlichungsskript bestätigte die SHA-512-Prüfsumme. Installer, Blockmap und Manifest des öffentlichen Releases 2.0.597 liefern HTTP 200. Der optionale lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.598

- Installiert ist Codex CLI 0.166.0 aus dem globalen npm-Verzeichnis. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die neue Startanimation verwendet den Electron-Renderer. Das CLI-Upgrade ist dafür entbehrlich, und die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die Aufrufe in `main.js`, die IPC-Brücke in `preload.js` und den Modellwähler in `renderer.js` mit der Dokumentation abgeglichen. Die installierte Hilfe bestätigt `exec --json`, `--ephemeral`, Modell-, Sandbox- und Konfigurationsoptionen sowie `app-server`. Änderungen an `exec resume`, MCP-Start und Bedrock betreffen die Startanimation nicht. Der Live-Abgleich bestätigte alle sechs offiziell gelisteten Modell-IDs. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntax und die Tests zu Codex-Start, Modellkatalog und Update-Start bestanden. Der isolierte Electron-Test mit produktivem Logo-Markup, Skript und Stylesheet bestätigte den Aufbau aus 720 Zeichen in Leserichtung, den Editorübergang, Größenänderungen und die Einstellungen für reduzierte Bewegung.
- Zwei bestehende Tests in `tests/electron-diagnostic.cjs` schlugen bei der Prüfung des Diagnose-Launchers fehl. Der gezielte Animationstest lief über denselben Launcher erfolgreich, auch mit dem gebündelten App-Archiv.
- Das Veröffentlichungsskript bestätigte SHA-512. Paketversion und UTF-8-Versionshinweise im App-Archiv sind geprüft. Installer, Blockmap und Update-Manifest des öffentlichen Releases lieferten HTTP 200, und das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.601

- Installiert ist Codex CLI 0.166.0 im globalen npm-Verzeichnis. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die Startanimation läuft im Electron-Renderer und benötigt kein CLI-Upgrade.
- Die Prüfung von `main.js`, `preload.js` und `renderer.js` und der installierten CLI-Hilfe bestätigte die Anbindung über `exec --json` und `app-server` sowie die verwendeten Modell- und Sandbox-Optionen. Änderungen am MCP-Start, an Bedrock und an `exec resume` erfordern für diese Startanimation keine Integrationsänderung. Der Online-Abgleich hat alle sechs Modell-IDs aus dem offiziellen Katalog im Modellwähler gefunden. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und die Tests für Codex-Start, Modellkatalog und Update-Start waren erfolgreich. Die isolierte Electron-Prüfung bestätigte die Streuung in alle vier Quadranten, den Aufbau aus 720 Zeichen, die Übergabe an den Editor und die sofortige Darstellung bei reduzierter Bewegung oder deaktivierter Logoanimation. Der erste Start der Electron-Diagnose endete ohne Ausgabe. Der Renderer-Test lief danach in der isolierten Instanz mit deaktivierter Electron-Sandbox innerhalb der Arbeitsbereich-Sandbox.
- Das veröffentlichte Windows-Update 2.0.601 enthält das geprüfte Startskript und die UTF-8-Versionshinweise. Der SHA-512-Abgleich war erfolgreich. Die öffentliche GitHub-API bestätigte den stabilen Release. Installer, Blockmap und Manifest lieferten HTTP 200 mit den erwarteten Dateigrößen. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.602

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Der Ansichtswechsel verwendet CSS und benötigt kein Upgrade der globalen Installation.
- `main.js`, `preload.js` und `renderer.js` mit der offiziellen Dokumentation abgeglichen. Die installierte CLI-Hilfe bestätigt `exec --json`, die verwendeten Sandbox- und Konfigurationsoptionen sowie `app-server`. Die Neuerungen an interaktiven Befehlen, `exec resume`, MCP-Start und Bedrock erfordern für den Ansichtswechsel keine Änderung an der Codex-Anbindung. Der Live-Abgleich hat alle sechs offiziellen Modell-IDs im Modellwähler gefunden. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und die Tests für Modellabgleich, HTML-Attribute und Größenänderung der Seitenleisten bestanden. Chrome prüfte die Bewegungsabfolge in beiden Richtungen und Designs, gleichbleibende Deckkraft und Breite, schnelle Richtungswechsel, Fokus sowie die Einstellungen für reduzierte Bewegung. Die isolierte Electron-Diagnose endete beim Start ohne Fehlermeldung.
- `Publish-Update.ps1` veröffentlichte v2.0.602 nach erfolgreichem SHA-512-Abgleich. Die gebündelten Ansichten, der Renderer und die UTF-8-Versionshinweise stimmen mit den Quelldateien überein. Die öffentliche GitHub-API bestätigte das stabile Release. Installer, Manifest und Blockmap lieferten HTTP 200 mit den erwarteten Dateigrößen. Der Inhalt des öffentlichen Manifests stimmt mit dem lokalen Manifest überein. Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.603

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die Textmarkierung verwendet CSS und erfordert kein Update der globalen CLI.
- `main.js`, `preload.js` und `renderer.js` mit der offiziellen Dokumentation abgeglichen. Die lokale Hilfe bestätigt `exec --json`, `--ephemeral`, Modell- und Sandbox-Optionen sowie `app-server`. Das Änderungsprotokoll nennt unter anderem neue Terminalbefehle, Änderungen beim MCP-Start sowie bei `exec resume` und eine erweiterte Bedrock-Anmeldung. Für die vorhandene Integration sind bei diesem Patch keine Änderungen erforderlich. Der Live-Abgleich bestätigte alle sechs aktuell dokumentierten Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und die Tests für Codex-Start und Modellabgleich bestanden. Die isolierte Electron-Diagnose endete beim Start ohne Fehlermeldung. Chrome bestätigte die berechneten Auswahlfarben im Chat, Editor, Such- und Umbenennungsfeld sowie in den Einstellungen und im Mini-Chat. Die Hauptansicht wurde im hellen und dunklen Design mit einer abweichenden Akzentfarbe geprüft.
- `Publish-Update.ps1` veröffentlichte v2.0.603 nach dem SHA-512-Abgleich. Styles und Versionshinweise im App-Archiv stimmen bytegenau mit den Quelldateien überein. GitHub bestätigte das öffentliche Release. Installer, Blockmap und Manifest lieferten HTTP 200, und das öffentliche Manifest stimmt bytegenau mit der lokalen Datei überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.604

- Global per npm installiert ist Codex CLI 0.166.0. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die Formatierungsleiste läuft im Renderer. Für diese Änderung ist keine Aktualisierung der globalen CLI erforderlich.
- `main.js`, `preload.js` und `renderer.js` mit der offiziellen Dokumentation abgeglichen. Die lokale CLI-Hilfe bestätigte `exec --json`, die Modell-, Sandbox- und Konfigurationsoptionen sowie `app-server`. Die Änderungen an interaktiven Befehlen, `exec resume`, MCP-Start und Bedrock erfordern für diesen Patch keine Anpassung der Integration. Der Online-Abgleich fand alle sechs aktuell dokumentierten Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und die Tests für Codex-Start und Modellabgleich bestanden. Der isolierte Electron-Test bestätigte mit dem produktiven Markup und den produktiven Styles die Größen, den Fokus ohne Außenlinie und die Bewegung in beiden Designs. Er prüfte auch die Position am Fensterrand, Escape, das Einfügen und Entfernen von Links sowie die Einstellung für reduzierte Bewegung.
- `Publish-Update.ps1` veröffentlichte v2.0.604 nach dem SHA-512-Abgleich. Renderer, Stylesheet und Versionshinweise stimmen mit dem App-Archiv überein. Die öffentliche GitHub-API bestätigte das stabile Release. Installer, Blockmap und Manifest lieferten HTTP 200 mit den erwarteten Dateigrößen. Das öffentliche Manifest stimmt bytegenau mit der lokalen Datei überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.605

- Global per npm installiert ist Codex CLI 0.166.0. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Editor-Typografie benötigt kein CLI-Upgrade.
- Die lokale CLI-Hilfe bestätigte die in main.js, preload.js und renderer.js verwendete Anbindung mit exec --json, Modell-, Sandbox- und Konfigurationsargumenten sowie app-server. Neuerungen bei interaktiven Befehlen, exec resume, MCP-Start und Bedrock erfordern für die Editor-Typografie keine Anpassung. Der Live-Abgleich bestätigte die sechs dokumentierten Codex-Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und Tests für Editor-Vorschläge, Codex-Start und Modellabgleich bestanden. Die Electron-Diagnose beendete sich beim Start mit Fehlercode 1 ohne Fehlermeldung. Ein isolierter Chrome-Test mit dem produktiven Markup, Stylesheet und den Einstellungen bestätigte die gebündelte Schrift, passende Metriken für Code und Zeilennummern im hellen und dunklen Design, die Migration der alten Standardwerte und das Speichern angepasster Größen.

- Der Windows-Installer wurde mit SHA-512 geprüft und als v2.0.605 auf GitHub veröffentlicht. App-Archiv, gebündelte Schriftdatei und Versionshinweise stimmen bytegenau mit den Quelldateien überein. Alle drei öffentlichen Release-Dateien lieferten HTTP 200. Das öffentliche Manifest stimmt bytegenau mit dem Build überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.606

- Codex CLI 0.166.0 ist global per npm installiert. npm führt 0.172.0 als stabile Version. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Der Mauszeiger verwendet die vorhandene Profil-Anbindung.
- Der Abgleich mit der offiziellen Dokumentation und der installierten CLI-Hilfe bestätigte die verwendeten Schnittstellen in `main.js`, `preload.js` und `renderer.js`. Änderungen an interaktiven Befehlen, MCP-Start und `exec resume` betreffen die Darstellung im Renderer nicht. Der Live-Abgleich fand alle sechs dokumentierten Codex-Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und vier Tests zu Profil, Codex-Start, HTML-Attributen und Modellabgleich bestanden. Electron beendete die isolierte Diagnose beim Start mit Fehlercode 1 ohne Meldung. Chrome bestätigte in 30 Prüfungen beide Designs, die Zeigerrichtung an allen vier Seiten, das Namensschild am Fensterrand und die Bedienung von Textfeld und Schaltflächen. Die lokale Profilprüfung bestätigte den Anzeigenamen Julian.
- Publish-Update.ps1 veröffentlichte v2.0.606 nach dem SHA-512-Abgleich. Renderer, Markup, Stylesheet und Versionshinweise stimmen bytegenau mit dem App-Archiv überein. Die öffentliche GitHub-API bestätigte den stabilen Release. Installer, Blockmap und Manifest lieferten HTTP 200 mit den erwarteten Dateigrößen. Das öffentliche Manifest stimmt bytegenau mit dem Build überein. Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.607

- Codex CLI 0.166.0 ist global per npm installiert. npm und das offizielle Änderungsprotokoll führen 0.172.0 als stabile Version. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die installierte CLI unterstützt die verwendeten exec-Optionen für JSON, Modell, Sandbox und Konfiguration.
- Die vorhandene Anbindung in main.js und preload.js liefert Prozentwerte und Rücksetzzeiten aus account/rateLimits/read an den Renderer. Eine Live-Abfrage über die installierte CLI lieferte zwei Zeitfenster mit numerischen Werten. Der Ring verwendet das kleinere Restkontingent. Die Änderungen in 0.172.0 für interaktive Befehle, MCP, Bedrock und exec resume erfordern hier keine Integrationsänderung. Der Live-Abgleich fand alle sechs dokumentierten Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) [App-Server](https://learn.chatgpt.com/docs/app-server#6-rate-limits-chatgpt) [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Syntax- und UTF-8-Prüfung sowie vier Regressionstests bestanden. Die isolierte Electron-Diagnose beendete sich beim Start mit Fehlercode 1 ohne Meldung. Chrome prüfte das produktive Markup und die Renderer-Funktionen in 17 Prüfungen, darunter beide Designs, leere und ausgeschöpfte Kontingente, Fokus, Escape, Klick außerhalb und reduzierte Bewegung.
- Publish-Update.ps1 veröffentlichte v2.0.607 nach erfolgreichem SHA-512-Abgleich. HTML, Renderer und Versionshinweise stimmen bytegenau mit dem App-Archiv überein. Das stabile Release und alle drei Dateien sind öffentlich erreichbar. Das öffentliche Manifest stimmt bytegenau mit der lokalen Datei überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.608

- Lokal ist Codex CLI 0.166.0 global per npm installiert. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Versionsänderungen für interaktive Befehle, Bedrock und `exec resume` erfordern für diese Änderungen im Renderer keine Anpassung. Die verwendeten Optionen und Schnittstellen in `main.js`, `preload.js` und `renderer.js` wurden mit der lokalen Hilfe für `exec` und `app-server` abgeglichen. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der Live-Abgleich fand alle sechs offiziellen Modell-IDs im Modellwähler. Der Regressionstest für den Modellabgleich und die Syntaxprüfungen bestanden. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Chrome prüfte mit produktivem Renderer und simulierter Electron-Schnittstelle die Eingabe in beiden Designs, Scrollen, Tabwechsel, Syntaxfarben, Dateivorschläge, den Mauszeiger und den Codex-Übergang einschließlich reduzierter Bewegung. Zwölf schnelle Eingaben führten jeweils zu einem Syntax-Durchlauf. Die Editorprüfungen für Vorschläge, HTML-Korrekturen, Minimap und Zeilenanimation bestanden. Die separate Prompt-Warteschlangenprüfung meldete im unveränderten Warteschlangen-Code 0 statt 29 Durchläufe. Die isolierte Electron-Diagnose endete beim Start mit Fehlercode 1 ohne Meldung.
- Drei ältere Einzeltests zur Prompt-Warteschlange und zur Minimap zeigten mit den gebündelten Quelldateien aus 2.0.607 dieselben Fehler wie mit 2.0.608.
- Publish-Update.ps1 veröffentlichte 2.0.608 mit SHA-512-Abgleich. HTML, Renderer und Versionshinweise stimmen bytegenau mit dem App-Archiv überein. Die öffentliche API bestätigte den stabilen Release. Installer, Blockmap und Manifest lieferten HTTP 200. Das öffentliche Manifest enthält die geprüfte SHA-512-Prüfsumme. Der lokale Update-Hinweis liegt außerhalb des beschreibbaren Arbeitsbereichs und wurde übersprungen.

## 2026-11-28 / 2.0.609

- Global per npm installiert ist Codex CLI 0.166.0. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Änderungen an Terminalbefehlen, verzögertem MCP-Start, Bedrock und `exec resume` erfordern für Startbildschirm und Mauszeiger keine Änderung an `main.js`, `preload.js` oder an den Codex-Aufrufen im Renderer. Die installierte CLI-Hilfe und die Tests für Codex-Start und IPC-Argumente bestätigten `exec --json`, Sandbox-Optionen, `--ephemeral` und `app-server`. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der Live-Modellabgleich bestätigte alle sechs aktuell dokumentierten Modell-IDs im Modellwähler. Syntax-, UTF-8- und Modelltests bestanden. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Chrome prüfte mit produktivem Renderer und simulierter Electron-Schnittstelle die Einblendung des vollständigen R, die Freigabe des Editors, den blauen Pfeil beim Klicken und Schreiben, die Drehung an der Eingabekarte, das Profilnamensschild, Dateivorschläge und Formatleiste. Die Prüfung lief im hellen und dunklen Design mit und ohne reduzierte Bewegung. Zwei Minimap-Tests, der Warteschlangentest und der Migrationstest zeigen dieselben Fehler wie mit den Quelldateien aus dem Installer 2.0.608.
- Die isolierte Electron-Prüfung der Oberfläche war nach einem erneuten Start erfolgreich. Auch die separat über Electron gestartete Skizzenprüfung bestand. Zwei bestehende Einzeltests der Diagnose-Startfunktion schlagen weiterhin fehl. Die geänderten App-Dateien stimmen bytegenau mit dem Build-Archiv überein.
- Publish-Update.ps1 veröffentlichte v2.0.609 nach dem SHA-512-Abgleich. Der Installer, die Blockmap und das Manifest antworteten öffentlich mit HTTP 206. Das separat heruntergeladene Manifest ist bytegleich mit der lokalen Datei. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.610

- Global per npm installiert ist Codex CLI 0.166.0. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die lokale Hilfe bestätigte die in `main.js` und `preload.js` verwendeten Aufrufe für `exec --json`, Modell, Sandbox, Konfiguration, `--ephemeral` und `app-server`. Die Änderungen für Terminalbefehle, MCP-Start und Bedrock betreffen die Anzeige des Profilnamens im Renderer nicht. Die globale npm-Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Alle sechs offiziell dokumentierten Codex-Modell-IDs sind im Modellwähler vorhanden. Syntaxprüfung und Tests für Profil, Codex-Start und Modellabgleich bestanden. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Chrome prüfte mit produktivem Markup, CSS und Zeigerlogik das Schild bei Editor-Eingabe und Textauswahl in beiden Designs, die Drehung an der Codex-Eingabekarte, den Ziehgriff und den Fensterrand. Eine Pixelprüfung bestätigte die Darstellung über einem modalen Dialog. Die isolierte Electron-Diagnose endete beim Start zweimal mit Fehlercode 1 ohne Fehlermeldung.
- `Publish-Update.ps1` veröffentlichte v2.0.610 nach dem SHA-512-Abgleich. HTML, CSS, Renderer und Versionshinweise stimmen bytegenau mit dem App-Archiv überein. Der öffentliche Installer und die Blockmap lieferten HTTP 206, das Manifest HTTP 200. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.611

- Global per npm installiert ist Codex CLI 0.166.0. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Prüfung von `main.js`, `preload.js` und `renderer.js` sowie der lokalen CLI-Hilfe ergab für die Logoänderung keinen Anpassungsbedarf an CLI-Argumenten, Konfiguration oder App-Server-Anbindung. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der Live-Abgleich bestätigte alle sechs dokumentierten Modell-IDs im Modellwähler. Die Tests für Codex-Start und Modellabgleich bestanden. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Logoquelle stimmt bytegenau mit der PNG aus dem Downloads-Ordner überein. Das Windows-Symbol enthält neun Größen von 16 bis 256 Pixeln. Die Darstellung wurde mit Windows-Zeichenfunktionen in vier Größen geprüft. Der Electron-Start zur Symbolerstellung endete mit Exitcode 1 ohne Ausgabe. Die Symbole wurden mit Windows-Zeichenfunktionen erzeugt.
- App und Setup enthalten dasselbe neue Symbol. Die aus beiden EXE-Dateien extrahierten Symbole sind bytegleich. PNGs, ICO und Versionshinweise im App-Archiv stimmen mit den Quelldateien überein. `Publish-Update.ps1` veröffentlichte v2.0.611 nach SHA-512-Abgleich. Das öffentliche Setup und die Blockmap lieferten HTTP 206. Das Manifest lieferte HTTP 200 und stimmt bytegenau mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.612

- Lokal ist Codex CLI 0.166.0 global per npm installiert, der stabile npm-Stand ist 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Release-Änderungen zu interaktiven Befehlen, MCP und Bedrock erfordern für die Schriftgröße keine Anpassung der Integration. Die Prüfung von `main.js`, `preload.js` und `renderer.js` sowie der installierten CLI-Hilfe bestätigte die verwendeten Optionen für JSON-Ausgabe, Modell, Sandbox, Konfiguration und den App-Server-Aufruf. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der Live-Abgleich bestätigte alle sechs offiziell dokumentierten Modell-IDs im Modellwähler. Die Tests für Modellabgleich, Codex-Start und Updates sowie die Syntax- und UTF-8-Prüfung bestanden. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Chrome prüfte die tatsächlichen Stylesheets, das Markup und die Fortschrittsdarstellung des Renderers bei 360 und 900 Pixel Fensterbreite im hellen und dunklen Design. Die Zeile ist 14 Pixel groß und passt in beiden Fensterbreiten.
- `Publish-Update.ps1` veröffentlichte v2.0.612 nach dem SHA-512-Abgleich. Stylesheet und Versionshinweise stimmen bytegenau mit dem App-Archiv überein. Installer und Blockmap lieferten öffentlich HTTP 206. Das öffentlich heruntergeladene Manifest ist bytegleich mit der lokalen Datei. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.615

- Lokal ist Codex CLI 0.166.0 global per npm installiert. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Prüfung von `main.js`, `preload.js`, `renderer.js` und der installierten CLI-Hilfe bestätigte die verwendeten Aufrufe für JSON-Ausgabe, Sandbox, Konfiguration und App-Server. Die Neuerungen an interaktiven Befehlen, MCP und Bedrock erfordern für die größere Statuszeile keine Integrationsänderung. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der aktuelle Online-Abgleich bestätigte alle sechs offiziell dokumentierten Modell-IDs im Modellwähler. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die isolierte Electron-Diagnose bestätigte 18 Pixel Schriftgröße und eine vollständig sichtbare Statuszeile bei 360 und 900 Pixel Fensterbreite im hellen und dunklen Design. Die Syntaxprüfung, die UTF-8-Prüfung der Versionshinweise und alle vier Update-Tests bestanden.
- `Publish-Update.ps1` veröffentlichte v2.0.615 nach dem SHA-512-Abgleich. Stylesheet und Versionshinweise im App-Archiv stimmen bytegenau mit den Quelldateien überein. GitHub bestätigte den öffentlichen Release. Installer, Update-Manifest und Blockmap lieferten bei einem Teilabruf jeweils HTTP 206. Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.


## 2026-11-28 / 2.0.616

- Lokal ist Codex CLI 0.166.0 global per npm installiert. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Prüfung von `main.js`, `preload.js`, `renderer.js` und der lokalen CLI-Hilfe bestätigte die verwendeten Optionen für JSON-Ausgabe, Modell, Sandbox, Konfiguration und App-Server. Die Neuerungen für interaktive Befehle, MCP und Bedrock erfordern für die Zeigeränderung keine Integrationsänderung. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der aktuelle Online-Abgleich bestätigte alle sechs offiziell dokumentierten Modell-IDs im Modellwähler. Die Renderer-Syntax, UTF-8-Versionshinweise und vier Einzeltests für Profil, Codex-Start, HTML und Modellabgleich bestanden. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die isolierte Electron-Diagnose endete beim Start mit Fehlercode 1 ohne Fehlermeldung. Chrome bestätigte anhand des App-Markups und der produktiven Stylesheets die normalen Zeigerregeln für Oberfläche, Texteingabe, Modellschaltfläche und Fensterteiler sowie die Entfernung des Namensschilds.
- Publish-Update.ps1 veröffentlichte v2.0.616 nach dem SHA-512-Abgleich. HTML, CSS, Renderer und Versionshinweise stimmen bytegenau mit dem App-Archiv überein. Installer, Manifest und Blockmap lieferten bei öffentlichen Teilabrufen jeweils HTTP 206. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.


## 2026-11-28 / 2.0.617

- Codex CLI ist lokal als npm-Paket 0.166.0 installiert. Das stabile npm-Tag `latest` und das offizielle Änderungsprotokoll weisen 0.172.0 aus.
- Geprüft wurden das [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), die [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), die [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und der [Modellkatalog](https://learn.chatgpt.com/docs/models). Der aktuelle Online-Abgleich bestätigte alle sechs Modell-IDs im Renderer. Die Neuerungen für die TUI, optionale MCP-Server und die Bedrock-Einrichtung erfordern für diese CSS-Änderung keine Anpassung der Codex-Integration.
- Die CLI-Hilfe für `exec` und `app-server` sowie die Node-Syntaxprüfungen für `main.js`, `preload.js` und `renderer.js` waren erfolgreich. Die App verwendet `exec --json` mit explizitem Sandbox-Modus und Denkstufe sowie `app-server` für die Kontoabfrage.
- Chrome bestätigte den zusätzlichen Platz von acht Pixeln oberhalb der Beschriftung bei zwei Kartenbreiten, im hellen und dunklen Design sowie bei geöffneter und geschlossener Modellliste. Der isolierte Electron-Test endete beim Start mit Exitcode 1.
- Publish-Update.ps1 veröffentlichte v2.0.617 nach dem SHA-512-Abgleich. HTML und Versionshinweise im App-Archiv stimmen bytegenau mit den Quelldateien überein. Die öffentliche GitHub-API bestätigte den Release. Installer und Blockmap lieferten HTTP 206. Das öffentliche Manifest ist bytegleich mit der lokalen Datei. Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.618

- Codex CLI ist lokal als npm-Paket 0.166.0 installiert. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die Prüfung von `main.js`, `preload.js` und `renderer.js` bestätigte die verwendeten Aufrufe für `exec --json`, Sandbox, Modell, Denkstufe und `app-server` anhand der offiziellen Dokumentation und der lokalen CLI-Hilfe. Die Neuerungen für Terminalbedienung, MCP-Start, Bedrock und `exec resume` erfordern für die Darstellung des Eingabefelds keine Anpassung der Integration. Der Online-Abgleich fand alle sechs offiziellen Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und die Tests für Codex-Start und Modellabgleich bestanden. Die isolierte Electron-Diagnose bestätigte mit dem produktiven HTML und CSS die durchgehende Eingabefläche, Fokus, Texteingabe, Platzhalter und Position der Bedienelemente im hellen und dunklen Design bei 310 und 460 Pixel Seitenleistenbreite.

- Publish-Update.ps1 veröffentlichte v2.0.618 nach dem SHA-512-Abgleich. Stylesheet und Versionshinweise stimmen bytegenau mit dem App-Archiv überein. GitHub bestätigte das stabile Release. Installer, Blockmap und Manifest lieferten bei öffentlichen Teilabrufen HTTP 206 mit den erwarteten Dateigrößen. Das öffentlich heruntergeladene Manifest entspricht bytegenau dem lokalen Build. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.
## 2026-11-28 / 2.0.620

- Lokal installiert ist Codex CLI 0.166.0 über npm. Das stabile npm-Tag `latest` und das offizielle Änderungsprotokoll weisen 0.172.0 aus. Die Optimierung betrifft die lokale Eingabe im Renderer und erfordert kein CLI-Upgrade.
- Geprüft wurden das [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog), die [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli), die [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) und der [Modellkatalog](https://learn.chatgpt.com/docs/models). Änderungen an TUI und Code Mode betreffen den Eingabepfad in Replace Studio nicht. Der Online-Abgleich hat alle sechs offiziell gelisteten Modell-IDs in der vorgegebenen Auswahl gefunden. Die Modellliste aus 2.0.619 und gespeicherte Modellauswahlen bleiben erhalten.
- Die Integration in `main.js`, `preload.js` und `renderer.js` verwendet weiterhin `exec --json` mit explizitem Sandbox-Modus und Reasoning-Stufe sowie `app-server` zur Kontoabfrage. Lokale CLI-Hilfe und der CLI-Starttest waren erfolgreich.
- Node-Syntaxprüfung und isolierte Prüfungen in Electron sowie Chrome waren erfolgreich. Geprüft wurden schnelle native Eingaben in einem langen Entwurf in beiden Designs, der Senden-Status, die gebündelten Dateivorschläge, Pfeiltasten, Tab und Enter, formatierter Text, der Entwurfswechsel und simulierte IME-Ereignisse.
- Windows-Patch mit SHA-512-Abgleich veröffentlicht. Die öffentliche GitHub-API listet den regulären Release mit drei Dateien. Installer, Update-Manifest und Blockmap lieferten jeweils HTTP 200. Der lokale Update-Hinweis wurde wegen der Schreibbeschränkung für AppData übersprungen.

## 2026-11-28 / 2.0.621

- Lokal ist Codex CLI 0.166.0 über npm installiert. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die Änderungen am Eingabefeld und Arbeitsbereich erfordern kein CLI-Upgrade.
- Geprüft wurden die Aufrufe für `exec --json`, Sandbox, Modell und Denkstufe sowie `app-server` zur Kontoabfrage in `main.js`, `preload.js` und `renderer.js`. Die Neuerungen an TUI, MCP-Start und `exec resume` erfordern dafür keine Anpassung. Der aktuelle Modellabgleich fand alle sechs offiziellen Modell-IDs im bestehenden Wähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung, CLI-Starttest und Modellprüfung bestanden. Isoliertes Electron bestätigte den direkten Start, die entfernten Einstellungen, beide Designs, die überlappende Animation mit Richtungswechsel, Suchergebnisse und Fokus, reduzierte Bewegung, formatierte Dateivorschläge, IME und gebündelte Eingaben. 80 native Zeichen kamen vollständig in einem Entwurf mit über 9.000 Zeichen an.
- Die älteren Tests `prompt-regression.cjs` und `rename-migration.cjs` schlagen auch mit den Quelldateien aus dem Archiv von 2.0.620 fehl.
- Der Windows-Patch wurde mit SHA-512-Abgleich veröffentlicht. Die öffentliche GitHub-API bestätigte den stabilen Release und die Größen aller drei Dateien. Installer, Update-Manifest und Blockmap lieferten bei Teilabrufen jeweils HTTP 206. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.


## 2026-11-28 / 2.0.622

- Lokal ist Codex CLI 0.166.0 global über npm installiert. Das stabile npm-Tag und das Änderungsprotokoll führen 0.172.0. Für den Klickzustand des Nutzungssymbols genügt eine CSS-Änderung. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die Prüfung von Änderungsprotokoll, CLI-Dokumentation, Konfigurationsreferenz und lokaler CLI-Hilfe bestätigte die Aufrufe für JSON, Sandbox und Denkstufe. Die App liest das Kontingent über `account/rateLimits/read` in `main.js` und reicht die Daten über `preload.js` an `renderer.js` weiter. Änderungen an der TUI, beim MCP-Start und bei der Bedrock-Anmeldung erfordern für diese Darstellung keine Anpassung. Der aktuelle Modellabgleich fand alle sechs offiziellen IDs im Wähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und Tests für HTML, Codex-Start und Modellabgleich bestanden. Die isolierte Electron-Diagnose brach mit Exitcode 1 ohne Fehlermeldung ab. Chrome bestätigte mit dem produktiven Markup, CSS und den vorhandenen Öffnungsfunktionen den transparenten Hintergrund bei geöffneten Limits und den Hover-Hintergrund nach dem Schließen im hellen und dunklen Design.
- Publish-Update.ps1 veröffentlichte v2.0.622 nach dem SHA-512-Abgleich. HTML und Versionshinweise stimmen bytegenau mit dem App-Archiv überein. Die öffentliche GitHub-API bestätigte das Release und die Dateien. Installer, Manifest und Blockmap lieferten jeweils HTTP 206. Der lokale Update-Hinweis wurde wegen des Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.623

- Die lokal global per npm installierte Codex CLI meldet 0.166.0. Der aktuelle stabile npm-Stand ist 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Änderung an der Fortschrittsanzeige ist unabhängig von der CLI-Version.
- Geprüft wurden die Aufrufe für `exec --json`, Sandbox, Denkstufe und `app-server` in `main.js`, `preload.js` und `renderer.js` sowie die Hilfe der installierten CLI. Die Neuerungen für Terminalbedienung, MCP, Bedrock und `exec resume` sowie die Einstellung `code_mode_host_grpc` betreffen diese Aufrufe zur Fortschrittsanzeige nicht. Der aktuelle Online-Abgleich bestätigte alle sechs offiziell gelisteten Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung, vier Update-Tests sowie die Tests für CLI-Start, Modellabgleich und HTML bestanden. Isolierte Prüfungen in Electron und Chrome bestätigten die sichtbare Zeile vor und während der Suche, die Werte beim Download und die Meldungen nach Abschluss im hellen und dunklen Design.
- `Publish-Update.ps1` veröffentlichte v2.0.623 nach SHA-512-Abgleich. Renderer und Versionshinweise stimmen bytegenau mit dem App-Archiv überein. Alle drei Dateien lieferten bei öffentlichen Teilabrufen HTTP 206. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.625

- Lokal ist Codex CLI 0.166.0 global per npm installiert. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Für die Textänderung ist kein CLI-Upgrade erforderlich.
- Die Prüfung von main.js, preload.js und renderer.js sowie der lokalen CLI-Hilfe bestätigte die bestehenden Aufrufe für exec mit JSON, Sandbox und Denkstufe sowie app-server zur Kontoabfrage. Änderungen an der TUI, MCP und exec resume erfordern für den Statustext keine Anpassung. Der Online-Modellabgleich bestätigte alle sechs offiziellen IDs. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und Tests für CLI-Start, HTML und Modellabgleich bestanden. Die isolierte Electron-Diagnose brach beim Start mit Exitcode 1 ohne Fehlermeldung ab. Ein Node-Test mit den produktiven Renderer-Funktionen bestätigte den angezeigten Statustext im Lese- und Schreibmodus und den dazu passenden UTF-8-Versionshinweis.
- Der Windows-Patch wurde nach SHA-512-Abgleich veröffentlicht. Die öffentliche GitHub-API bestätigte den regulären Release mit allen drei Dateien. Installer und Blockmap lieferten bei Teilabrufen HTTP 206, das Update-Manifest HTTP 200. Das öffentliche Manifest und die im App-Archiv enthaltenen Quelldateien stimmen bytegenau mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.629

- Codex CLI 0.166.0 ist global über npm installiert. Das stabile npm-Tag `latest` und das Änderungsprotokoll führen 0.172.0. Der globale npm-Installationspfad liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Entfernung der Aktion unter gesendeten Nachrichten benötigt keine Änderung der CLI.
- Die Befehle für `exec --json`, Modell, Sandbox und Denkstufe in `main.js` und ihre Anbindung über `preload.js` und `renderer.js` wurden mit der CLI-Dokumentation, der Konfigurationsreferenz und der Hilfe der installierten CLI abgeglichen. Die Kontoabfrage nutzt weiterhin `app-server`. Die Änderungen an der TUI und `exec resume` erfordern für diese Chataktion keine Anpassung. Der aktuelle Online-Modellabgleich hat alle sechs offiziellen Modell-IDs im Modellwähler gefunden. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung und Tests für Chatverlauf, Anhänge, HTML und CLI-Start bestanden. Ein gezielter Test der produktiven Nachrichtenfunktion bestätigte, dass gespeicherter Text, die Formatierung und Bildanhänge weiterhin gerendert werden und die Schaltfläche fehlt.
- `Publish-Update.ps1` veröffentlichte v2.0.629 nach SHA-512-Abgleich. Renderer, HTML und Versionshinweise stimmen bytegenau mit dem App-Archiv überein. Die drei Dateien waren öffentlich verfügbar und das öffentliche Manifest entspricht dem lokalen Build. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.


## 2026-11-28 / 2.0.635

- Lokal ist Codex CLI 0.166.0 global über npm installiert. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Das globale npm-Verzeichnis liegt außerhalb des beschreibbaren Arbeitsbereichs. Der Hover-Effekt benötigt keine Änderung an der CLI.
- Die CLI-Hilfe und die offizielle Dokumentation bestätigen die Aufrufe für JSON-Ausgabe, Sandbox und Modellauswahl sowie die Konfiguration von Denkstufe und Schnellmodus. `main.js` startet `exec` und nutzt `app-server` für Kontoabfragen. `preload.js` vermittelt die IPC-Aufrufe an `renderer.js`. Die Änderungen an Terminalbedienung, MCP-Start, Bedrock und `exec resume` erfordern für diese Stellen keine Anpassung. Der Online-Modellabgleich bestätigte alle sechs offiziellen IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Tests für HTML, Codex-Start und Modellabgleich bestanden. Die isolierte Electron-Diagnose konnte den Zeigerwechsel im ausgeblendeten Fenster nicht zuverlässig simulieren. Ein separater Headless-Chrome-Test mit dem produktiven CSS bestätigte fünf Prozent Vergrößerung, volle Deckkraft, Rückkehr zur Ausgangsgröße, unveränderte normale Links und das Abschalten des Übergangs bei reduzierter Bewegung.

- Publish-Update.ps1 hat v2.0.635 nach SHA-512-Abgleich veröffentlicht. HTML, Versionshinweise und Versionsverlauf entsprechen im App-Archiv den Quelldateien. Installer und Blockmap lieferten öffentlich HTTP 206, das Manifest HTTP 200. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.636

- Lokal ist Codex CLI 0.166.0 global über npm installiert. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die CSS-Animation benötigt kein CLI-Upgrade.
- CLI-Hilfe, Dokumentation und Konfigurationsreferenz wurden mit den Aufrufen für `exec --json`, Sandbox, Modell, Denkstufe und Schnellmodus in `main.js` sowie mit der IPC-Anbindung in `preload.js` und `renderer.js` abgeglichen. Die Kontoabfrage nutzt `app-server`. Terminal-Neuerungen, die Sandbox-Korrekturen für `exec resume` und die Einstellung `code_mode_host_grpc` erfordern für diesen Patch keine Anpassung. Der aktuelle Online-Abgleich bestätigte alle sechs offiziellen IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und die Tests für HTML, CLI-Start, Modellabgleich und Chatverlauf bestanden. Headless Chrome bestätigte mit den produktiven Renderer-Funktionen und CSS-Regeln den Hover am Rand der Klickfläche, die Skalierung auf 105 Prozent bei voller Deckkraft, die unveränderte Position des nachfolgenden Textes, den Rückübergang und das Öffnen des Links. Auch lange umgebrochene URLs, normale Links und reduzierte Bewegung wurden geprüft.
- `Publish-Update.ps1` veröffentlichte v2.0.636 nach dem SHA-512-Abgleich. HTML, Renderer, Versionshinweise und Versionsverlauf stimmen bytegenau mit dem App-Archiv überein. Installer und Blockmap lieferten öffentlich HTTP 206, das Manifest HTTP 200. Das öffentliche Manifest stimmt bytegenau mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-28 / 2.0.638

- Codex CLI 0.166.0 ist global per npm installiert. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Der CSS-Patch benötigt kein CLI-Upgrade. Der globale Installationspfad liegt außerhalb des beschreibbaren Arbeitsbereichs.
- Die Aufrufe für `exec --json`, Sandbox, Modellauswahl, Denkstufe und Schnellmodus sowie die Kontoabfrage über `app-server` wurden in `main.js`, `preload.js` und `renderer.js` mit der Dokumentation und der Hilfe der installierten CLI abgeglichen. Terminal-Neuerungen, Bedrock-Anmeldung und die Abkündigung von `code_mode_host_grpc` betreffen diese Aufrufe nicht. Der aktuelle Modellabgleich bestätigte alle sechs offiziellen IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und die Tests für HTML, CLI-Start, Modellabgleich und Chatverlauf bestanden. Die isolierte Electron-Diagnose endete beim Start mit Exitcode 1 ohne Fehlermeldung. Headless Chrome bestätigte mit den produktiven CSS-Regeln die Deckkraft von 75 Prozent beim Hover am Rand der Klickfläche, die unveränderte Geometrie, die Rückkehr zur vollen Deckkraft und das Abschalten des Übergangs bei reduzierter Bewegung.
- `Publish-Update.ps1` veröffentlichte v2.0.638 nach dem SHA-512-Abgleich. Die öffentliche GitHub-API bestätigte alle drei Dateien. Installer und Blockmap lieferten bei Teilabrufen HTTP 206, das Update-Manifest HTTP 200. Das veröffentlichte Manifest entspricht bytegenau der lokalen Datei. HTML, Versionshinweise und Versionsverlauf stimmen mit dem App-Archiv überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-11-29 / 2.0.640

- Global per npm installiert ist Codex CLI 0.166.0, der stabile npm-Tag führt 0.172.0. Die Änderungen an Terminalnavigation, MCP-Bedienung und Bedrock erfordern für diese Funktion kein Upgrade. Der Live-Abgleich bestätigte alle sechs offiziellen Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die installierte CLI und die offizielle Dokumentation wurden mit den bestehenden Argumenten für Modell, Denkaufwand, Sandbox, JSON und Bilder in `main.js` abgeglichen. `preload.js` vermittelt den Aufruf. `renderer.js` speichert die Stufe von Limitexpress und ermittelt beim Ausführen Modell und Denkaufwand. [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellwahl](https://developers.openai.com/api/docs/guides/model-selection)
- Syntaxprüfung und Regressionstests für Modellkatalog, Codex-Start, Befehlswarteschlange und Bildargumente bestanden. Die isolierte Electron-Diagnose endete mit Exitcode 1 ohne Fehlermeldung. Headless Chrome bestätigte mit dem produktiven Modellmenü den Standardwert Mittel, die gespeicherte Auswahl je Modus und die Modellwahl bei Texten, Bildern und mehreren Dateien.

- Die Modellliste des installierten Codex-App-Servers bestätigte die verwendeten Modell- und Denkstufenkombinationen. Alle vier Modelle akzeptieren Bilder. Bei GPT-6 Luna ist „low“ die niedrigste dort angebotene Denkstufe.
- `Publish-Update.ps1` veröffentlichte v2.0.640 nach SHA-512-Abgleich. Release-Seite und Manifest lieferten HTTP 200, Installer und Blockmap lieferten HTTP 206 bei Teilabrufen. Das öffentliche Manifest entspricht bytegenau dem lokalen Build. Renderer und Versionshinweise im App-Archiv stimmen mit den Quelldateien überein. Der lokale Update-Hinweis wurde übersprungen, da er außerhalb des beschreibbaren Arbeitsbereichs liegt.


## 2026-11-29 / 2.0.642

- Installiert ist Codex CLI 0.166.0 aus der globalen npm-Installation. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.172.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Für die CSS-Änderung ist kein CLI-Upgrade erforderlich.
- Geprüft wurden die Aufrufe für Modell, Denkaufwand, Sandbox, Bilder und JSON in main.js, die IPC-Weitergabe in preload.js und die Modellwahl in renderer.js. Die installierte CLI-Hilfe bestätigte die Parameter und den App-Server-Einstieg. Änderungen an Terminalnavigation, exec resume und der Abkündigung von code_mode_host_grpc betreffen diese Aufrufe nicht. Der Live-Abgleich fand alle sechs offiziellen Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Node-Syntaxprüfung sowie die Tests für HTML, CLI-Start und Modellabgleich bestanden. Im Chrome-Test mit den Menüregeln aus dem Produktionscode änderten Überfahren und Auswählen weder die Farbe noch die Stärke der Schrift.
- Der Farbvergleich in Chrome bestätigte im dunklen Design das hellere Grau und im hellen Design den stärkeren Kontrast. Alle drei Beschriftungen hatten jeweils dieselbe Farbe.
- Publish-Update.ps1 veröffentlichte v2.0.642 nach dem SHA-512-Abgleich. Die öffentliche Release-Seite zeigte die aktuellen Versionshinweise. Installer und Blockmap lieferten HTTP 206, das öffentliche Manifest entspricht bytegenau der lokalen Datei. HTML, Versionshinweise und Versionsverlauf stimmen mit dem App-Archiv überein. Der lokale Update-Hinweis liegt außerhalb des beschreibbaren Arbeitsbereichs und wurde übersprungen.

## 2026-11-30 / 2.0.644

- Installiert ist Codex CLI 0.166.0 aus der globalen npm-Installation. Die stabile npm-Version ist 0.172.0. Die global installierte CLI liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Änderung der Schrift im Chatkopf erfordert kein CLI-Upgrade.
- Die OpenAI-Dokumentation und die installierte CLI-Hilfe wurden mit dem Aufruf von exec und app-server in main.js, der IPC-Weitergabe in preload.js und der Übergabe von Modell, Denkstufe und Bildern in renderer.js abgeglichen. Die neuen CLI-Versionen erfordern für diesen CSS-Patch keine Integrationsänderung. Der Live-Abgleich bestätigte alle sechs offiziellen Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Syntaxprüfungen für main.js, preload.js und renderer.js sowie die Tests für HTML-Attribute, CLI-Start und Modellabgleich bestanden. Der Vergleich mit dem App-Archiv von 2.0.643 bestätigte die Änderung von 12 auf 14 Pixel, von Gewicht 500 auf 400 und zu Segoe UI.
- Das App-Archiv von 2.0.644 enthält das aktuelle HTML, die Versionshinweise und den Versionsverlauf bytegenau. Publish-Update.ps1 veröffentlichte den Windows-Installer nach dem SHA-512-Abgleich. Alle drei Dateien sind öffentlich erreichbar. Installer und Blockmap lieferten bei Teilabrufen HTTP 206, das öffentliche Update-Manifest lieferte HTTP 200 und entspricht bytegenau der lokalen Datei. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-12-04 / 2.0.645

- Die globale npm-Installation meldet Codex CLI 0.166.0. Das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.174.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Beide Änderungen betreffen die Oberfläche und verwenden die vorhandene CLI-Schnittstelle.
- Die Hilfe der installierten CLI und die offizielle Dokumentation wurden mit `exec --json`, den Optionen für Sandbox, Modell und Denkstufe und der Kontoabfrage über `app-server` in `main.js` sowie der IPC-Weitergabe in `preload.js` und `renderer.js` abgeglichen. Die neuen Cloud-Befehle, TUI-Einstellungen und Änderungen an Freigaben erfordern für die Statusanzeige und die Animation keine Anpassung. Der aktuelle Online-Abgleich fand alle sechs offiziellen Modell-IDs im Modellwähler. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/cli/reference) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Syntaxprüfungen, die Tests für CLI-Start und HTML-Attribute sowie ein gezielter Test der Statusverzögerung waren erfolgreich. Der Test bestätigte, dass bei Ablauf der drei Sekunden der aktuelle Status angezeigt wird und beendete Anfragen keine Statusanzeige erhalten. Der Vergleich mit dem App-Archiv von 2.0.644 bestätigte beide Änderungen und die CSS-Prüfung bestätigte den Übergang sowie die Einstellung für reduzierte Bewegung.
- `Publish-Update.ps1` veröffentlichte v2.0.645 nach dem SHA-512-Abgleich. Das App-Archiv enthält Renderer, HTML, Versionshinweise und Versionsverlauf bytegenau. Die öffentliche GitHub-API bestätigte das stabile Release mit drei Dateien. Installer und Blockmap lieferten bei Teilabrufen HTTP 206. Das öffentliche Manifest stimmt zeilenweise mit dem lokalen Build überein. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-12-04 / 2.0.646

- Global per npm installiert ist Codex CLI 0.166.0. Der stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.174.0. Die globale Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Änderung der Schriftstärke erfordert keine Anpassung der CLI-Integration.
- Die offiziellen Quellen und die installierte CLI-Hilfe wurden mit den Aufrufen für JSON, Sandbox, Modell und Denkaufwand sowie der App-Server-Kontoabfrage in `main.js`, der IPC-Weitergabe in `preload.js` und dem Modellwähler in `renderer.js` abgeglichen. Die Cloud-Befehle und TUI-Einstellungen aus 0.174.0 erfordern für dieses Menü keine Anpassung. Der aktuelle Online-Abgleich fand alle sechs offiziellen Modell-IDs. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference) · [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Syntaxprüfungen und die Tests für Modellabgleich, HTML-Attribute und Codex-Start bestanden. Der Vergleich mit dem App-Archiv von 2.0.645 bestätigte für die Modellbezeichnung im Denkstufenmenü die Änderung der Schriftstärke von 600 auf 400.
- `Publish-Update.ps1` hat v2.0.646 nach dem SHA-512-Abgleich veröffentlicht. Die öffentliche GitHub-API bestätigte das reguläre Release mit allen drei Update-Dateien. Installer und Blockmap lieferten HTTP 206 bei Teilabrufen. Das öffentliche Update-Manifest stimmt zeilenweise mit dem lokalen Build überein. Das App-Archiv enthält die geprüften Quelldateien bytegenau. Der lokale Update-Hinweis wurde wegen seines Speicherorts außerhalb des beschreibbaren Arbeitsbereichs übersprungen.

## 2026-12-06 / 2.0.647
- Die globale npm-Installation meldet Codex CLI 0.166.0; `npm view @openai/codex dist-tags --json` und das offizielle Änderungsprotokoll führen 0.174.0 als stabil. Der globale Installationspfad liegt außerhalb des beschreibbaren Arbeitsbereichs. Der UI-Patch benötigt kein CLI-Upgrade; geprüft wurde mit der tatsächlich installierten CLI.
- Das aktuelle Änderungsprotokoll, die CLI-Dokumentation und die Konfigurationsreferenz wurden am 6. Dezember 2026 gelesen. CLI 0.174.0 ergänzt vor allem Cloud-Chats, TUI-Arbeitsbereiche, neue Reasoning-Zusammenfassungen und Korrekturen für Freigaben, Wiederaufnahme und Windows-Sandboxpfade. Die vorhandenen Aufrufe für `exec --json`, Bilder, Sandbox und `model_reasoning_effort` sowie die Kontoabfrage über `app-server` in `main.js`, die IPC-Weitergabe in `preload.js` und die Auswahl in `renderer.js` bleiben kompatibel. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der aktuelle offizielle Modellkatalog führt sechs Codex-Modelle: GPT-6.2 Astra, GPT-6.2 Sol, GPT-6 Astra, GPT-6.1 Sol, GPT-6.1 Terra und GPT-6 Luna. Der Standardwähler wurde genau darauf abgeglichen; GPT-5.6 Sol und Terra sind laut Dokumentation seit dem 2. Dezember 2026 für die meisten Nutzer entfernt. Bereits gespeicherte oder eigene Modellnamen bleiben als gespeicherte Auswahl erhalten. Der Live-Test `check-model-freshness.cjs` bestand. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Syntaxprüfungen für `main.js`, `preload.js` und `renderer.js`, JSON-Prüfungen, die Regressionstests für Modellabgleich, Codex-Start, Bildargumente, Anhänge und HTML-Attribute sowie die installierte CLI-Hilfe für `exec` und `app-server` bestanden. Eine neue isolierte Electron-Diagnose bestätigte das 28-Pixel-App-Logo, das runde 24-Pixel-Kontosymbol, identische 13-Pixel-Modellschrift und unveränderte 14-Pixel-Menüschrift im normalen und angeklickten Zustand. Die Vorschau wurde visuell geprüft.
- `Publish-Update.ps1 -SkipLocalUpdateHint` veröffentlichte v2.0.647 nach erfolgreichem SHA-512-Abgleich. Eine frische öffentliche GitHub-API-Abfrage bestätigte `draft=false`, `prerelease=false` und alle drei Dateien. Installer, `latest.yml` und Blockmap lieferten bei unabhängigen Teilabrufen jeweils HTTP 206. Der lokale AppData-Hinweis wurde wegen des nicht beschreibbaren Pfads bewusst übersprungen.

## 2026-12-06 / 2.0.648

- Installiert ist Codex CLI 0.166.0 aus der globalen npm-Installation; das stabile npm-Tag und das offizielle Änderungsprotokoll führen 0.174.0. Die Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Der reine Symbolwechsel benötigt kein CLI-Upgrade.
- Änderungsprotokoll, CLI-Dokumentation und Konfigurationsreferenz wurden erneut mit der Integration in `main.js`, `preload.js` und `renderer.js` abgeglichen. Die Aufrufe für `exec --json`, Sandbox, Bilder, Modell, `model_reasoning_effort` und die Kontoabfrage über `app-server` bleiben kompatibel; für diesen Oberflächenpatch ist keine Integrationsänderung nötig. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der aktuelle Modellkatalog führt weiterhin GPT-6.2 Astra, GPT-6.2 Sol, GPT-6 Astra, GPT-6.1 Sol, GPT-6.1 Terra und GPT-6 Luna. Alle sechs IDs sind im Modellwähler vorhanden; eigene gespeicherte Auswahlen bleiben erhalten. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Node-Syntaxprüfung und eine neue isolierte Electron-Diagnose bestätigten das runde Kontosymbol sowie dessen unveränderte 25-mal-25-Pixel-Schaltfläche im Codex-Kopf.
- `Publish-Update.ps1 -SkipLocalUpdateHint` veröffentlichte v2.0.648 nach erfolgreichem Build und SHA-512-Abgleich. Die öffentliche GitHub-API bestätigte das reguläre Release sowie Installer, `latest.yml` und Blockmap im Zustand `uploaded`. Der lokale AppData-Hinweis wurde wegen des nicht beschreibbaren Pfads übersprungen.

## 2026-12-06 / 2.0.649

- Installiert ist Codex CLI 0.166.0 aus der globalen npm-Installation; `npm view @openai/codex dist-tags --json` und das offizielle Änderungsprotokoll führen 0.174.0 als stabile Version. Die Installation liegt außerhalb des beschreibbaren Arbeitsbereichs. Die Entfernung einer rein lokalen Formatierungsleiste benötigt kein CLI-Upgrade.
- Änderungsprotokoll, CLI-Dokumentation und Konfigurationsreferenz wurden erneut mit der Integration in `main.js`, `preload.js` und `renderer.js` abgeglichen. Die verwendeten Aufrufe für `exec --json`, Sandbox, Bilder, Modell und `model_reasoning_effort` sowie die Kontoabfrage über `app-server` bleiben kompatibel. Die Neuerungen aus 0.174.0 für Cloud-Chats, TUI-Arbeitsbereiche und Reasoning-Zusammenfassungen erfordern für diesen Oberflächenpatch keine Integrationsänderung. [Änderungsprotokoll](https://learn.chatgpt.com/docs/changelog) · [CLI-Dokumentation](https://learn.chatgpt.com/docs/codex/cli) · [Konfigurationsreferenz](https://learn.chatgpt.com/docs/config-file/config-reference)
- Der aktuelle offizielle Modellkatalog führt weiterhin GPT-6.2 Astra, GPT-6.2 Sol, GPT-6 Astra, GPT-6.1 Sol, GPT-6.1 Terra und GPT-6 Luna. Der Live-Abgleich bestätigte alle sechs IDs im Modellwähler; gespeicherte eigene Auswahlen bleiben erhalten. [Modellkatalog](https://learn.chatgpt.com/docs/models)
- Die Syntaxprüfungen für `main.js`, `preload.js` und `renderer.js` bestanden. Eine neue isolierte Electron-Diagnose markierte Text im produktiven Eingabefeld und bestätigte, dass keine schwebende Formatierungsleiste mehr vorhanden ist. Der Live-Modellabgleich bestand ebenfalls.
- `Publish-Update.ps1 -SkipLocalUpdateHint` veröffentlichte v2.0.649 nach erfolgreichem Build und SHA-512-Abgleich. Die öffentliche GitHub-API bestätigte das reguläre Release sowie Installer, `latest.yml` und Blockmap im Zustand `uploaded`. Der lokale AppData-Hinweis wurde wegen des nicht beschreibbaren Pfads übersprungen.

## 2026-12-06 / 2.0.650 (lokaler Fix, nicht veröffentlicht)
- Codex CLI 0.166.0, npm-Installation unter AppData/Roaming/npm. npm-Abfrage des stabilen Tags blieb ohne Ergebnis; Netzwerkprüfung nicht erfolgreich.
- Offizielle Quellen über Webzugriff geöffnet: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models. Keine CLI-Konfiguration geändert. Die installierte exec-Hilfe bestätigt die verwendeten JSON-, Sandbox-, Modell- und stdin-Optionen.
- main.js, preload.js und renderer.js geprüft. Verwaisten resetPromptFormat-Aufruf entfernt. tests/chat-send.cjs und tests/prompt-regression.cjs sowie Syntaxprüfungen erfolgreich. Kein echter Online-Codex-Auftrag getestet.
- Veröffentlichung durch Publish-Update.ps1 gestoppt: check-model-freshness.cjs meldet fetch failed. Modellabgleich nicht erfolgreich; keine Umgehung. Lokaler Installer wird separat gebaut.

- npm-stable-Abfrage konkret fehlgeschlagen: ENOTFOUND registry.npmjs.org. Lokales Packaging mit vorhandenem Electron erfolgreich; app.asar enthält den Fix (geprüft). NSIS-Installerbau scheitert beim Start von .builder-cache/nsis/nsis-3.0.4.1/Bin/makensis.exe mit spawn UNKNOWN. Kein fertiger Installer und kein veröffentlichtes Update.

## 2026-12-06 / 2.0.651 (Nodus, Veröffentlichung ausstehend)
- App und Projektordner in Nodus umbenannt; Produktname, Shortcut, Installer-Dateiname, UI und Veröffentlichungsskript angepasst. Installer-GUID, App-ID, Profilpfad und bestehender GitHub-Feed bleiben kompatibel.
- Codex CLI 0.166.0 (npm-Installation). Aktuelle npm-dist-tags nicht abrufbar: ENOTFOUND registry.npmjs.org. Offizielle Quellen erneut geöffnet: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference, https://learn.chatgpt.com/docs/models. Keine Codex-Konfiguration geändert; Integration in main.js, preload.js und renderer.js geprüft.
- Syntaxprüfungen, Profil-/Installer-Identitätstest, Nachrichtensendetest, Prompt-Regression und Update-Service-Test bestanden. Vollständiger Online-Modellabgleich bleibt wegen Netzwerkfehler ungeprüft.

- Publish-Update.ps1 erneut an fetch failed in der Online-Modellprüfung gestoppt. Lokaler Windows-Verzeichnisbuild 2.0.651 erfolgreich: dist/win-unpacked/Nodus.exe. Paketmetadaten, app.setName und HTML-Titel im gebauten app.asar geprüft. Kein Installer und kein öffentliches Update erstellt.
# Check 2026-12-11 – Konto-Logo

- Installed Codex CLI: 0.177.1; npm stable: 0.177.1. No CLI upgrade needed.
- Consulted https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference and https://learn.chatgpt.com/docs/models. The model freshness check passed for the current official catalog.
- Reviewed the integration in main.js, preload.js and renderer.js. The account-logo change does not require configuration, protocol or model changes; further adoption of newly announced CLI features is deferred pending independent compatibility testing.
- Verification: renderer.js syntax check passed; official model freshness check passed. The CLI version was checked; end-to-end CLI execution was not performed for this visual change.


## 2026-12-11 – 2.0.653

Installierte und aktuelle stabile Codex CLI: 0.177.1. Geprüft: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models. Modellabgleich mit check-model-freshness.cjs erfolgreich. Die bestehende Integration in main.js, preload.js und renderer.js verwendet exec mit JSON-Ereignissen, Modell-, Denkaufwand- und Sandbox-Optionen sowie app-server; für diese reine Layoutänderung ergab sich keine notwendige Integrationsänderung. Nutzereinstellungen bleiben erhalten. Renderer-Syntaxprüfung erfolgreich.

## 2026-12-31 / 2.0.654

- Installed Codex CLI: 0.177.1 from the global npm shim at `C:\Users\julia\AppData\Roaming\npm\codex.cmd`. npm stable: 0.180.0. The CLI is installed separately from Nodus; no global CLI upgrade was performed.
- Consulted the official [Codex changelog](https://developers.openai.com/codex/changelog), [CLI documentation](https://developers.openai.com/codex/cli), [configuration reference](https://developers.openai.com/codex/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The latest changelog adds `--effort`, verbosity, and reasoning-summary options and other CLI controls in 0.180.0; the existing integration continues to use `codex exec --json` with `model_reasoning_effort` and app-server account calls. No protocol/config change is needed for this collaboration UI. GPT-6.3 Astra was added to the app model picker; the separate installed CLI must support it.
- Reviewed `main.js`, `preload.js`, and `renderer.js`. Existing saved/custom model selections and user Codex settings remain unchanged.
- Verification: syntax checks passed for `main.js`, `preload.js`, `collaboration.js`, `collaboration-main.js`, and `renderer.js`. `tests/collaboration.cjs` passed with two independent Git projects, push/pull, dirty-pull protection, divergent changes, nested-project protection, and URL validation. `check-model-freshness.cjs` passed against the current catalog: `gpt-6.3-astra`, `gpt-6.2-sol`, `gpt-6.2-astra`, `gpt-6-astra`, `gpt-6.1-sol`, `gpt-6.1-terra`, `gpt-6-luna`.
- UI limitation: both isolated Electron checks (`check-collaboration.cjs` and `check-collab-508.cjs`) exited with code 1 and no stdout/stderr in this environment. No visual result is claimed.

## 2026-12-31 / 2.0.655

- Installed Codex CLI: 0.177.1. Stable npm tag: 0.180.0. The CLI is installed separately from Nodus; no global CLI upgrade was performed.
- Consulted the official [Codex changelog](https://developers.openai.com/codex/changelog), [CLI documentation](https://developers.openai.com/codex/cli), [configuration reference](https://developers.openai.com/codex/config-reference), and [model catalog](https://learn.chatgpt.com/docs/models). The 0.180.0 changelog adds CLI effort, verbosity, reasoning-summary, approval, service-tier and long-running MCP progress controls. The app continues to use its existing exec JSON events and app-server account calls; these changes do not require a configuration or protocol change for the activity display. The app picker matches all seven official model IDs: gpt-6.3-astra, gpt-6.2-sol, gpt-6.2-astra, gpt-6-astra, gpt-6.1-sol, gpt-6.1-terra, gpt-6-luna.
- Reviewed `main.js`, `preload.js`, and `renderer.js`; no Codex integration settings or saved model selections changed. The activity view now highlights active work, increases status and log readability, and includes file paths from file-change events.
- Verification: official model freshness check passed on 2026-12-31. Automated tests were not run. `Publish-Update.ps1` completed the Windows x64 build, checked the installer SHA-512 against `latest.yml`, uploaded the installer, manifest and blockmap, and published GitHub release v2.0.655.

## 2026-12-31 / 2.0.656

- Installed Codex CLI: 0.177.1. Stable npm tag: 0.180.0; the CLI is installed separately, so it was not upgraded.
- Reviewed the official Codex changelog, CLI documentation, configuration reference and model catalog. Changelog 0.180.0 includes CLI effort, verbosity and reasoning-summary controls; the existing integration needs no change for this UI update. The official model freshness check passed with all seven picker IDs.
- Removed Windows Win+H invocation; voice input now uses renderer speech recognition and a continuous wave animation. Removed the voice IPC bridge. Removed collaboration references from active app files. Updated logo, hover and chat divider styling.
- Verification: node --check passed for main.js, preload.js and renderer.js.
Syntax checks only; no GUI or speech-recognition session was run.

## 2026-12-31 / 2.0.657

- Installed Codex CLI: 0.177.1 from the global npm installation. Stable npm tag: 0.180.0. The CLI is managed separately from Nodus; no global installation change was made. Current changelog additions include CLI effort/verbosity/reasoning-summary options and long-running MCP task progress. The existing Nodus integration does not need these controls for this preferences UI update.
- Reviewed `main.js`, `preload.js`, and `renderer.js` against the official CLI and configuration documentation. No integration configuration, supported options, or saved model selections need changes. The model picker matches all seven IDs from the official model catalog; `node check-model-freshness.cjs` passed on 2026-12-31.
- Release scope: preference help cards open on click; hover lightens their text, and the larger logo brightens on hover. No Codex-facing behavior changed, so no Codex feature is claimed in the release notes.
- Verification: `node --check` passed for `renderer.js`, `preferences.js`, `main.js`, and `preload.js`; release-note JSON and the official model freshness check passed. The Windows x64 installer built successfully and its SHA-512 matched `latest.yml`. GitHub release v2.0.657 was published; a public API check returned HTTP 200, `draft=false`, and all three assets (`Nodus-Setup-2.0.657.exe`, `latest.yml`, and `Nodus-Setup-2.0.657.exe.blockmap`). A GUI interaction check has not been run.


## 2026-12-31 / 2.0.660

- Die globale npm-Installation von Codex und der stabile npm-Tag stehen auf 0.180.0. Geprüft wurden https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models einschließlich Weiterleitungen. Der Modellabgleich bestätigte alle sieben IDs in der Auswahl.
- Die lokale Hilfe für exec und app-server sowie main.js, preload.js und renderer.js wurden geprüft. Für exec mit JSONL, Sandbox und model_reasoning_effort sowie die Kontoabfrage über app-server war keine Anpassung erforderlich. Modellauswahl und Berechtigungen bleiben erhalten.
- Syntaxprüfungen erfolgreich. Der isolierte Electron-Test bestätigt Position und Farbwechsel des Logos, 21 Pixel für das Kontosymbol, den Abstand des Dateireiters und transparente Ränder in neun ICO-Größen.

## 2026-12-31 / 2.0.659

- Codex CLI 0.180.0 aus der globalen npm-Installation entspricht dem stabilen npm-Tag. Geprüft wurden https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference mit Weiterleitungen und https://learn.chatgpt.com/docs/models. Der Online-Abgleich bestätigt alle sieben Modell-IDs.
- main.js, preload.js, renderer.js und die lokale Hilfe für exec und app-server geprüft. Die neuen Optionen für Denkaufwand, Ausführlichkeit und Zusammenfassungen sind optional. exec --json mit expliziter Sandbox und model_reasoning_effort sowie die Kontoabfrage über app-server bleiben kompatibel. Keine Änderungen an Modellen, Berechtigungen für Codex oder globaler Konfiguration.
- Syntaxprüfungen erfolgreich. Isolierter Electron-Test mit Hover und Klick für Seitenkonto, Chatkonto und Nutzungslimits, Messung der Logos und Start/Stopp des Standardmikrofons erfolgreich. Das Mikrofon lieferte im kurzen separaten Pegeltest nur Nullwerte. Eine synthetische deutsche Aufnahme durchlief die lokale Erkennung und wurde dem bestehenden Entwurf im Eingabefeld korrekt angefügt. Ein gesprochenes Live-Diktat wurde nicht geprüft.
- Windows-Build und SHA-512-Abgleich erfolgreich. Das gepackte app.asar enthält die geprüften Dateien einschließlich Diktat und Icons bytegleich. Das Symbol der Windows-EXE wurde geprüft. GitHub meldet v2.0.659 als neueste öffentliche Version. Installer, Blockmap und latest.yml lieferten HTTP 200, das Manifest stimmt mit dem lokalen Build überein. Kein Neustart der laufenden Nutzer-App.
## 2026-12-31 – 2.0.681

Codex CLI lokal und npm stable 0.180.0. Geprüft wurden https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Der Modellabgleich mit https://learn.chatgpt.com/docs/models.md bestand für alle sieben Modelle. Die CLI-Hilfe bestätigt exec --json und --sandbox. Die zusätzliche Option --effort erfordert keine Umstellung von model_reasoning_effort. Die Diktatänderung betrifft den Renderer, die vorhandene IPC-Schnittstelle in preload.js und die Codex-Aufrufe in main.js bleiben unverändert. Node-Syntax und isolierter Electron-Test mit simulierten Eingaben bestanden.


## 2.0.683 – 31.12.2026
Codex CLI lokal und npm stable 0.180.0. Nach dem Build und vor der Veröffentlichung geprüft anhand https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Der Abgleich mit https://learn.chatgpt.com/docs/models bestand. Die zusätzlichen MCP-Fortschrittsmeldungen erfordern für die getrennte Claude-Anbindung keine Umstellung auf app-server. codex exec --help bestätigt --json, --image und --sandbox. Codex-Einstellungen bleiben unverändert. Syntaxprüfung für main.js, preload.js, renderer.js und claude.js bestanden. Claude 2.1.356 akzeptierte das Testbild bis zur fehlenden Anmeldung. Keine authentifizierte Antwort geprüft.

## 2.0.686 – 01.01.2027
Codex CLI lokal und npm stable 0.180.0. Quellen https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Die optionalen Effort-Flags und MCP-Fortschrittsereignisse erfordern für den Update-Dialog keine Änderungen an den bestehenden Einstellungen oder der Kontoprüfung. exec --help bestätigt JSONL und Sandbox, app-server --help verfügbar. Modellabgleich und Syntaxprüfung von main.js, preload.js und renderer.js bestanden. Electron prüfte die CSS-Animationen mit normaler und reduzierter Bewegung.

## 2.0.687 – 01.01.2027
Codex CLI lokal und npm stable 0.180.0. Geprüft anhand https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference. Das optionale Effort-Flag erfordert für die Schriftgröße keine Anpassung der CLI oder Kontoprüfung. exec --help bestätigt JSONL. Modellabgleich mit https://learn.chatgpt.com/docs/models und Syntaxprüfung von main.js, preload.js und renderer.js bestanden. Electron bestätigte 17 px im laufenden Chat und 14 px für Eingaben und den Starttext.

## 2.0.688 – 01.01.2027
Codex CLI lokal und npm stable 0.180.0. Geprüft wurden https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models (alle sieben Modelle vorhanden). CLI-Hilfe bestätigt JSONL und Sandbox. Die optionale Effort-Angabe und MCP-Fortschrittsmeldungen erfordern für die Schriftänderung keine Anpassung der vorhandenen Konfiguration oder des App-Servers. Syntax von main.js, preload.js und renderer.js geprüft. Electron misst 15 px für den Hinweis und 14 px für Eingaben und Starttext.

## 2.0.689 – 01.01.2027
Codex CLI lokal und npm stable 0.180.0. Quellen https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models. Modellprüfung erfolgreich für alle sieben IDs. CLI-Hilfe bestätigt JSONL und Sandbox. Die optionale Angabe --effort erfordert keine Änderung der bisherigen Konfiguration. App-Server, Berechtigungen und Ereignisverarbeitung bleiben für diese Dialogänderung unverändert. Syntaxprüfung von main.js, preload.js und renderer.js erfolgreich. Electron prüfte identische und rasch wechselnde Beschriftungen sowie die Bereinigung im ausgeblendeten Fenster.

## 2.0.690 – 01.01.2027
CLI und npm stable 0.180.0. Geprüft wurden https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models. Alle sieben Modell-IDs stimmen überein. Die CLI-Hilfe bestätigt --json und --sandbox. Das optionale --effort ergänzt die bestehende Konfiguration. Für den Hover sind keine Änderungen an Berechtigungen, JSON-Ereignissen oder App-Server nötig. main.js, preload.js und renderer.js syntaktisch geprüft. Electron prüfte simulierte Hover-Zustände in beiden Designs.

## 2027-01-01 / 2.0.691
Codex CLI 0.180.0 entspricht npm latest. OpenAI developers.openai.com/codex/ (changelog, cli, config-reference) und learn.chatgpt.com/docs/models geprüft. Alle sieben Modelle im Renderer vorhanden. main.js (exec, Sandbox, Reasoning, app-server), preload.js und renderer.js geprüft. CLI-Hilfe bestätigt Sandbox-Option. Die Kontokarte benötigt keine Änderung an CLI oder Konfiguration. Syntaxprüfung erfolgreich.
## 2027-01-01 / 2.0.692
CLI und npm stable 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference abgerufen. Modellvergleich https://learn.chatgpt.com/docs/models bestanden. exec --help bestätigt JSON und Sandbox. Keine Änderungen an main.js, preload.js oder der Codex-Anbindung in renderer.js für die Menüänderung erforderlich. node --check renderer.js bestanden.

## 2027-01-01 / 2.0.693

CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models geprüft. Alle sieben Modelle im Abgleich vorhanden. codex exec --help bestätigt JSONL. Die Wellenform verarbeitet lokale Audiodaten im Renderer. Keine Änderungen an CLI, Modellwahl, Denkstufen, Sandbox oder app-server erforderlich.
## 2027-01-01 / 2.0.694

- Codex CLI über npm 0.180.0, npm latest 0.180.0. https://learn.chatgpt.com/docs/changelog, https://learn.chatgpt.com/docs/cli und https://learn.chatgpt.com/docs/config-file/config-reference geprüft. Die lokale Hilfe bestätigt exec --json und --sandbox. Für die Pause sind keine neuen Modelloptionen oder Berechtigungen nötig. main.js fragt account/rateLimits/read ab, preload.js gibt die Daten an renderer.js weiter. Alle sieben IDs aus https://learn.chatgpt.com/docs/models sind im Modellwähler vorhanden.
- Node-Syntaxprüfungen erfolgreich. test-queue-limit.cjs prüft simulierte Limits, doppelte Klicks, erneute Unterbrechung und Reihenfolge. Kein echter Kontingentverbrauch zum Test. Die Warteschlange bleibt im Arbeitsspeicher.

## 2027-01-01 · 2.0.695
Codex CLI lokal und npm latest 0.180.0. https://developers.openai.com/codex/changelog (MCP-Fortschritt im App-Server), https://developers.openai.com/codex/cli und https://developers.openai.com/codex/config-reference geprüft. Für den bestehenden exec-JSONL-Pfad in main.js, preload.js und renderer.js ist keine Umstellung erforderlich. exec --help bestätigt --json und --sandbox. Denkstufen und eigene Modelle bleiben erhalten. Modellvergleich mit https://learn.chatgpt.com/docs/models bestanden. Syntax von renderer.js und dictation.js sowie alle vier Update-Tests bestanden.
## 2027-01-01 · 2.0.696
CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog https://developers.openai.com/codex/cli https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models geprüft. Alle sieben GPT-Modelle vorhanden. Optionale Effort-Flags und MCP-Fortschritt erfordern keine Änderung an main.js, preload.js oder renderer.js. exec --help bestätigt JSON und Sandbox. Syntaxprüfung und SVG-Prüfung bestanden.

## 2027-01-01 / 2.0.698

Codex CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models abgerufen. Alle sieben Modelle im Renderer vorhanden. CLI-Hilfe bestätigt JSONL und Sandbox. Die Änderung betrifft nur CSS. Keine Anpassungen an main.js, preload.js, Renderer, Denkstufen, Berechtigungen oder app-server erforderlich. Syntax und isolierter Electron-Test des dynamischen Verlaufs bestanden.

## 2027-01-01 / 2.0.699

Codex CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models geprüft. Alle sieben Modelle vorhanden, exec unterstützt JSONL und Sandbox. Anbieterwechsel im Renderer, bestehende IPC über preload.js und main.js. Keine Änderung der Codex-Optionen oder Berechtigungen nötig. Electron-Wechseltest und CLI-Transport mit simulierten Limits bestanden. Claude Code 2.1.356 lokal abgemeldet, daher keine Live-Prüfung von Anmeldung und Kontingent.
## 2027-01-01 / 2.0.700

Codex CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models geprüft. Alle sieben Modelle stimmen überein. app-server --help erfolgreich. Die neuen optionalen exec-Flags für Denkstufe und Ausgabe erfordern keine Änderung an der vorhandenen Integration. Spracheingabe läuft über eigenes IPC, ohne Änderungen an Modellen, Berechtigungen oder JSON-Ereignissen.

## 2027-01-01 · 2.0.706
Codex CLI installiert und npm stable 0.180.0. Quellen https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models.
Modellabgleich erfolgreich. main.js, preload.js und renderer.js geprüft. exec --help bestätigt die drei Sandbox-Werte und --json. Nur Darstellung geändert, keine Änderung an CLI, Modellen oder gespeicherten Rechten erforderlich. Node-Syntax und isolierter Electron-Test bei 684 und 324 px erfolgreich (Auswahl, Farbe, Breite).

## 2027-01-01 · 2.0.707
Codex CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models geprüft. Alle sieben Modelle stimmen überein. main.js, preload.js und renderer.js geprüft. exec --help bestätigt --sandbox und --json. Optionale Effort-Flags und MCP-Fortschritt erfordern keine Umstellung der bestehenden exec-Integration. Node-Syntax und isolierter Electron-Test für Schalter und beide Auswahlzustände erfolgreich.
## 2027-01-01 / 2.0.709

- Codex CLI (npm) installiert und stabil 0.180.0. Geprüft auf https://learn.chatgpt.com/docs/changelog sowie https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models.
- main.js, preload.js und renderer.js geprüft. exec --help bestätigt --json und --sandbox, app-server --help verfügbar. Zusätzliche Metadaten für Tool-Aufrufe erfordern keine Änderung an der Kontoabfrage oder den bisherigen JSON-Ereignissen. Denkaufwand und Berechtigungen bleiben unverändert. Online-Modellabgleich für alle sieben Modelle bestanden.
- Electron bestätigte für beide Schaltflächen #303030 und brightness(1.16) bei Hover und transparenten Hintergrund ohne Filter danach.

## 2027-01-01 / 2.0.711

- Codex CLI (npm) installiert und npm latest jeweils 0.180.0. Geprüft wurden https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models. Der Online-Abgleich bestätigt alle sieben GPT-Modelle.
- main.js, preload.js und renderer.js geprüft. codex exec --help bestätigt --json, --ephemeral und --sandbox. Die neuen optionalen CLI-Schalter für Denkaufwand und Dienststufe erfordern keine Änderung an den bisherigen Konfigurationswerten. Berechtigungen, JSON-Verarbeitung und App-Server bleiben unverändert.
- Limitexpress für Claude und Copilot ergänzt. Syntaxprüfung, isolierter Electron-Menütest und Warteschlangentest mit simulierter IPC-Antwort bestanden. CLI-Optionen lokal geprüft, keine kostenpflichtigen Testanfragen.

## 2.0.713 – 2027-01-01
Codex CLI und npm latest 0.180.0. Quellen https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models. Online-Modelltest mit sieben Modellen bestanden. main.js, preload.js und renderer.js geprüft. codex exec --help bestätigt --json, --sandbox und --ephemeral. Für den visuellen Wechsel sind keine Änderungen an Denkstufen, Berechtigungen, JSON-Ereignissen oder App-Server nötig. Syntax und isolierter Electron-Test für schnelle Wechsel und 5 px Abstand bestanden. Keine Live-Anmeldung getestet.

## 2.0.717 - 2027-01-01
Codex CLI und npm latest 0.180.0. https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference. main.js, preload.js und renderer.js geprüft. exec --help bestätigt --json, --ephemeral, --skip-git-repo-check und --sandbox. app-server --help erfolgreich. Der Update-Dialog berührt weder Modelle und Denkstufen noch Berechtigungen, JSON-Ereignisse oder App-Server. Keine Konfigurationsänderung, kein Live-Prompt.

## 2.0.718 - 2027-01-01
Codex CLI und npm latest 0.180.0. Geprüft wurden https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models. Modelltest für sieben Modelle bestanden. main.js, preload.js und renderer.js geprüft. exec --help bestätigt --json, --sandbox und --ephemeral. Die Übergabe nutzt den vorhandenen exec-Aufruf ohne Änderungen an Denkstufen, Rechten, JSON-Ereignissen oder App-Server. Syntax und tests/chat-send.cjs mit simulierter Übergabe bestanden. Claude meldete keine Anmeldung, daher kein gemeinsamer Live-Auftrag.
## 2.0.720 – 2027-01-01

Codex CLI und npm latest melden 0.180.0. Geprüft wurden https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models. Der Online-Abgleich bestätigt alle sieben GPT-Modelle.

Die Integration in main.js, preload.js und renderer.js verwendet weiterhin exec mit JSONL und Sandbox sowie App Server für Codex-Kontodaten. Die vorhandenen Parameter sind kompatibel. Die neue Claude-Anzeige benötigt keine Änderung an Codex-Modellen, Denkstufen, Berechtigungen oder Schnittstellen. Der isolierte Electron-Oberflächentest mit simulierten Kontodaten und der Claude-Transporttest sind bestanden. Die Claude-CLI meldet keine aktive Anmeldung, daher war kein Live-Kontotest möglich.
## 2.0.721 – 2027-01-01

Codex CLI und npm latest melden 0.180.0. Geprüft wurden https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models. Der Online-Abgleich bestätigt alle sieben GPT-Modelle.

Die Integration in main.js, preload.js und renderer.js benötigt für den Anbieterwechsel keine neuen CLI-Optionen. Die lokale Hilfe führt JSONL, Sandbox, Ephemeral und App Server auf. Die Syntaxprüfung und der isolierte Electron-Test für schnelle Wechsel, die Claude-Symbolfarbe vor der Kontoantwort und die simulierten Limits sind bestanden.

## 2.0.726 – 2027-01-02 (Veröffentlichung ausstehend)

- Installierte npm-CLI über PATH: 0.180.0; aktuelles npm dist-tag latest: 0.180.0. Kein Upgrade erforderlich.
- Offizielle Quellen erneut gelesen, einschließlich Weiterleitungen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference, https://learn.chatgpt.com/docs/models.
- main.js, preload.js und renderer.js geprüft: exec mit JSONL, Sandbox, optionalem Ephemeral und App Server. Lokale exec- und app-server-Hilfe erfolgreich. Neue dedizierte CLI-Flags sind optional; die noch unterstützten Konfigurationsargumente bleiben für diesen CSS-Patch unverändert. Keine Änderung an Modellen, Denkstufen, Rechten oder globaler Konfiguration; kein kostenpflichtiger Live-Auftrag.
- Online-Modellcheck nach Netzwerkfreigabe erfolgreich: alle sieben offiziellen Modell-IDs im Picker vorhanden, gespeicherte und eigene Modelle unverändert. Erster Sandbox-Versuch scheiterte mit fetch failed; npm mit EACCES. Wiederholung außerhalb der Sandbox erfolgreich.
- Hover-Skalierung des Nutzungsrings entfernt. Isolierter Electron-Test mit erzwungenem CSS-Hoverzustand bestanden: Position, Größe und Rautenrotation unverändert. Erster Rendererstart innerhalb der Sandbox fehlgeschlagen; Test außerhalb der Sandbox erfolgreich.
- Veröffentlichung blockiert: kein Git in PATH oder üblichen Installationspfaden und keine .git-Metadaten in diesem Quellarchiv. Kein Commit, Push oder Release behauptet.
- BuildOnly erfolgreich: Windows-Installer 2.0.726, Blockmap und latest.yml erstellt; Versions- und SHA-512-Abgleich im Release-Skript bestanden. Node-Syntaxprüfungen für main.js, preload.js und renderer.js bestanden. Temporäres Diagnoseskript entfernt.

## 2.0.727 – 2027-01-02 (Veröffentlichung ausstehend)

- Installierte CLI über npm/PATH und npm dist-tag latest: 0.180.0. Kein Upgrade nötig.
- Offizielle Quellen erneut gelesen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference (Weiterleitungen berücksichtigt) und https://learn.chatgpt.com/docs/models.
- main.js, preload.js und renderer.js geprüft: exec-JSONL, Sandbox, Ephemeral und App Server bleiben kompatibel; lokale Hilfe bestätigt diese Schnittstellen. Die dedizierten neuen Flags sind optional. Migration der noch unterstützten -c-Argumente bewusst nicht mit der Warteschlangenänderung vermischt. Keine Änderung an Modellen, Denkstufen, Rechten oder globaler Konfiguration und kein kostenpflichtiger Live-Auftrag.
- Online-Modellabgleich erfolgreich: alle sieben offiziellen IDs im Picker vorhanden, eigene und gespeicherte Auswahl bleibt erhalten. Erster Sandbox-Abruf scheiterte mit fetch failed; Wiederholung mit Netzwerkfreigabe erfolgreich.
- Node-Syntaxprüfung sowie tests/queue-reorder.cjs und tests/chat-send.cjs bestanden. Fehlende Anbieter-Konstanten im bestehenden Sendetest ergänzt. Geprüft: andere Chats behalten ihre Plätze, aktive/entfernte Aufgaben werden nicht zurückgeschoben, Nutzdaten bleiben identisch und Ausführungsreihenfolge folgt der Sortierung.
- Neuer isolierter Electron-Test check-queue-reorder-727.cjs bestanden: Drag-and-drop vom Ende an den Anfang, Einfügemarkierung und Menüaktionen. Sandbox-Start fehlgeschlagen, freigegebene Wiederholung erfolgreich.
- Veröffentlichung blockiert: .git fehlt; Git weder in PATH noch in den geprüften üblichen Installationspfaden vorhanden. Kein Commit, Push oder öffentlicher Release erfolgt.
- BuildOnly erfolgreich: Installer 2.0.727, Blockmap und latest.yml erstellt; Versions- und SHA-512-Abgleich im Release-Skript bestanden. Neue deutsche UI-Texte und Release-Notizen auf UTF-8-Korruption geprüft.

## 2.0.728 – 2027-01-02 (Veröffentlichung ausstehend)

- Erneute Prüfung vor dem Upload: installierte npm-CLI 0.180.0 und npm dist-tag latest 0.180.0. Kein Upgrade erforderlich.
- Offizielle Quellen einschließlich Weiterleitungen gelesen: https://developers.openai.com/codex/changelog, https://developers.openai.com/codex/cli, https://developers.openai.com/codex/config-reference und https://learn.chatgpt.com/docs/models.
- Online-Modellabgleich erfolgreich: alle sieben offiziellen IDs im Renderer vorhanden. main.js, preload.js und renderer.js geprüft; exec-JSONL, Sandbox und App Server bleiben kompatibel. Lokale exec- und app-server-Hilfe erfolgreich. Migration der veralteten, weiterhin unterstützten -c-Argumente auf dedizierte Flags bewusst auf eine separate Integrationsänderung verschoben. Gespeicherte Modelle, Denkstufen und globale Konfiguration unverändert.
- GitHub-Verbindung, Modellparser und Update-Service: alle sechs Tests bestanden. Vorhandener Build 2.0.728 einschließlich Blockmap und latest.yml vorhanden.
- Netzwerkprüfung in der Sandbox fehlgeschlagen; Online-Modellvergleich und npm-Abfrage mit Netzwerkfreigabe erfolgreich. GitHub CLI meldet keine gespeicherte Anmeldung. Neue Geräteanmeldung gestartet; Upload wartet auf persönliche Kontofreigabe. Remote main steht noch auf b1bd68f, lokaler Anwendungscode auf 355fb1c.