function validAnagrams(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }

    const sortedStr1 = str1.split("").sort().join("");
    const sortedStr2 = str2.split("").sort().join("");

    return sortedStr1 === sortedStr2;

}

function validAnagrams2(str1, str2) {
    const freqCount1 = str1.split("").reduce((acc, char) => {
        acc[char] = (acc[char] || 0) + 1;
        return acc;
    }, {});

    const freqCount2 = str2.split("").reduce((acc, char) => {
        acc[char] = (acc[char] || 0) + 1;
        return acc;
    }, {});

    for (let char in freqCount1) {
        if (freqCount1[char] !== freqCount2[char]) {
            return false;
        }   
    }
    
    return true;
}

console.log(validAnagrams2("listen", "silent")); // true
console.log(validAnagrams("hello", "world")); // false