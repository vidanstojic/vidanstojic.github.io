---
summary: "Razvio sam platformu za upravljanje simuliranim virtuelnim mašinama koristeći Angular, Kotlin i Spring Boot."
context: Predmet Napredno veb programiranje, RAF
gallery:
  - alt: Angular klijent poziva Spring Boot server sa JWT i AOP bezbednošću, RBAC-om, servisom za mašine, planerom i WebSocket kanalom nazad ka klijentu
    caption: Zahtevi prolaze kroz sopstveni JWT i AOP sloj; završene operacije se šalju nazad preko WebSocket-a.
---

## Asinhrone operacije

Pokretanje ili restartovanje mašine u simulaciji traje najmanje deset sekundi. Izvršavanje sam prebacio u pozadinu kako bi REST API odmah potvrdio prijem zahteva. Po završetku operacije server šalje novo stanje Angular klijentu preko WebSocket veze.

Omogućio sam zakazivanje pokretanja, gašenja i restartovanja. Ako mašina u zakazanom terminu ne može da izvrši operaciju, u dnevnik se upisuju identifikator mašine, operacija, vreme i razlog greške.

## Kontrola pristupa

Za autentifikaciju sam koristio JWT, a za proveru dozvola Spring AOP i refleksiju. Interfejs prikazuje dostupne akcije prema dozvolama korisnika. Server proverava svaki zahtev i kada stigne direktno do API-ja.

Dodao sam pretragu po nazivu, statusu i datumu kreiranja. Deaktivacijom mašine zadržava se zapis u bazi i sprečava dalje izvršavanje operacija.

[Arhitektura](/sr/projects/raf-cloud/architecture/) · [Dnevnik izmena](/sr/projects/raf-cloud/changelog/) · [Privatnost](/sr/projects/raf-cloud/privacy/)
