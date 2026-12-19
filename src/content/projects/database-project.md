---
title: Interplanetary relocation database
summary: "Designed a MySQL database and Java desktop client for a fictional service that matches residents with housing and transport on other planets."
layer: data
stack: [Java, JDBC, MySQL]
context: Databases course, RAF
repo: https://github.com/vidanstojic/Data-Base-Project
order: 80
gallery:
  - src: ../../assets/projects/database-project-schema.svg
    alt: "Database schema with planets, missions, housing, journeys, residents, registered users, bought housing and bought tickets"
    caption: "The schema. Planets and registered users are the two hubs everything else points to."
---

## Finding a destination

Wrote parameterized SQL queries to filter planets and moons by temperature, gravity, atmosphere and safety record. The Java client binds the user’s choices through JDBC prepared statements.

## Booking and purchase history

Linked registered users to housing purchases and departure tickets. The dashboard brings both types of transaction together so residents can review their travel and housing arrangements.
