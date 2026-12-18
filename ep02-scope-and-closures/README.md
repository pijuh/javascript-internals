# JavaScript Internals #2: Scope and Closures

JavaScript Internals · Episode 2 · Level 3

- Video: https://www.youtube.com/watch?v=qj_A5oh9sPw
- Lesson page: https://academy.pijuh.com/courses/javascript-internals/episode/2

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Commands used in the lesson:

```
node 01-lexical-scope.js
node 02-block-vs-function.js
node 03-tdz.js
node 04-counter.js
node 05-factory.js
node 06-memoize.js
node 07-loop-bug.js
node 07b-loop-fix-let.js
node 07c-loop-fix-function.js
node --expose-gc 08-memory.js
node --expose-gc 08b-memory-no-sibling.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node 01-lexical-scope.js
showPlace sees: global
```

```
$ node 02-block-vs-function.js
var lives in the function
undefined undefined
```


## Your turn

Predict all five lines printed by challenge.js, then run: node challenge.js

Hints:
- How many i variables does the for loop in makeBank create?
- What is i when run() calls the actions?
- Do a and b share a balance?
- Is balance a property of the returned object?

The answer is shown in **Practice Lab #2** and its code appears in [practice-lab/lab02](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
