---
title: Parallel image processing
summary: "Built a Python batch processor with a teammate to apply image filters across multiple processes and trace each output to its source."
layer: data
stack: [Python, multiprocessing, JSON]
team: Team of 2
context: Parallel Algorithms course, RAF
repo: https://github.com/vidanstojic/Parallel-algorithms-first
order: 60
gallery:
  - src: ../../assets/projects/parallel-image-processing-flow.svg
    alt: "Command loop starting threads for add, process, delete and list, a process pool applying filters, and an image registry"
    caption: "Commands run in threads, filters run in a process pool, and every result lands in the registry."
---

## Parallel filters

Distributed batches across worker processes. We converted RGB values to grayscale using weighted luminance, applied a convolution kernel for Gaussian blur and adjusted brightness.

## Tracking results

Linked each output to its input and the task that produced it. The JSON registry records status changes, execution time, file sizes and pending removals so we can trace an image through several processing runs.
