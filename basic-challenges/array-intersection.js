function arrayIntersection(arr1, arr2) {
    const intersection = [];

    for (let i = 0; i < arr1.length; i++) {

        if(arr2.includes(arr1[i]) && !intersection.includes(arr1[i])) {
            intersection.push(arr1[i]);
        }
    }

    return intersection;
}


console.log(arrayIntersection([1, 2, 3, 4], [3, 4, 5, 6])); // [3, 4]
