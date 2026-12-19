---
summary: "Sa kolegom sam u Javi razvio desktop aplikaciju za izradu UML dijagrama klasa i mapa uma u okviru istog projekta."
team: Tim od 2
context: Predmet Dizajn softvera, RAF
gallery:
  - alt: "Dijagram klasa Classy Craft-a sa Composite stablom modela, State obrascem za alate na platnu i Command obrascem za poništavanje i ponavljanje"
    caption: "Osnovne klase: Composite za stablo projekta, State za alate na platnu, Command za undo i redo."
---

## Uređivanje dijagrama

Svaku izmenu predstavili smo komandom koja može da poništi sopstveni efekat. Pomoću obrasca State razdvojili smo ponašanje alata za izbor, crtanje i pomeranje na istom platnu.

## Organizacija projekta

Dijagrame smo grupisali u stablo pomoću obrasca Composite, a prikaze usklađivali pomoću obrasca Observer. Omogućili smo čuvanje UML datoteka i izvoz dijagrama u obliku slike.
