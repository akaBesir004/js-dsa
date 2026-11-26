function findMissingLetter(arr) {

    const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const startIndex = alphabet.indexOf(arr[0]);
    const endIndex = alphabet.indexOf(arr[arr.length - 1]);

    for (let i = startIndex; i <= endIndex; i++) {
        if (!arr.includes(alphabet[i])) {
            return alphabet[i];
        }

    }

}

console.log(findMissingLetter(['a', 'b', 'c', 'e'])); // 'd'