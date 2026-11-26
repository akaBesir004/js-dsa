function heapSort(arr) {
  function siftDown(root, end) {
    while (root * 2 + 1 <= end) {
      let child = root * 2 + 1;
      const rightChild = child + 1;

      if (rightChild <= end && arr[rightChild] > arr[child]) {
        child = rightChild;
      }

      if (arr[root] >= arr[child]) {
        return;
      }

      const temp = arr[root];
      arr[root] = arr[child];
      arr[child] = temp;
      root = child;
    }
  }

  for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
    siftDown(i, arr.length - 1);
  }

  for (let end = arr.length - 1; end > 0; end--) {
    const temp = arr[0];
    arr[0] = arr[end];
    arr[end] = temp;
    siftDown(0, end - 1);
  }

  return arr;
}

console.log(heapSort([5, 3, 4, 1]));
