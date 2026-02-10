// Concepts: Looping backward, string indexing
// Reversed word 

const word = "Hello";
let reversed = "";

for (let i = word.length - 1; i >= 0; i--) {
    reversed = reversed + word[i];
}
console.log("Reversed word is:", reversed)


// ---------------------------------------------

const words = "Tajwar";
let reversedWord = ""

for (let i = words.length - 1; i >= 0; i--) {
    reversedWord = reversedWord + words[i]
}
console.log("the word is:", reversedWord)


