# Moduli 2 – Dizajnimi i aplikacioneve

## Palët e interesit
- Koordinatori: administron aktivitetet dhe regjistrimet.
- Vullnetari: regjistrohet në aktivitet.
- Vizitori: shikon informacionin publik.
- Mësimdhënësi: vlerëson funksionet dhe dokumentimin.

## Kërkesat funksionale
1. Sistemi shfaq listën e vullnetarëve.
2. Koordinatori mund të shtojë regjistrim.
3. Koordinatori mund të ndryshojë të dhënat e regjistrimit.
4. Koordinatori mund të fshijë regjistrim pas konfirmimit.
5. Përdoruesi mund të kërkojë dhe filtrojë regjistrimet.
6. Sistemi shfaq statistika dhe ruan të dhënat në localStorage.

## Kërkesat jofunksionale
1. Ndërfaqja përshtatet në telefon dhe kompjuter.
2. Të dhënat e futura shfaqen si tekst i sigurt përmes `textContent`.
3. Aplikacioni duhet të jetë i kuptueshëm dhe të japë mesazhe të qarta.

## User stories
- Si koordinator, dua të shtoj vullnetar, që të regjistroj pjesëmarrësit.
- Si koordinator, dua të ndryshoj statusin, që të mbaj listën të përditësuar.
- Si koordinator, dua të fshij regjistrim, që të largoj të dhënat e pavlefshme.
- Si përdorues, dua të kërkoj sipas emrit, që ta gjej shpejt një person.
- Si koordinator, dua të shoh statistikat, që të kuptoj numrin e regjistrimeve.

## Skica e ekranit kryesor
```text
+------------------------------------------------------+
| ECOCITY          Ballina  Rreth nesh  Aktivitetet     |
+------------------------------------------------------+
| Një qytet më i pastër fillon me ne.                   |
| [Regjistro vullnetar]                                |
+------------------------------------------------------+
| Gjithsej: 3 | Aktivë: 2 | Aktivitete: 3              |
+----------------------+-------------------------------+
| FORMULARI            | KËRKO [________] FILTRO [___] |
| Emri                 | Vullnetari | Aktiviteti | ... |
| Email                | ...                           |
| Aktiviteti           |                               |
| Statusi              |                               |
| [Ruaj]               |                               |
+----------------------+-------------------------------+
```

## Tabela e entiteteve
| Entiteti | Atributi | Tipi | Rregulla |
|---|---|---|---|
| roles | role_id | INT | PK, AUTO_INCREMENT |
| roles | role_name | VARCHAR(30) | NOT NULL, UNIQUE |
| users | user_id | INT | PK, AUTO_INCREMENT |
| users | role_id | INT | FK, NOT NULL |
| users | full_name | VARCHAR(80) | NOT NULL |
| users | email | VARCHAR(120) | NOT NULL, UNIQUE |
| activities | activity_id | INT | PK, AUTO_INCREMENT |
| activities | title | VARCHAR(100) | NOT NULL, UNIQUE |
| activities | capacity | INT | NOT NULL, DEFAULT 20, CHECK 1–500 |
| activities | status | VARCHAR(20) | DEFAULT, CHECK listë statusesh |
| registrations | registration_id | INT | PK, AUTO_INCREMENT |
| registrations | user_id | INT | FK, NOT NULL |
| registrations | activity_id | INT | FK, NOT NULL |
| registrations | status | VARCHAR(20) | DEFAULT, CHECK listë statusesh |
| registrations | (user_id, activity_id) | kombinim | UNIQUE |

## Marrëdhëniet ERD
- `roles` 1:N `users`
- `users` 1:N `registrations`
- `activities` 1:N `registrations`
- `users` dhe `activities` kanë marrëdhënie N:M përmes tabelës ndërmjetëse `registrations`.

Burimi i ERD-së: `docs/erd/ecocity.dbml`. Pamja: `docs/erd/ecocity-erd.png`.

## Matrica CRUD (C=Create, R=Read, U=Update, D=Delete)
| Roli | Vullnetarët | Aktivitetet | Regjistrimet |
|---|---|---|---|
| Administrator | CRUD | CRUD | CRUD |
| Koordinator | R | CRUD | CRUD |
| Vullnetar | R (vetëm të dhënat publike) | R | C/R (regjistrimi i vet) |
| Vizitor | - | R | - |

## Normalizimi deri në 3NF
Tabela jo e mirë: `Regjistrim(emri_vullnetarit, email, roli, aktiviteti, data_aktivitetit, statusi)`.
- Anomalia e përditësimit: ndryshimi i email-it duhet bërë në shumë rreshta.
- Anomalia e futjes: aktiviteti nuk mund të ruhet pa regjistrim.
- Anomalia e fshirjes: fshirja e regjistrimit të fundit mund të humbë të dhënat e aktivitetit.
1NF: çdo fushë mban një vlerë atomike.
2NF: ndahen të dhënat e përdoruesit dhe aktivitetit nga regjistrimi.
3NF: të dhënat e rolit ruhen në `roles`, ndërsa `users` mban vetëm `role_id`; varësitë jo-kyçe ruhen në tabelën përkatëse.

## SQL dhe testet e futjes
Ekzekuto `database/schema.sql` dhe pastaj `database/seed.sql` në phpMyAdmin/MySQL.
- Test FK: provo `INSERT INTO registrations(user_id, activity_id) VALUES (9999,1);` – pritet refuzim nga foreign key nëse `9999` nuk ekziston.
- Test CHECK: provo `INSERT INTO activities(title,category,capacity,activity_date,status) VALUES ('Test i pavlefshëm','Pastrimi',0,'2026-12-01','Planifikuar');` – pritet refuzim nga CHECK në MySQL 8.0.16+.
