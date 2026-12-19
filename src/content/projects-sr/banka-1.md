---
summary: "U okviru studentskog tima učestvovao sam u razvoju Spring Boot servisa za upravljanje računima, plaćanja, menjačke poslove i trgovanje hartijama od vrednosti."
team: Timski projekat
context: Timski projekat, RAF
gallery:
  - alt: "Servisi Banke 1: klijenti stižu do Nginx API gateway-a koji prosleđuje zahteve Spring Boot servisima sa zajedničkim PostgreSQL-om i RabbitMQ-om, uz sistem za praćenje"
    caption: "Servisi iza API gateway-a. Računi, kartice, prenosi, transakcije i krediti rade u jednom bankarskom servisu."
---

## Bankarski servisi

Zahteve smo preko API prolaza usmeravali odgovarajućim servisima. Bankarski servis objedinjuje račune, kartice, kredite i transfere. Podatke smo čuvali u PostgreSQL bazi, a poruke između servisa razmenjivali preko RabbitMQ-a.

## Timski razvoj

Pomoću Docker Compose-a pokretali smo zajedničke servise lokalno. Za svaki servis dokumentovali smo API i promenljive okruženja. Git hooks i GitHub Actions pokretali su testove i proveravali stil koda, dokumentaciju i OpenAPI specifikacije.
