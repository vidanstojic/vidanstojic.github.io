---
summary: "Razvio sam Android katalog za pretragu rasa mačaka i pregled sačuvanih podataka bez internet veze."
context: Predmet Razvoj mobilnih aplikacija, RAF
gallery:
  - alt: "Tok podataka u CatApp-u od Compose ekrana, preko ViewModel-a i repozitorijuma, do Room baze, TheCatAPI servisa i DataStore-a"
    caption: "Jednosmerni tok podataka. Interfejs čita samo iz Room baze, a mreža je popunjava jednom, pri prvom pokretanju."
---

## Rad bez interneta

Podatke sa servisa TheCatAPI sačuvao sam u bazi Room. Compose ekrani prate promene u bazi preko ViewModel-a, pa korisnik može ponovo da otvori opis rase i bez veze sa internetom.

## Pretraga i korisnički profil

Dodao sam pretragu, minijature fotografija i galeriju preko celog ekrana. Za lokalni profil koristio sam DataStore, a za rad u pozadini Kotlin korutine.
