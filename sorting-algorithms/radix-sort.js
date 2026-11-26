function radixSortNonNegative(arr) {
  let max = 0;

  for (const value of arr) {
    if (value > max) {
      max = value;
    }
  }

  const output = new Array(arr.length);

  for (let exponent = 1; Math.floor(max / exponent) > 0; exponent *= 10) {
    const counts = new Array(10).fill(0);

    for (const value of arr) {
      const digit = Math.floor(value / exponent) % 10;
      counts[digit]++;
    }

    for (let i = 1; i < counts.length; i++) {
      counts[i] += counts[i - 1];
    }

    for (let i = arr.length - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i] / exponent) % 10;
      output[--counts[digit]] = arr[i];
    }

    for (let i = 0; i < arr.length; i++) {
      arr[i] = output[i];
    }
  }

  return arr;
}

function radixSort(arr) {
  if (!arr.every(Number.isSafeInteger)) {
    throw new TypeError("Radix sort requires safe integers");
  }

  const negativeMagnitudes = [];
  const nonNegative = [];

  for (const value of arr) {
    if (value < 0) {
      negativeMagnitudes.push(-value);
    } else {
      nonNegative.push(value);
    }
  }

  radixSortNonNegative(negativeMagnitudes);
  radixSortNonNegative(nonNegative);

  let index = 0;

  for (let i = negativeMagnitudes.length - 1; i >= 0; i--) {
    arr[index] = -negativeMagnitudes[i];
    index++;
  }

  for (const value of nonNegative) {
    arr[index] = value;
    index++;
  }

  return arr;
}

console.log(radixSort([170, 45, 75, -90, -802, 24, 2, 66, -45]));
