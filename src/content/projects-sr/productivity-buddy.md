---
summary: "Razvio sam JavaFX aplikaciju koja prati aktivne procese i prikazuje koliko vremena korisnik provodi u radu i razonodi."
context: Univerzitetski projekat
gallery:
  - alt: "Maven moduli ProductivityBuddy-ja: skener, servis podataka, analitika i JavaFX prikaz, sa JSON i CSV fajlovima na disku"
    caption: "Četiri Maven modula, svaki sa jednom odgovornošću. Registar u data-service modulu je zajedničko stanje."
---

## Praćenje procesa

Pomoću biblioteke OSHI očitavao sam procese u podesivim intervalima. Korisnik može da promeni prikazani naziv, dodeli kategoriju ili privremeno zaustavi merenje dok program nastavlja da radi.

## Čuvanje i izvoz podataka

Praćenje, čuvanje podataka, analizu i prikaz razdvojio sam u Maven module. Nazive, kategorije i ukupno vreme čuvam u JSON datoteci. Dodao sam praćenje spoljnih izmena datoteke i zakazani izvoz u CSV.
