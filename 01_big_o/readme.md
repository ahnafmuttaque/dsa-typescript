### Simplifying the Big O Notation
- O(2n) O(n)
- O(500) O(1)
- O(12n<sup>2</sup>) O(n<sup>2</sup>)
- O(n + 10) O(n)
- O(1000n + 50) O(n)
- O(n<sup>2</sup> + 5n + 8) O(n<sup>2</sup>)

### Some Rule of thumbs
- Arithmetic Operations are constant
- Variable assignments is constant
- Accessing elements in an array (by index) or object(by key) is constant
- In a loop, the complexity is the length of the loop times the complexity of whatever happens inside the loop


### Some examples
```typescript
    // BIG O(n)
    function logAtLeast5(n: number) {
        for (let i = 1; i <= Math.max(5, n); ++i) {
            console.log(i);
        }
    }
```

```typescript
    // BIG O(1)
    function logAtMost5(n: number) {
        for (let i = 1; i <= Math.min(5, n); ++i) {
            console.log(i);
        }
    }
```

### Space Complexity
the amount of memory need to be allocated to run the algorithm

## Auxilary Space Complexity
It refers to space required by the algorithm, not including space taken up by the inputs


## Rules of Thumbs
- Most primitives (booleans, numbers, undefined, null) are constant space
- String require O(n) space when n is the string length
- Reference types are generally O(n), where n is the length (for arrays) or the number of keys (for objects)


```typescript
    // auxilary space constant O(1)
    function sum(arr: Array<number>) {
        let total = 0;
        for (let i = 0; i < arr.length; ++i) {
            total += arr[i];
        }
    }
```


```typescript
    // auxilary space linear O(n)
    function doubled(arr: number[]) {
        let newArr: number[] = [];
        for (let i = 0; i < arr.length; ++i) {
            newArr.push(arr[i] * 2);
        }
        return newArr;
    }
```


### Logarithm Big O(logn) & Big O(nlogn)


### Summary
- To analyze the performance of an algorithm, we use Big O Notation
- Big O Notation can give us a high level understanding the time or space complexitiy of an algorithm
- Big O Notation doesn't care about precision, only about the general trends(linea? quadratic? constant?)
- The time or space complexity(as measured by Big O) depends only on the algorithm, not the hardware  used to run the algorithm
- Big O Notation is everywhere, so get lots of practice



