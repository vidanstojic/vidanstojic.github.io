---
title: Proširenja xv6 kernela
summary: "Proširio sam jezgro sistema xv6 u C-u kako bi korisnici mogli da pregledaju istoriju komandi, koriste simboličke veze i dele memoriju između nezavisnih procesa."
context: Predmet Operativni sistemi, RAF
repoLabels: [Istorija komandi, Simbolički linkovi, Deljena memorija]
gallery:
  - alt: Dva procesa čije tabele stranica mapiraju istu fizičku stranicu, pronađenu preko registra imenovane deljene memorije
    caption: Imenovana deljena memorija. Fizička stranica se oslobađa kad je zatvori poslednji proces.
---

## Konzola i sistem datoteka

Istoriju komandi sam smestio u kružni bafer koji čuva započetu komandu dok korisnik pregleda prethodne. Dodao sam sistemski poziv za simboličke veze, ograničio dubinu praćenja veza i napisao alat za rekurzivni obračun zauzeća diska.

## Deljena memorija

Napravio sam registar imenovanih objekata. Pomoću poziva `shm_open` i `shm_map` nezavisni procesi mogu da mapiraju iste fizičke stranice sa različitim pravima pristupa. Brojač referenci omogućava oslobađanje stranice tek kada je otpusti poslednji proces.
