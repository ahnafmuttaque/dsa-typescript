// creating pointers or values that correspond to an index or position and move towards the beginning
// end or middle based on a certain condition
// very efficient for solving problems with minimal space complexity as well

function sumZero(numArr: Array<number>): [number, number] {
    // initialize left and right pointer
    // loop until left < right
    for (let left = 0, right = numArr.length - 1; left < right;) {
        const sum = numArr[left] + numArr[right];
        if (sum === 0) {
            return [numArr[left], numArr[right]];
        } else if (sum > 0) {
            right--;
        } else {
            left++;
        }
    }
    throw new Error("there's no sumZero");
}

console.log(sumZero([-4, -3, -2, -1, 0, 2]));

// Implement a function called countUniqueValues, which accepts a sorted array
// and count the unique values in the array. There can be negative numbers in the array, but it will always be sorted

console.log("--countUniqueValues--");
function countUniqueValues(numArr: Array<number>): number {
    let uniqueCount = 0;
    let prev = null;
    for(const cur of numArr) {
        if (prev === cur) {
            continue;
        }
        uniqueCount++;
        prev = cur
    }
    return uniqueCount;
}

function countUniqueValuesCopy(numArr: Array<number>): number {
    let i = 0;
    for (let j = 1; j < numArr.length; ++j) {
        if(numArr[i] !== numArr[j]) {
           numArr[++i] = numArr[j];
        }
    }
    return numArr.length && i + 1;
}


console.log(countUniqueValues([1, 1, 1, 1, 1, 2])); // 2
console.log(countUniqueValues([1, 2, 3, 4, 4, 4, 7, 7, 12, 12, 13])); // 7
console.log(countUniqueValues([])); // 0
console.log(countUniqueValues([-2, -1, -1, 0, 1])); // 4

console.log("-- count unique values copy --");
console.log(countUniqueValuesCopy([1, 1, 1, 1, 1, 2])); // 2
console.log(countUniqueValuesCopy([1, 2, 3, 4, 4, 4, 7, 7, 12, 12, 13])); // 7
console.log(countUniqueValuesCopy([])); // 0
console.log(countUniqueValuesCopy([-2, -1, -1, 0, 1])); // 4

