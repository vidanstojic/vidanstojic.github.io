---
title: Generator izveštaja
summary: "Razvio sam Kotlin biblioteku i alat za komandnu liniju koji generišu izveštaje iz SQL upita, CSV datoteka ili podataka u memoriji."
context: Predmet Softverske komponente, RAF
gallery:
  - alt: CLI i izvori podataka šalju podatke API-ju za izveštaje, koji preko SPI-ja učitava TXT, HTML i PDF, i Markdown implementacije
    caption: Izlazni formati su posebni moduli koji se pronalaze tokom izvršavanja.
---

## Dodavanje formata

Definisao sam zajednički interfejs za izveštaje i svaki format izdvojio u Gradle modul. Java SPI otkriva dostupne module pri pokretanju, pa alat može da prikaže spisak formata bez ručnog održavanja registra.

## Dosledni proračuni

Zbir, prosek, broj zapisa i izračunate kolone izdvojio sam u zajedničku komponentu. Isti proračuni važe za PDF, HTML, Markdown i običan tekst.
