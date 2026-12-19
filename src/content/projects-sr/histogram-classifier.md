---
title: Klasifikator po histogramu boja
summary: "Sa kolegom sam razvio klasifikator koji određuje kategoriju slike na osnovu raspodele RGB boja u skupu CIFAR-10."
team: Tim od 2
context: Predmet Paralelni algoritmi, RAF
gallery:
  - alt: "Tok klasifikatora: CIFAR-10 slike postaju RGB histogrami koji se usrednjavaju u profile klasa, a nova slika se poredi kosinusnom sličnošću"
    caption: "Učenje pravi po jedan profil za svaku klasu, a klasifikacija bira najsličniji profil."
---

## Formiranje profila klase

Za svaku sliku iz skupa za obuku izračunali smo trodimenzionalni RGB histogram. Usrednjavanjem histograma dobili smo profil svake klase. Podesiv broj intervala određuje koliko fino klasifikator razlikuje nijanse.

## Klasifikacija novih slika

Kosinusnom sličnošću uporedili smo histogram nove slike sa profilima klasa i izabrali najsličniji. Pomoću iteratora i funkcija `map`, `filter` i `reduce` obrađujemo sliku po sliku bez eksplicitnih petlji.
