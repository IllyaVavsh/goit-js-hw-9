// task 1
function logItems(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`${i + 1} - ${array[i]}`);
  }
}

logItems(['Mango', 'Poly', 'Ajax']);

// task 2
function calculateEngravingPrice(message, pricePerWord) {
  const words = message.split(" ");
  return words.length * pricePerWord;
}

console.log(calculateEngravingPrice("Hello Teacher", 10));

// task 3
function findLongestWord(string) {
  const words = string.split(" ");
  let longestWord = words[0];

  for (let word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  return longestWord;
}

console.log(findLongestWord("twenty carrots are growing in my beautiful garden"));

// task 4
function formatString(string) {
  if (string.length <= 40) {
    return string;
  }

  return string.slice(0, 40) + "...";
}

console.log(formatString("This is a very very very very very long string example"));

// task 5
function checkForSpam(message) {
  const lowerCaseMessage = message.toLowerCase();

  return (
    lowerCaseMessage.includes("spam") ||
    lowerCaseMessage.includes("sale")
  );
}

console.log(checkForSpam("Amazing SALE today"));
console.log(checkForSpam("Hello friend"));

// task 6
let input;
const numbers = [];
let total = 0;

while (true) {
  input = prompt("Введіть число");

  if (input === null) {
    break;
  }

  const number = Number(input);

  if (isNaN(number)) {
    alert("Було введено не число, попробуйте ще раз");
    continue;
  }

  numbers.push(number);
}

if (numbers.length > 0) {
  for (let num of numbers) {
    total += num;
  }

  console.log(`Загальна сума чисел дорівнює ${total}`);
}