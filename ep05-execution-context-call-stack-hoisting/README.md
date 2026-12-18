# JavaScript Internals #5: Call Stack and Hoisting

JavaScript Internals · Episode 5 · Level 3

- Video: https://www.youtube.com/watch?v=CWJrj3YTNsA
- Lesson page: https://academy.pijuh.com/courses/javascript-internals/episode/5

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v24.11.0.

Commands used in the lesson:

```
node hoisting.js
node tdz.js
node hoisting-mistake.js
node call-stack.js
node stack-overflow.js
node challenge.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node hoisting.js
undefined
hello
function
hi
```

```
$ node call-stack.js
[ 'inner', 'middle', 'outer' ]
```


## Your turn

Open challenge dot J S. Predict all four lines before you run it, especially the one that catches an error.

Hints:
- Line one: var a is hoisted, but its value is not yet set; The function b is a declaration, so it works early; c is a function expression, so calling it early throws

The answer is shown in **Practice Lab #4** and its code appears in [practice-lab/lab04](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
