function highestScoringWord(str) {
    const words = str.split(" ");

    const scores = words.map((word) => {
        return word.split("").reduce((acc, char) => acc + (char.charCodeAt(0) - 96), 0);
    });

    const maxScore = Math.max(...scores);
    const maxIndex = scores.indexOf(maxScore);

    return words[maxIndex];
}

console.log(highestScoringWord("hello world my name is amar"));