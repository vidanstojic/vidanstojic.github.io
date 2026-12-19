---
title: Slang compiler and VM
summary: "Built a compiler and a stack-based virtual machine in Java with a teammate to run programs written in Slang."
layer: compilers
stack: [Java, ANTLR]
team: Team of 2
context: Programming Translators course, RAF
repo: https://github.com/vidanstojic/Slang-compiler-Compilers-
gallery:
  - src: ../../assets/projects/slang-pipeline.svg
    alt: Pipeline from source file through ANTLR parser, CST to AST conversion, type checker and code generator to a stack virtual machine
    caption: Every stage from source code to the virtual machine.
featured: true
order: 4
---

## From source to bytecode

Defined the grammar in ANTLR and converted the parse tree into a typed abstract syntax tree. We checked declarations, expressions and function calls before generating bytecode for each function.

## Execution

Implemented function calls on a stack and tracked references to variables in enclosing scopes. For logical expressions, conditional jumps skip the second operand when the first already determines the result.
