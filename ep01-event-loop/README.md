# JavaScript Internals #1: The Event Loop

JavaScript Internals · Episode 1 · Level 3

- Video: https://www.youtube.com/watch?v=2oqTPYf_1Rw
- Lesson page: https://academy.pijuh.com/courses/javascript-internals/episode/1

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Commands used in the lesson:

```
node 01-call-stack.js
node 02-timeout-zero.js
node 03-micro-vs-macro.js
node 04-microtask-starves.js
node 05-next-tick.js
node 05-next-tick.mjs
node 06-async-await.js
node 06b-desugared.js
node 07-blocking.js
node 08-blocking-server.js
curl -s -w "fast took %{time_total}s\n" localhost:3000/
curl -s localhost:3000/block & sleep 0.2; curl -s -w "fast took %{time_total}s\n" localhost:3000/
node 09-puzzle.js
node challenge.mjs
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node 01-call-stack.js
1. script starts
2. inside main
3. inside greet
4. back in main: Hello, Seeker
5. script ends
```

```
$ node 02-timeout-zero.js
A: sync start
B: sync end
C: timeout callback
```


## Your turn

Predict all ten lines printed by challenge.js (Node only — it uses process.nextTick). Write your answer down, then run: node challenge.js

Hints:
- Sync first: which numbers print before any queue runs?
- Microtasks drain fully between the two timer callbacks
- A timer scheduled inside a microtask joins the task queue behind the others
- In a CommonJS file, Node runs nextTick callbacks after the current microtask drain

The answer is shown in **Practice Lab #1** and its code appears in [practice-lab/lab01](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
