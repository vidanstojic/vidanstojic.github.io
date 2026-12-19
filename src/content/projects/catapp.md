---
title: CatApp
summary: "Developed an Android catalog that lets users search cat breeds and browse cached breed information offline."
layer: mobile
stack: [Kotlin, Jetpack Compose, Hilt, Room, DataStore, Coroutines]
context: Mobile Application Development course, RAF
repo: https://github.com/vidanstojic/CatApp---Mobile-application-development
order: 40
gallery:
  - src: ../../assets/projects/catapp-dataflow.svg
    alt: "CatApp data flow from Compose screens through the ViewModel and repository to Room, TheCatAPI and DataStore"
    caption: "Unidirectional data flow. The UI reads only from Room; the network fills it once on first launch."
---

## Offline access

Loaded breed data from TheCatAPI into Room. Compose screens observe the database through a ViewModel, so a user can reopen a breed profile even without a connection.

## Navigation and profiles

Implemented search, photo previews and a full-screen gallery. Used DataStore for the local profile and Kotlin coroutines for background work.
