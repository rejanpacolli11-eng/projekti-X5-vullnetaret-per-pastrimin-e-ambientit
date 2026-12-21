# Moduli 1 – Bazat e zhvillimit të aplikacioneve

## Përshkrimi i aplikacionit
ECOCITY është prototip web për organizimin e aktiviteteve ekologjike dhe menaxhimin demonstrues të vullnetarëve. Zgjidh problemin e mbajtjes së regjistrimeve të shpërndara në lista të veçanta. Përdoruesit e synuar janë koordinatori dhe vizitori/vullnetari. Është aplikacion web frontend që hapet në shfletues.

## Arkitektura
```text
Përdoruesi
    |
    v
Frontend: HTML + CSS + JavaScript
    |
    +---- Web Storage API (localStorage në shfletues)
    |
    `---- Modeli SQL i dokumentuar (database/schema.sql)
           [nuk është i lidhur me frontend-in]
```
Në një sistem real do të shtohej backend/API dhe server MySQL. Ky projekt aktual nuk ka backend.

## Fazat SDLC
1. Planifikimi: identifikova problemin e organizimit të vullnetarëve dhe qëllimin e aplikacionit.
2. Analiza: përcaktova përdoruesit, funksionet dhe kërkesat e cilësisë.
3. Dizajnimi: planifikova ekranin, entitetet dhe marrëdhëniet e bazës së të dhënave.
4. Zhvillimi: ndërtova strukturën HTML, dizajnin CSS dhe funksionet JavaScript.
5. Testimi: kontrollova regjistrimin, validimin, kërkimin, filtrimin, ndryshimin dhe fshirjen.
6. Publikimi dhe mirëmbajtja: përgatita projektin për GitHub Pages dhe dokumentova kufizimet.

## Flowchart
```mermaid
flowchart TD
 A([Fillimi]) --> B[Plotëso formularin]
 B --> C{Të dhënat valide?}
 C -- Jo --> D[Shfaq mesazh gabimi]
 D --> B
 C -- Po --> E{Email ekziston?}
 E -- Po --> F[Shfaq email i përsëritur]
 F --> B
 E -- Jo --> G[Ruaje në localStorage]
 G --> H[Shfaq listën dhe statistikat]
 H --> I([Fundi])
```

## Pseudokodi – shtimi i vullnetarit
```text
LEXO emrin, email-in, aktivitetin
NËSE emri ka më pak se 3 karaktere OSE email-i nuk është valid
    SHFAQ gabim
PËRNDRYSHE
    PËR çdo vullnetar në listë
        NËSE email-i i tij është i njëjtë
            SHFAQ "Email ekziston"
            NDALO
    NË FUND
    NËSE email-i nuk u gjet
        SHTO vullnetarin në listë
        RUAJ listën në localStorage
    NË FUND
FUND NËSE
```
Kushti është `NËSE`; cikli është `PËR çdo vullnetar`.

## Teknologjitë
- HTML: strukturon titujt, seksionet, formularin dhe tabelën.
- CSS: përcakton ngjyrat, hapësirat, paraqitjen dhe përshtatjen për telefon.
- JavaScript: menaxhon CRUD, kërkimin, filtrimin, validimin dhe localStorage.
- SQL: përshkruan strukturën relacionale të të dhënave; nuk ekzekutohet nga faqja frontend.

## Tabelat e bazës së të dhënave
- `roles`: emrat dhe përshkrimet e roleve.
- `users`: përdoruesit demonstrues dhe roli i tyre.
- `activities`: aktivitetet, kapaciteti, data dhe statusi.
- `registrations`: lidh përdoruesit me aktivitetet dhe ruan statusin e regjistrimit.

## Licenca dhe materiale
Kodi: MIT (LICENSE). Fontet: Arial/Helvetica sistemore. Ikonat: emoji Unicode të platformës. Foto: nuk përdoren foto të jashtme. Nuk përfshihen fonte ose ikona të shkarkuara.

## Llogaritja e çmimit (vlerësim demonstrues)
- Analizë dhe planifikim: 3 orë
- Dizajnim: 4 orë
- Programim: 10 orë
- Testim: 3 orë
- Dokumentim dhe publikim: 4 orë
- Gjithsej: 24 orë × 8 € / orë = 192 €
- Shpenzime të tjera: 0 €
- Fitim demonstrues: 10% × 192 € = 19.20 €
- Çmimi i vlerësuar: 211.20 €
Ky është ushtrim shkollor, jo ofertë reale tregtare.
