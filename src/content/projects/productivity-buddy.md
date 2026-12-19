---
title: ProductivityBuddy
summary: "Developed a JavaFX desktop app that tracks running processes and reports time spent on work and leisure."
layer: desktop
stack: [Java 21, JavaFX, Maven, OSHI]
repo: https://github.com/vidanstojic/ProductivityBuddy
context: University project
order: 30
gallery:
  - src: ../../assets/projects/productivity-buddy-modules.svg
    alt: "ProductivityBuddy Maven modules: scanner, data service, analytics engine and JavaFX view, with JSON and CSV files on disk"
    caption: "Four Maven modules, one responsibility each. The registry in data-service is the shared state."
---

## Process tracking

Used OSHI to scan processes at a configurable interval. Users can rename an entry, assign a category or pause tracking while the program keeps running.

## Persistent reports

Separated scanning, storage, analytics and the interface into Maven modules. Saved aliases, categories and totals in JSON, watched for external edits and added scheduled CSV snapshots.
