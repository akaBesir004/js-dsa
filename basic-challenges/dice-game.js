
function rollDice(){
    return Math.floor(Math.random() * 6) + 1;
}

function diceGame(num) {

    const results = [];

    for (let i = 0; i < num; i++) {
        const dice1 = rollDice();
        const dice2 = rollDice();

        const sum = dice1 + dice2;

        if (sum === 7 || sum === 11) {
            results.push("Win");
        }else if (sum === 2 || sum === 3 || sum === 12) {
            results.push("Lose");
        }else{
            results.push("Roll Again");
        }
    }
    
    return results;
}

console.log(diceGame(5)); // Example output: ["Win", "Lose", "Roll Again", "Win", "Lose"]