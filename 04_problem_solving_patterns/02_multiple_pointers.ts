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

