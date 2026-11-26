function sumOfEvenSquares(arr) {
    const evenSquares = arr.filter(num => num % 2 === 0).map((num) => num ** 2).reduce((acc, curr) => acc + curr, 0);
   
    return evenSquares 
}

console.log(sumOfEvenSquares([1, 2, 3, 4, 5])); // 20