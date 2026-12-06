// unordered, key value pairs

// when you don't need order
// when you need fast access/insertion and removal

// Insertion - O(1)
// Removal - O(1)
// Searching - O(n)
// Access - O(1)


let instructor = {
    firstName: "Kelly",
    isInstructor: true,
    favouriteNumbers: [1, 2, 3, 4]
};

// Big O Object Methods
console.log(Object.keys(instructor)); // Big O(n)
console.log(Object.values(instructor)); // Big O(n)
console.log(Object.entries(instructor)); // Big O(n)
console.log(Object.hasOwnProperty("firstName"); // Big O(1)
