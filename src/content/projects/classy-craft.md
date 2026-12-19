---
title: Classy Craft
summary: "Built a Java desktop editor with a teammate for creating UML class diagrams and mind maps in the same project."
layer: desktop
stack: [Java, Maven, MVC]
team: Team of 2
context: Software Design course, RAF
repo: https://github.com/vidanstojic/Classy-Craft---Dizajn-softvera
order: 50
gallery:
  - src: ../../assets/projects/classy-craft-uml.svg
    alt: "Classy Craft class diagram with the Composite model tree, the State pattern for canvas tools and the Command pattern for undo and redo"
    caption: "Core classes: Composite for the project tree, State for canvas tools, Command for undo and redo."
---

## Editing a diagram

Represented each edit as a command that can reverse its own changes. We used the State pattern to give selection, drawing and movement tools separate behavior on the same canvas.

## Managing projects

Grouped diagrams in a tree using Composite and kept views in sync with Observer. We added support for saving diagrams as UML files and exporting images.
