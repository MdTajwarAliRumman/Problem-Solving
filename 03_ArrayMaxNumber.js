// Finding Max number using array
// Concepts: Array loop, arr.length, comparison

const array = [4, 2, 3, 24, 5, 66, 10]

let max = array[0]

for (let i = 1; i <= array.length; i++) {
    if (array[i] > max) {
        max = array[i]
    }
}
console.log("The max number is:", max)


// ---------------------------------------------


let arr = [2, 22, 4, 44, 5, 55]

let maxNumber = array[0]

for (let i = 1; i < array.length; i++) {
    if (arr[i] > maxNumber) {
        maxNumber = arr[i]
    }
}
console.log("max is: ", maxNumber)