---
title: Paralelna obrada slika
summary: "Sa kolegom sam razvio Python program koji paralelno obrađuje slike i povezuje svaki rezultat sa izvornom datotekom."
team: Tim od 2
context: Predmet Paralelni algoritmi, RAF
gallery:
  - alt: "Petlja komandi koja pokreće niti za add, process, delete i list, skup procesa koji primenjuje filtere i registar slika"
    caption: "Komande rade u nitima, filteri u skupu procesa, a svaki rezultat završava u registru."
---

## Paralelna obrada

Raspodelili smo slike na više procesa. Za konverziju u nijanse sive koristili smo ponderisani zbir RGB komponenti, za Gausovo zamućenje konvoluciju, a zatim smo omogućili i podešavanje osvetljenosti.

## Praćenje rezultata

Svaku obrađenu sliku povezali smo sa izvornom slikom i zadatkom koji ju je proizveo. U JSON registru čuvamo status, trajanje obrade, veličine datoteka i oznake za brisanje. Tako možemo da pratimo sve verzije slike kroz više obrada.
