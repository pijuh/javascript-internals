# JavaScript Internals #8: ESM vs CommonJS

JavaScript Internals · Episode 8 · Level 3

- Video: https://www.youtube.com/watch?v=7fwbiO70h_k
- Lesson page: https://academy.pijuh.com/courses/javascript-internals/episode/8

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

This lesson has npm packages. In each folder that has a `package.json`, run `npm install` first.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
# in cjs/
node main.js
node use-counter.js
node use-exports-mistake.js
node a.js
# in esm/
node main.mjs
node use-counter.mjs
node app.mjs
node a.mjs
node use-cjs.mjs
node use-cjs-fixed.mjs
# in mixed/
node report.js
node report-fixed.js
node load-esm.cjs
# in challenge/
node challenge.mjs
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node main.js
main.js: before require
price.js: running
main.js: after require
chai: 350 | same object? true
```

```
$ node use-counter.js
CommonJS count: 0
```


## Your turn

Open challenge/challenge.mjs. It imports b.mjs and c.mjs, and b.mjs also imports c.mjs. Each file logs its name. Predict every line, in order, then run it.

Hints:
- Imports are evaluated before the importing module's own code; Dependencies first, depth first; A module is evaluated only once

The answer is shown in **Practice Lab #5** and its code appears in [practice-lab/lab05](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
