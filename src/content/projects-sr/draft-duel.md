---
summary: "Razvio sam aukcijsku igru za dva igrača u Kotlin Multiplatformu. Svaki igrač ima 20 poena za kupovinu pet karata čije su ocene skrivene."
team: Samostalno
context: Lični projekat, u zatvorenom testiranju na Google Play-u
gallery:
  - alt: Početni ekran sa zelenim stolom za karte i četiri moda - protivnik, bot, isti telefon i prijatelj
    caption: Početni ekran. Svaki mod je brzi 1v1 duel.
  - alt: Ekran nove partije sa temama filmovi i hrana, unapred zadatim pravilima i kartama po ligama
    caption: Četiri teme, svaka sa svojom podlogom i paketom karata.
  - alt: Sopstvena pravila - poeni po igraču, broj karata, jednak broj karata, cena predaje i vreme poteza
    caption: Sopstvena pravila. Botovi su podešeni za Default i Classic.
  - alt: Izbor karata po kategoriji - Engleska, Francuska, Nemačka, Italija i Španija sa po 30 karata
    caption: Fudbalske karte dolaze iz pet liga, po 30 igrača.
  - alt: Stanja mehanizma partije - izvlačenje karte, licitiranje, biranje, dodeljeno, odbačeno i završeno
    caption: Mehanizam partije, karta po karta. Svaka strelica je čist prelaz stanja.
---

## Pravila partije

Licitiranje, proveru budžeta i bodovanje objedinio sam u Kotlin funkciji koja na osnovu trenutnog stanja i poteza računa sledeće stanje partije. Istu funkciju koriste interfejs, botovi i automatski testovi.

Ekrane za Android i iOS razvio sam u Compose Multiplatformu. Zvuk, vibracije i čuvanje podataka prilagodio sam svakoj platformi, a špilove sam generisao pomoću Python skripti.

## Balansiranje aukcije

U prvim verzijama najviše se isplatilo kupiti što više jeftinih karata. Ograničio sam tim na pet mesta, pa i najjeftinija karta zauzima mesto koje bi kasnije moglo da pripadne jačoj.

Razvio sam šest botova koji procenjuju vrednost karte prema statistici špila i preostalom budžetu po mestu. U simulacijama od po 1.000 partija za svaki par botova, prvi licitant je pobedio u oko 48% slučajeva. Android verzija je ušla u zatvoreno testiranje na Google Play-u.

Lokalno mogu da igraju dve osobe na jednom telefonu. U režimima za testiranje mrežne igre protivnika trenutno zamenjuje bot.

[Arhitektura](/sr/projects/draft-duel/architecture/) · [Strategije botova](/sr/projects/draft-duel/bots/) · [Dnevnik izmena](/sr/projects/draft-duel/changelog/) · [Privatnost](/sr/projects/draft-duel/privacy/)
