# Deployment-Anleitung: Smoketest GmbH

Diese Site ist als sauberes Astro-Projekt vorbereitet. Du musst zum
Deployen **nichts in den Vercel- oder GitHub-APIs** anfassen — ein paar
manuelle Klicks reichen, und ab dann ist jeder `git push` ein neuer
Deploy.

## 1. GitHub-Repo anlegen

1. https://github.com/new öffnen
2. Repo-Name z. B. `snaildog-smoketest-github-deploy`
3. **NICHT** mit README / .gitignore / License initialisieren
4. „Create repository" klicken

Dann lokal in diesem Ordner:

```cmd
cd /d C:\Users\Seram\snaildog-v2\output\smoketest-github-deploy
git init -b main
git add .
git commit -m "Initial commit (snaildog-generated)"
git remote add origin https://github.com/DEIN_USERNAME/snaildog-smoketest-github-deploy.git
git push -u origin main
```

## 2. Auf Vercel importieren (einmalig pro Site)

1. https://vercel.com/new → „Import Git Repository" → das soeben erstellte Repo wählen
2. Framework: **Astro** (sollte automatisch erkannt werden)
3. Alle Build-Settings auf Default lassen
4. „Deploy" klicken

Nach ~1-2 Minuten bekommst du eine `*.vercel.app`-URL — fertig.

## 3. Updates pushen

Jeder `git push` triggert automatisch einen neuen Vercel-Build. Workflow
für Bild-Updates:

```cmd
git add public/assets
git commit -m "Bilder ergänzt"
git push
```

## Cloudflare Pages als Alternative

1. https://pages.cloudflare.com/ → „Connect to Git"
2. Framework: **Astro**
3. Build command: `npm run build`
4. Build output: `dist`

## Disclaimer

Dieser Build ist als **Entwurf** generiert (`meta.isDemo: true`). Das
Demo-Banner muss sichtbar bleiben, bis du explizite Freigabe vom
Unternehmen hast. Impressum/Datenschutz mit echten Daten füllen
bevor öffentlich gemacht wird.
