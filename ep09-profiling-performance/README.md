# JavaScript Internals #9: Profiling Performance

JavaScript Internals · Episode 9 · Level 3

- Video: https://www.youtube.com/watch?v=8VeMhrWH1iY
- Lesson page: https://academy.pijuh.com/courses/javascript-internals/episode/9

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Browser pages: open `page/index.html` in your browser (double-click it, or use VS Code Live Server).

Commands used in the lesson:

```
node slow.js
node fast.js
node top-functions.js profiles/*.cpuprofile
node warmup.js
node challenge.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node slow.js
uniqueSlow: 219.409ms
unique ids: 10000
```

```
$ node fast.js
uniqueFast: 2.573ms
unique ids: 10000
```


## Your turn

Open challenge.js. The report takes about 80 ms here. Profile it with node --cpu-prof, find the hot function, and make it at least ten times faster with the same output.

Hints:
- Read self time: which function holds most samples?; customers.find scans the array for every order; Build a Map of id → customer once, then use get

The answer is shown in **Practice Lab #5** and its code appears in [practice-lab/lab05](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
