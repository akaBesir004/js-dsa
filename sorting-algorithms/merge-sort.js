function mergeSort(arr) {
  const auxiliary = new Array(arr.length);

  function sort(start, end) {
    if (start >= end) {
      return;
    }

    const middle = Math.floor((start + end) / 2);
    sort(start, middle);
    sort(middle + 1, end);
    merge(start, middle, end);
  }

  function merge(start, middle, end) {
    let left = start;
    let right = middle + 1;
    let index = start;

    while (left <= middle && right <= end) {
      if (arr[left] <= arr[right]) {
        auxiliary[index] = arr[left];
        left++;
      } else {
        auxiliary[index] = arr[right];
        right++;
      }
      index++;
    }

    while (left <= middle) {
      auxiliary[index] = arr[left];
      left++;
      index++;
    }

    while (right <= end) {
      auxiliary[index] = arr[right];
      right++;
      index++;
    }

    for (let i = start; i <= end; i++) {
      arr[i] = auxiliary[i];
    }
  }

  sort(0, arr.length - 1);
  return arr;
}

console.log(mergeSort([5, 3, 4, 1]));
