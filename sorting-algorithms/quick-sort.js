function quickSort(arr) {
  function sort(low, high) {
    let left = low;
    let right = high;
    const pivot = arr[Math.floor((low + high) / 2)];

    while (left <= right) {
      while (arr[left] < pivot) {
        left++;
      }

      while (arr[right] > pivot) {
        right--;
      }

      if (left <= right) {
        const temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
      }
    }

    if (low < right) {
      sort(low, right);
    }

    if (left < high) {
      sort(left, high);
    }
  }

  if (arr.length > 1) {
    sort(0, arr.length - 1);
  }

  return arr;
}

console.log(quickSort([5, 3, 4, 1]));
