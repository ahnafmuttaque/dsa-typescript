// Arrays -> Ordered list

// When to use arrays
// When you need order, when you need fast access/insertion and removal(sort of...)

// Push -> Big O(1)
// Insertion At N, unshift -> Big O(n)
// Access -> Big O(1)
// Pop ->  Big O(1)
// Removal at N, shift ->  Big O(n)
// Searching -> Big O(n)

// Big O of Array Methods
let arr: any[] = [];
arr.push; // O(1)
arr.pop; // O(1)
arr.shift; // O(n)
arr.unshift; // O(n)
arr.concat; // O(n)
arr.slice; // O(n)
arr.splice; // O(n)
arr.sort; // O(n * logn)
// forEach/map/filter/reduce/some/every -> O(n)
