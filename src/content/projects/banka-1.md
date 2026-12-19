---
title: Banka 1
summary: "Contributed to a student team developing Spring Boot services for bank accounts, payments, currency exchange and trading."
layer: services
stack: [Java 21, Spring Boot, Gradle, PostgreSQL, RabbitMQ, Docker, OpenAPI]
team: Team project
context: Team project, RAF
repo: https://github.com/vidanstojic/Banka-1-Backend
order: 10
gallery:
  - src: ../../assets/projects/banka-1-services.svg
    alt: "Banka 1 services: clients reach an Nginx API gateway that routes to Spring Boot services sharing PostgreSQL and RabbitMQ, with an observability stack"
    caption: "Services behind the API gateway. Accounts, cards, transfers, transactions and credits run in one banking service."
---

## Banking services

Our team used an API gateway to route requests to the appropriate service. The banking service groups accounts, cards, loans and transfers. PostgreSQL stores records and RabbitMQ carries messages between services.

## Team development

We used Docker Compose to run shared dependencies locally. Each service documented its endpoints and environment variables. Git hooks and GitHub Actions checked tests, code style, documentation and OpenAPI specifications.
