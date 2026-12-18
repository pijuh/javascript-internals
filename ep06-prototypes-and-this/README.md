# JavaScript Internals #6: Prototypes and this

JavaScript Internals · Episode 6 · Level 3

- Video: https://www.youtube.com/watch?v=Pdh1ppwY8a8
- Lesson page: https://academy.pijuh.com/courses/javascript-internals/episode/6

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v24.11.0.

Commands used in the lesson:

```
node prototype-basics.js
node this-rules.js
node class-prototype.js
node lost-this.js
node shared-or-copied.js
node challenge.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node prototype-basics.js
Cat makes a sound
speak is on cat itself: false
name is on cat itself: true
prototype link is Animal.prototype: true
```

```
$ node this-rules.js
method call: Pijuh
detached call: undefined
arrow function: undefined
call with an explicit this: Pijuh
```


## Your turn

Open challenge dot J S. Predict each of the three lines before you run it. Pay attention to who the other object borrows its method from.

Hints:
- describe lives on the prototype, shared by every Pot; other is a plain object that borrows the same function; Check which object is before the dot in each call

The answer is shown in **Practice Lab #4** and its code appears in [practice-lab/lab04](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
