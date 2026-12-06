console.log("Hello, Big O");

function addUpToSlower(n: number): number {
  let total = 0;
  for (let i = 1; i <= n; ++i) {
    total += i;
  }
  return total;
}

console.log(addUpToSlower(23));

function addUpToFaster(n: number): number {
  return (n * (n + 1)) / 2;
}
console.log(addUpToFaster(23));

let t1 = performance.now();

console.log(addUpToSlower(10000000000));

let t2 = performance.now();

console.log(`Time Elapsed: ${(t2 - t1) / 1000} seconds`);


