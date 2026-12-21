# Moduli 5 – Publikimi i aplikacioneve

## Struktura e repository-t
```text
ECOCITY/
├── index.html
├── css/style.css
├── js/app.js
├── database/schema.sql
├── database/seed.sql
├── docs/
│   ├── 1_Bazat/README.md
│   ├── 2_Dizajni/README.md
│   ├── 3_Testimi/README.md
│   ├── 4_Publikimi/README.md
│   └── erd/
│       ├── ecocity.dbml
│       └── ecocity-erd.png
├── README.md
├── LICENSE
└── .gitignore
```

## Hapat e publikimit në GitHub
1. Krijo repository publik me emrin `ECOCITY`.
2. Ngarko të gjithë përmbajtjen e këtij folderi, jo vetëm `index.html`.
3. Kontrollo që `index.html` është në rrënjën e repository-t.
4. Hape Settings → Pages.
5. Te Build and deployment zgjidh Deploy from a branch.
6. Zgjidh branch `main` dhe folder `/ (root)`, pastaj Save.
7. Prit publikimin dhe hape URL-në që shfaq GitHub Pages.
8. Dërgo URL-në te detyra në Google Classroom, nëse mësimdhënësi kërkon dorëzim edhe aty.

## README dhe skedarët
README kryesor përshkruan qëllimin, funksionet, teknologjitë, mënyrën e hapjes, materialet dhe përdorimin e IA-së. LICENSE është MIT. `.gitignore` përjashton skedarët lokalë dhe sekretet. Nuk ka çelësa apo fjalëkalime në projekt.

## Plani i publikimit
- Mjedisi i zhvillimit: Windows + Visual Studio Code.
- Mjedisi i publikimit: GitHub repository dhe GitHub Pages.
- Komponentët: HTML/CSS/JavaScript statik; localStorage në shfletues. Nuk ka server backend në këtë version.
- Siguria: mos publiko të dhëna personale reale; përdor email-e fiktive; mos vendos sekrete në repository; shfaq input-in si tekst me `textContent`.
- Rollback: në GitHub hap historikun e commits, gjej versionin e fundit që punonte dhe rikthe ndryshimet me një commit të ri ose ngarko versionin e saktë.

## Smoke test pas publikimit
1. URL e Pages hapet pa gabim.
2. Navigimi te seksionet punon.
3. Shto një regjistrim testues fiktiv.
4. Kërko dhe filtro regjistrimin.
5. Ndrysho dhe pastaj fshi regjistrimin.
6. Rifresko faqen dhe kontrollo ruajtjen e të dhënave.
7. Hap DevTools → Console dhe kontrollo që nuk shfaqen gabime JavaScript.

## Regjistri i commits
Kërkesa e mësimdhënësit është së paku 10 commits. Bëji realisht dhe në hapa të vegjël kuptimplotë, p.sh.:
1. Shto strukturën fillestare.
2. Shto header dhe navigimin.
3. Shto seksionin hyrës.
4. Shto seksionin e aktiviteteve.
5. Shto formularin.
6. Shto shfaqjen e regjistrimeve.
7. Shto CRUD.
8. Shto kërkimin dhe filtrimin.
9. Shto statistikat dhe localStorage.
10. Shto dokumentimin dhe testet.
Mos krijo commits artificiale; çdo commit duhet të përfaqësojë punë reale.
