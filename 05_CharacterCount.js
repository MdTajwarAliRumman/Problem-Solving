// Character Checking if they were Vowel or not
// Concepts: Character checking, condition inside loop

const text = "javascript"
let count = 0

for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === 'a' ||
        ch === 'e' ||
        ch === 'i' ||
        ch === 'o' ||
        ch === 'u'
    ) {
        count++;
    }
}
console.log("the vowel characters are: ", count)


// -----------------------------------------------------

const text2 = "Md Tajwar Ali Rumman"
let count2 = 0;

for (let i = 0; i < text2.length; i++) {
    const ch2 = text2[i]
    if (ch2 === 'a' ||
        ch2 === 'e' ||
        ch2 === 'i' ||
        ch2 === 'o' ||
        ch2 === 'u'
    ) {
        count2++
    }
}
console.log("Vowels are:", count2)