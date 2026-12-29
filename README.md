# EKG-Trainer

App zum EKG-Lernen. Offline nutzbar, installierbar auf dem Homebildschirm. Nur zum Lernen, nicht für die Befundung von Patienten.

Das Repo enthält **keine Inhalte**. Sie kommen als `ekg-trainer-inhalte.txt` über „.txt einfügen“ in die App und bleiben im Speicher des Geräts. Der Lernstand bleibt ebenfalls auf dem Gerät und lässt sich sichern und wieder laden.

## Inhalte erzeugen

    node werkzeug/export.mjs <Quellordner> <Zielordner außerhalb des Repos>

## App ändern

Bei jeder Änderung in `sw.js` die Versionsnummer in `CACHE` erhöhen.

Schrift: Atkinson Hyperlegible Next (SIL Open Font License, `font-LICENSE.txt`).
