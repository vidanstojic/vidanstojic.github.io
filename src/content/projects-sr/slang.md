---
title: Slang kompajler i VM
summary: "Sa kolegom sam u Javi razvio kompajler i virtuelnu mašinu zasnovanu na steku za izvršavanje programa napisanih u jeziku Slang."
team: Tim od 2
context: Predmet Programski prevodioci, RAF
gallery:
  - alt: Lanac obrade od izvornog fajla, preko ANTLR parsera, konverzije CST-a u AST, provere tipova i generatora koda, do virtuelne mašine zasnovane na steku
    caption: Svaka faza, od izvornog koda do virtuelne mašine.
---

## Od izvornog koda do bajtkoda

Gramatiku smo definisali u ANTLR-u i stablo parsiranja preveli u apstraktno sintaksno stablo. Pre generisanja bajtkoda za svaku funkciju proverili smo tipove u deklaracijama, izrazima i pozivima funkcija.

## Izvršavanje

Pozive funkcija realizovali smo preko steka i omogućili pristup promenljivama iz spoljašnjih opsega. Za logičke izraze generisali smo uslovne skokove koji preskaču drugi operand kada prvi već određuje rezultat.
