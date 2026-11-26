function areAllCharsUnique(str) {

    const charCount = {};

    for (let i = 0; i < str.length; i++) {

        const char = str[i];

        if (charCount[char]) {
            return false;
        }

        charCount[char] = true;
    }

    return true
}

console.log(areAllCharsUnique("hello")); // false
console.log(areAllCharsUnique("world")); // true