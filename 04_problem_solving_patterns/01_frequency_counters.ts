// this pattern uses objects or sets to collect values/frequencies of values
// this can often avoid the need for nested loops or O(N^2) operations with arrays/strings

// write a function called same, which accepts two arrays
// the function should return true if every value in the array has it's corresponding value squared in the second array. The frequency of values must be the same

function same(arr1: Array<number>, arr2: Array<number>): boolean {
    if (arr1.length !== arr2.length) return false;
    const frequencies = new Map<number, number>();
    for (const num of arr1) {
        frequencies.set(num ** 2, frequencies.get(num) ?? 1);
    }
    for (const num of arr2) {
        // look for num in frequencies
        // if not found return false
        if (!frequencies.get(num)) {
            return false;
        }
        // if found then subtract one from it
        frequencies.set(num, frequencies.get(num)! - 1);
    }
    for (const frequency of frequencies.values()) {
        if (frequency !== 0) {
            return false;
        }
    }
    return true;
}

console.log(same([1, 2, 3], [4, 1, 9])); // true
console.log(same([1, 2, 3], [1, 9])); // false
console.log(same([1, 2, 1], [4, 4, 1])); // false

console.log("--- Same Copy --");

function sameCopy(arr1: Array<number>, arr2: Array<number>): boolean {
    if (arr1.length !== arr2.length) {
        return false;
    }
    const frequencies = new Map<number, number>();
    for (let i = 0; i < arr1.length; ++i) {
        const arr1El = arr1[i];
        const arr2El = arr2[i];

        if (arr1El ** 2 === arr2El) continue;

        frequencies.set(arr1El ** 2, (frequencies.get(arr1El ** 2) ?? 0) + 1);

        frequencies.set(arr2El, (frequencies.get(arr2El) ?? 0) - 1);
    }

    for (const frequency of frequencies.values()) {
        if (frequency !== 0) {
            return false;
        }
    }
    return true;
}

console.log(sameCopy([1, 2, 3], [4, 1, 9])); // true
console.log(sameCopy([1, 2, 3], [1, 9])); // false
console.log(sameCopy([1, 2, 1], [4, 4, 1])); // false

// valid anagrams
// Given two strings, write a function to determine if the second string is an anagram of the first.
// An anagram is a word, phrase, or name formed by rearranging the letters fo another, such as cinema, formed from iceman

console.log("--valid anagram--");

function validAnagram(strone: string, strtwo: string): boolean {
    if (strone.length !== strtwo.length) {
        return false;
    }
    const charFrequencies = new Map<string, number>();
    for (let i = 0; i < strone.length; ++i) {
        const charone = strone[i];
        const chartwo = strtwo[i];
        charFrequencies.set(charone, (charFrequencies.get(charone) ?? 0) + 1);
        charFrequencies.set(chartwo, (charFrequencies.get(chartwo) ?? 0) - 1);
    }
    for (const frequency of charFrequencies.values()) {
        if (frequency !== 0) {
            return false;
        }
    }
    return true;
}

console.log(validAnagram("", "")); // true
console.log(validAnagram("aaz", "zza")); // false
console.log(validAnagram("anagram", "nagaram")); // true
console.log(validAnagram("rat", "car")); // false
console.log(validAnagram("awesome", "awesom")); // false
console.log(validAnagram("qwerty", "qeywrt")); // true
console.log(validAnagram("texttwisttime", "timetwisttext")); // true
