---
title: Color histogram classifier
summary: "Built a Python classifier with a teammate to identify image categories from the distribution of RGB colors in CIFAR-10."
layer: data
stack: [Python, Functional programming]
team: Team of 2
context: Parallel Algorithms course, RAF
repo: https://github.com/vidanstojic/Parallel-algorithms
order: 70
gallery:
  - src: ../../assets/projects/histogram-classifier-pipeline.svg
    alt: "Classifier pipeline: CIFAR-10 images become RGB histograms averaged into class profiles; a new image is matched by cosine similarity"
    caption: "Training builds one profile per class; classifying picks the most similar profile."
---

## Building a class profile

Computed a three-dimensional RGB histogram for each training image and averaged the histograms within each class. We made the number of bins configurable to control how finely the classifier distinguishes colors.

## Classifying new images

Compared each image with the class profiles using cosine similarity and selected the closest match. We combined lazy iterators with `map`, `filter` and `reduce` to evaluate the dataset one image at a time without explicit loops.
