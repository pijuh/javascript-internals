# JavaScript Internals #7: Promises and Microtasks

JavaScript Internals · Episode 7 · Level 3

- Video: https://www.youtube.com/watch?v=23S7-YkuXSg
- Lesson page: https://academy.pijuh.com/courses/javascript-internals/episode/7

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
node order.js
node order.mjs
node states.js
node chain.js
node drain.js
node starve.js
node await-order.js
node return-promise.js
node combinators.js
node unhandled.js
node handled.js
node challenge.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node order.js
A: sync start
F: sync end
E: nextTick
C: promise then
D: queueMicrotask
B: setTimeout
```

```
$ node order.mjs
A: sync start
F: sync end
C: promise then
D: queueMicrotask
E: nextTick
B: setTimeout
```


## Your turn

Open challenge.js. It mixes setTimeout, an async function with await, a then, and process.nextTick. Predict all six lines, in order, before you run it.

Hints:
- Sync code first, including main() up to its await; In a CommonJS file, nextTick runs before promise callbacks; Microtasks run in the order they were queued; the timer is last

The answer is shown in **Practice Lab #5** and its code appears in [practice-lab/lab05](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
