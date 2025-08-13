//array of words to choose from
const words = [
    "java", "javascript", "python", "pascal", "ruby", "perl", "swift", "kotlin",
];

//getting random word from the list
let randomIndex = Math.floor(Math.random() * words.length);
let selectedWord = words[randomIndex];
console.log(selectedWord);

//to store the already guessed letters
let guessedlist = [];

//for initial diaplay word
let displayWord = "";
for (let i = 0; i < selectedWord.length; i++) {
    displayWord += "_ ";
}
document.getElementById("displayWord").textContent = displayWord;

//function to  check guessed letter
function guessLetter() {
    let inputElement = document.getElementById("letter-input");

    //to check empty input
    if (!inputElement.value) {
        alert("Empty Input box.please add input letter");
        return;
    }
    let letter = inputElement.value.toLowerCase();

    //clear the input field
    inputElement.value ="";

    //check if the letter has already been guessed 
    if (guessedlist.includes(letter)) {
        alredy("you have already guessed that letter");
        return;
    }

    //add the letter to the guessed letters array
    guessedlist.push(letter);

    //update the word display based on the guessed letter
    let updatedDisplay ="";
    let allLettersGuessed = true;
    for (let i = 0; i < selectedWord.length; i++) {
        if (guessedlist.includes(selectedWord[i])) {
            updatedDisplay += selectedWord[i] + " ";
        } else {
            updatedDisplay += "_ ";
            allLettersGuessed = false;
        }
    }
    document.getElementById("displayWord")
    .textContent = updatedDisplay;

    //check if all letters have been guessed 
    if (allLettersGuessed) {
        alert("congratulations! You guessed the word correctly!");
    }
}
