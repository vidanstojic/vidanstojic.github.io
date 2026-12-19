---
title: Baza za međuplanetarno preseljenje
summary: "Projektovao sam MySQL bazu i Java aplikaciju za zamišljeni servis preko kog korisnici biraju planetu, kupuju smeštaj i rezervišu prevoz."
context: Predmet Baze podataka, RAF
gallery:
  - alt: "Šema baze sa planetama, misijama, stambenim objektima, putovanjima, stanovnicima, registrovanim korisnicima, kupljenim objektima i kartama"
    caption: "Šema baze. Planete i registrovani korisnici su dva čvora na koja se sve ostalo oslanja."
---

## Izbor odredišta

Napisao sam parametrizovane SQL upite za filtriranje planeta i satelita po temperaturi, gravitaciji, atmosferi i bezbednosti. Java klijent prosleđuje izabrane vrednosti pomoću JDBC objekata tipa `PreparedStatement`.

## Rezervacije i kupovine

Povezao sam registrovane korisnike sa kupljenim stambenim prostorom i kartama za polazak. Na jednom ekranu korisnik može da pregleda obe vrste transakcija.
