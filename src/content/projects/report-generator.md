---
title: Report generator
summary: "Built a Kotlin library and command-line tool that generate reports from SQL queries, CSV files or in-memory data."
layer: data
stack: [Kotlin, Gradle, SPI]
context: Software Components course, RAF
repo: https://github.com/vidanstojic/Implementation-of-report-generation-components-Software-component
gallery:
  - src: ../../assets/projects/report-generator-spi.svg
    alt: CLI and data sources feeding a reporting API that loads TXT, HTML and PDF, and Markdown implementations through SPI
    caption: Output formats are separate modules discovered at runtime.
order: 20
---

## Adding a format

Defined a reporting interface and packaged each renderer as a Gradle module. Java’s Service Provider Interface discovers installed formats at runtime, so the CLI can list them without maintaining its own registry.

## Consistent calculations

Moved totals, averages, counts and derived columns into a shared component. Changing a report from Markdown to PDF preserves the same calculations.
