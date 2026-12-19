---
summary: "Razvio sam Android aplikaciju koja meri vreme provedeno u aplikacijama, ograničava njihovu upotrebu i blokira kratke snimke na YouTube-u i Instagramu."
team: Samostalno
context: Lični projekat, u pripremi za Google Play
gallery:
  - alt: Početni ekran sa dva dela, Screen Manager i Smart Alarms
    caption: "Početni ekran: vreme na ekranu i alarmi u jednoj aplikaciji."
  - alt: Pregled sa današnjim vremenom na ekranu, grafikonom po satima, najkorišćenijim aplikacijama i aktivnim zaštitama
    caption: "Pregled: današnje vreme na ekranu po satima i najkorišćenije aplikacije."
  - alt: Statistika vremena na ekranu po danu, nedelji i mesecu, sa grafikonom po satima i listom aplikacija
    caption: "Statistika po danu, nedelji i mesecu. Dodir na stubić prikazuje taj sat."
  - alt: "Ekran sa limitima: dnevni limiti, limiti sesija i rasporedi kao što su noćni fokus i radno vreme"
    caption: "Dnevni limiti, limiti sesija i rasporedi."
  - alt: Dnevni budžet za Shorts i Reels, jutarnja blokada posle buđenja i hitna pauza svih limita
    caption: "Blokada Shorts i Reels snimaka, jutarnja blokada i hitna pauza."
  - alt: Novi alarm sa tonom, jačinom, postepenim pojačavanjem, vibracijom i odlaganjem
    caption: "Pametni alarm koji počinje tiho i postepeno se pojačava."
  - alt: Podešavanja alarma sa misijom za buđenje (matematika, kucanje ili koraci), detoksom posle buđenja i proverom da ste zaista ustali
    caption: "Misije za buđenje, blokada aplikacija posle buđenja i provera „da li si ustao\"."
  - alt: Tok podataka od Android događaja korišćenja, preko rekonstrukcije sesija i satnih zbirova, do mehanizma pravila i ekrana za blokadu
    caption: Od sirovih Android događaja do odluke o blokadi. Narandžasti delovi su čist Kotlin, testiran bez emulatora.
---

## Merenje vremena

Na osnovu događaja iz Android servisa `UsageStatsManager` rekonstruisao sam sesije i u bazi Room sačuvao zbir za svaki sat. Ako neko koristi aplikaciju od 10:50 do 11:10, po deset minuta pripada svakom satu. Obradio sam i sesije koje traju tokom sinhronizacije ili pomeranja sata.

Pravila sam izdvojio u Kotlin modul koji testiram pomoću JUnit-a. Servis koji primenjuje dnevne limite, rasporede i ograničenja po sesiji čita iste podatke kao i grafikoni.

## Prepoznavanje kratkih snimaka

YouTube prikazuje natpis „Shorts” i dok korisnik gleda običan video. Zato sam proveru teksta zamenio proverom identifikatora plejera i uveo uslov da plejer zauzima najmanje 60% ekrana.

Proveru elemenata ekrana sam prebacio na pozadinsku nit. Dok je odgovarajuće pravilo aktivno, provera se pokreće najviše jednom u 750 ms. Dodao sam i pametni alarm koji tokom jutarnje rutine zadržava zabranu pristupa izabranim aplikacijama.

[Arhitektura](/sr/projects/focus-flow/architecture/) · [Dnevnik izmena](/sr/projects/focus-flow/changelog/) · [Privatnost](/sr/projects/focus-flow/privacy/)
