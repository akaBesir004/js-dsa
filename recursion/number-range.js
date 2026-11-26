function numberRange(start, end) {
  if (start > end) {
    return [];
  }

  return [start, ...numberRange(start + 1, end)];
}

console.log(numberRange(1, 5)); // [1, 2, 3, 4, 5]
console.log(numberRange(3, 7)); // [3, 4, 5, 6, 7]
