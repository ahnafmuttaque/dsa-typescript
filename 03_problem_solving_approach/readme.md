### Algorithm & Problem Solving Approach

## What is an Algorithm?

A process or set of steps to accomplish a certain task.

## Why do i need to know this?

Almost everything that you do in programming involves some kind of algorithm.
It's the foundation for being a successful problem solver and developer and more.

## How do you improve?

1. Devise a plan for solving problems
2. Master common problem solving patterns

## Problem solving

- Understand the problem
- Explore Concrete Examples
- Break it down
- Solve/Simplify
- Look back & Refactor

# Understand the Problem

- Can I restate the problem in my own words?
- What are the inputs that go into the problem?
- What are the outputs that should come from the solution to the problem?
- Can the outputs be determined from the inputs? In other words, do i have enough information to solve the problem? (You may not be able to answer the problem. That's okay; it's still worth considering the question at this early stage).
- How should i label the important pieces of data that are a part of the problem?

---

# Explore Concrete Examples

- Start with Simple Examples
- Progress to More Complex Examples
- Explore Examples with Empty Inputs
- Explore Examples with Invalid Inputs

_**Examples**_
charCount("aaaa"); // {a: 4}
charCount("hello"); // {h:1, e:1, l:2, o:1}
charCount("my phone number is 182763");
charCount("Hello hi");
charCount("");
charCount(32);

# Break It Down

Explicitly write out the steps you need to take

_**Examples**_

```typescript
function charCount(str: string): Record<string, number> {
  // make object to return at end
  // loop over string, for each character ...
  // if char is a number/letter AND is a key in object, add one to count
  // if char is a number/letter AND not in object, set value to one
  // if character is something else (space, period, etc.) don't do anything
  // return the object
}
```

# Solve/Simplify

solve the problem, if you can't solve a simpler problem

- Find the core difficulty in what you're trying to do
- Temporarily ignore that difficulty
- Write a simplified solution
- Then incorporate that difficulty back in

```typescript
function charCount(str: string): Record<string, number> {
  var result: Record<string, number> = {};
  for (var i = 0; i < str.length; ++i) {
    var char = str[i].toLowerCase();
    if (result[char] > 0) {
      result[char] += 1;
    } else {
      result[char] = 1;
    }
  }
}
```

# Look Back & Refactor

- Can you check the result?
- Can you derive the result differently?
- Can you understand it at a glance?
- Can you use the result or method for some other problems?
- Can you improve the performance of your solution?
- Can you think of other ways to refactor?
- How have other people solved this problem?

```typescript
function charCount(str: string): Record<string, number> {
  var obj: Record<string, number> = {};
  for (var char of str) {
    if (isAlphaNumeric(char)) {
      char = char.toLowerCase();
      obj[char] = ++obj[char] || 1;
    }
  }
}

function isAlphaNumeric(char: string): boolean {
  var code = char.charCodeAt(0);
  if (
    !(code > 47 && code < 58) &&
    !(code > 64 && code < 91) &&
    !(code > 96 && code < 123)
  ) {
    return true;
  }
  return false;
}
```
