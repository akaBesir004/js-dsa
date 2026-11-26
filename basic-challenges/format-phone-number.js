function formatPhoneNumber(numbers) {
    const areaCode = numbers.slice(0, 3).join('');
    const centralOfficeCode = numbers.slice(3, 6).join('');
    const lineNumber = numbers.slice(6).join('');
    return `(${areaCode}) ${centralOfficeCode}-${lineNumber}`;
}

console.log(formatPhoneNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 0])); // (123) 456-7890