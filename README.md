# ECOCITY – Platformë demonstrimi ekologjike

**Autori:** Nxënës, klasa X-5  
**Lloji:** Aplikacion web frontend (HTML, CSS, JavaScript)  
**Qëllimi:** Demonstron regjistrimin dhe menaxhimin e vullnetarëve për aktivitete ekologjike.

## Funksionet
- Shfaqja e regjistrimeve fillestare fiktive.
- Shtimi, ndryshimi dhe fshirja e vullnetarëve.
- Kërkimi sipas emrit, email-it ose aktivitetit.
- Filtrimi sipas statusit.
- Statistika për numrin e regjistrimeve, aktivët dhe aktivitetet.
- Validimi i formularit dhe kontrolli i email-it të përsëritur.
- Ruajtja në `localStorage`, edhe pas rifreskimit.
- Dizajn responsive për telefon dhe kompjuter.

## Teknologjitë
HTML5 semantik, CSS3, JavaScript (ES6), Web Storage API. SQL dhe ERD janë pjesë e modelimit/dokumentimit të bazës së të dhënave; ky demonstrim frontend nuk lidhet me server apo SQL.

## Si hapet
1. Shkarko ose klono repository-n.
2. Hape folderin `ECOCITY` në Visual Studio Code.
3. Hape `index.html` në shfletues, ose përdor zgjerimin Live Server.
4. Të dhënat ruhen në shfletuesin ku po përdoret aplikacioni.

## Struktura
- `index.html` – struktura e faqes.
- `css/style.css` – dizajni dhe përshtatja për ekrane të ndryshme.
- `js/app.js` – CRUD, kërkimi, filtrimi, validimi dhe localStorage.
- `database/` – skema SQL dhe të dhënat demonstrative.
- `docs/` – dokumentet e pesë moduleve dhe ERD.

## Materialet dhe licencat
- Kodi i këtij projekti: MIT License (shih `LICENSE`).
- Fonte: Arial/Helvetica, fonte sistemore; nuk shkarkohet font i jashtëm.
- Ikona: emoji Unicode të sistemit; nuk përdoret paketë ikonash e jashtme.
- Fotot: nuk përdoren fotografi të jashtme në këtë version; ilustrimi realizohet me CSS dhe emoji.
- IA: ChatGPT është përdorur si ndihmë për rishikim, strukturim, shpjegim dhe përgatitje të një versioni fillestar të kodit/dokumenteve. Nxënësi duhet ta kuptojë, testojë dhe përshtatë vetë punën.

## Publikimi
Për GitHub Pages: repository publik → Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save. Prit derisa publikimi të përfundojë dhe pastaj hape URL-në e dhënë nga GitHub Pages.

## Kufizime
Ky është prototip frontend. `localStorage` është vetëm në pajisjen/shfletuesin lokal dhe nuk sinkronizohet mes përdoruesve. Formulari nuk dërgon email. Skedarët SQL janë model demonstrues dhe duhet të ekzekutohen veçmas në MySQL/phpMyAdmin.

## Licenca
MIT – shih skedarin `LICENSE`.
