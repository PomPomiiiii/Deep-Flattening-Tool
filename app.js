function steamrollArray(arr) {
  let flattened = [];

  function flatten(item) {
    // Check if item is an array
    if (Array.isArray(item)) {
      // Recursively flatten each element
      for (let value of item) {
        flatten(value);
      }
    } else {
      // Push non-array values directly
      flattened.push(item);
    }
  }

  // Start flattening the original array
  flatten(arr);

  return flattened;
}

// Example tests
console.log(steamrollArray([[1], [], [2, [3]]])); 
// [1, 2, 3]

console.log(steamrollArray([1, {}, [3, [[4]]]])); 
// [1, {}, 3, 4]

console.log(steamrollArray(["baz", [1, 2], {}])); 
// ["baz", 1, 2, {}]