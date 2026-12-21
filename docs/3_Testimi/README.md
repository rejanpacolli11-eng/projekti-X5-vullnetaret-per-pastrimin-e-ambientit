# Moduli 4 – Testimi i aplikacioneve

## Plani i testimit
- Qëllimi: verifikimi i funksioneve kryesore dhe ruajtjes së të dhënave.
- Fushëveprimi: shfaqja, shtimi, validimi, ndryshimi, fshirja, kërkimi, filtrimi dhe statistikat.
- Mjedisi: Chrome/Edge, Windows, Visual Studio Code; MySQL 8+/phpMyAdmin për SQL.
- Të dhënat: emra dhe email-e fiktive me domenin `example.test`.
- Orari: 1 ditë për testet funksionale dhe 1 ditë për kontrollin final.
- Kriteret e përfundimit: të gjitha testet kritike kalojnë; nuk ka gabime në Console; ruajtja pas rifreskimit funksionon.

## Dy kërkesa të rishkruara
- E paqartë: “Sistemi duhet të jetë i shpejtë.” E qartë: “Lista me 100 regjistrime duhet të shfaqet brenda 2 sekondave në pajisjen e testimit.”
- E paqartë: “Formulari duhet të jetë i sigurt.” E qartë: “Teksti i futur nga përdoruesi shfaqet si tekst përmes `textContent` dhe nuk interpretohet si HTML.”

## Vlerësimi i rrezikut
Shkalla: gjasa 1–5 × dëmi 1–5.
| Funksioni | Gjasa | Dëmi | Rezultati | Prioriteti |
|---|---:|---:|---:|---|
| Shtimi/validimi | 3 | 4 | 12 | I lartë |
| Ruajtja localStorage | 3 | 4 | 12 | I lartë |
| Fshirja e regjistrimit | 2 | 4 | 8 | Mesatar |
| Kërkimi/filtrimi | 2 | 2 | 4 | I ulët |

## Skenarët e testit për 4 funksione
1. Shtimi: plotëso fushat me të dhëna të vlefshme dhe ruaj; rreshti i ri duhet të shfaqet.
2. Ndryshimi: zgjidh “Ndrysho”, ndrysho statusin dhe ruaj; rreshti duhet të përditësohet.
3. Fshirja: zgjidh “Fshi” dhe konfirmo; rreshti duhet të largohet.
4. Kërkimi/filtrimi: shkruaj emër ose zgjidh status; duhet të shfaqen vetëm përputhjet.

## 10 test cases
| ID | Parakushtet | Hapat / të dhënat | Rezultati i pritur |
|---|---|---|---|
| TC01 | Aplikacioni hapur | Shto “Bora Test”, `bora@example.test`, Riciklim, Aktiv | Regjistrimi shtohet |
| TC02 | Aplikacioni hapur | Emër “Al”, email valid | Mesazh që emri duhet të ketë 3 karaktere |
| TC03 | Aplikacioni hapur | Email `gabim-email` | Mesazh email jo valid |
| TC04 | Ekziston email-i `arben@example.test` | Shto tjetër emër me të njëjtin email | Refuzohet si dublikatë |
| TC05 | Ekziston regjistrim | Ndrysho statusin në “Në pritje” | Ndryshimi ruhet |
| TC06 | Ekziston regjistrim | Fshi dhe konfirmo | Regjistrimi largohet |
| TC07 | Ka disa regjistrime | Kërko `Elira` | Shfaqet vetëm përputhja |
| TC08 | Ka statuse të ndryshme | Filtro “Aktiv” | Shfaqen vetëm aktivët |
| TC09 | Ka regjistrim të ri | Rifresko faqen | Regjistrimi mbetet në localStorage |
| TC10 | Aplikacioni hapur | Emër 60 karaktere dhe email me gjatësi kufitare | Input pranon maksimumin e përcaktuar; validimi ruan të dhënat e sakta |

## Klasat e ekuivalencës dhe vlerat kufitare – emri
- E pavlefshme: 0–2 karaktere.
- E vlefshme: 3–60 karaktere.
- E pavlefshme përtej kufirit: mbi 60 karaktere (input ka `maxlength=60`).
- Kufijtë për testim: 2, 3, 60 dhe 61 karaktere.

## Matrica e gjurmueshmërisë
| Kërkesa | Test cases |
|---|---|
| RF1 Shfaqja e listës | TC01, TC07 |
| RF2 Shtimi | TC01, TC02, TC03 |
| RF3 Ndryshimi | TC05 |
| RF4 Fshirja | TC06 |
| RF5 Kërkimi/filtrimi | TC07, TC08 |
| RF6 Statistika dhe ruajtja | TC08, TC09 |
