# JavaScript Internals #4: Memory and Garbage Collection

JavaScript Internals · Episode 4 · Level 3

- Video: https://www.youtube.com/watch?v=ahhvt8JAA98
- Lesson page: https://academy.pijuh.com/courses/javascript-internals/episode/4

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v24.11.0.

Commands used in the lesson:

```
node weakref-collected.js
node --expose-gc weakref-collected.js
node --expose-gc reachable-vs-garbage.js
node unbounded-cache.js
node --expose-gc heap-check.js
node challenge.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node --expose-gc weakref-collected.js
collected
```

```
$ node --expose-gc reachable-vs-garbage.js
kept: still alive
dropped: collected
holder still has it: kept
```


## Your turn

Open challenge dot J S. The cache size is 100. Predict the output, run it, then change the size to 10 and predict again.

Hints:
- The newest id is always 9999, because the loop runs to 9999; Only the length of the bounded array changes; Expected at size 10: 10 entries, newest id 9999

The answer is shown in **Practice Lab #4** and its code appears in [practice-lab/lab04](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
