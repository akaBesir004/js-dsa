function reverseStringRecursion(str) {

    if (str === "") {
        return "";
    }

    return str[str.length - 1] + reverseStringRecursion(str.slice(0, str.length - 1));
}

console.log(reverseStringRecursion("hello world"));