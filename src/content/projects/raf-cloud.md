---
title: RAF Cloud
summary: "Developed a full-stack platform for managing simulated virtual machines with Angular, Kotlin and Spring Boot."
layer: services
stack: [Kotlin, Spring Boot, Angular, WebSocket, JWT, AOP]
context: Advanced Web Programming course, RAF
repo: https://github.com/vidanstojic/RAF-Cloud
gallery:
  - src: ../../assets/projects/raf-cloud-architecture.svg
    alt: Angular client calling a Spring Boot server with JWT and AOP security, RBAC, a machine service, a scheduler and a WebSocket channel back to the client
    caption: Requests pass a custom JWT and AOP layer; finished operations are pushed back over WebSocket.
featured: true
order: 2
---

## Asynchronous operations

Starting or restarting a machine takes at least ten seconds in the simulation. I moved these operations to background jobs so the REST API can acknowledge a request immediately. The server sends the new state to Angular over a WebSocket when the operation finishes.

Added a scheduler for start, stop and restart requests. If a machine cannot perform a scheduled operation, the error log records the machine, action, time and reason.

## Access control

Implemented JWT authentication and permission checks using Spring AOP and reflection. The dashboard exposes actions based on the user’s permissions, and the API checks each request independently.

Added filters for name, status and creation date. Deactivating a machine preserves its record and prevents further operations.

[Architecture](/projects/raf-cloud/architecture/) · [Changelog](/projects/raf-cloud/changelog/) · [Privacy](/projects/raf-cloud/privacy/)
