---
title: xv6 kernel extensions
summary: "Extended the xv6 kernel in C so users can recall commands, follow symbolic links and share memory between unrelated processes."
layer: kernel
stack: [C, xv6, x86]
context: Operating Systems course, RAF
repos:
  - label: Shell history
    url: https://github.com/vidanstojic/OS-HW1
  - label: Symbolic links
    url: https://github.com/vidanstojic/OS-HW2
  - label: Shared memory
    url: https://github.com/vidanstojic/OS-HW3
gallery:
  - src: ../../assets/projects/xv6-shared-memory.svg
    alt: Two processes whose page tables map the same physical page, found through a named shared memory registry
    caption: Named shared memory. The physical page is freed when the last process closes it.
featured: true
order: 3
---

## Console and file system

Implemented a circular history buffer that preserves unfinished input while the user browses earlier commands. Added a symlink system call, a depth limit for link resolution and a recursive disk usage utility.

## Shared memory

Created a registry of named objects. With `shm_open` and `shm_map`, unrelated processes can map the same physical pages with different permissions. Reference counting keeps the pages allocated until the last process releases them.
