// capitalize function that takes string and returns it with the first letter capitalized

function capitalize(str) {
    if (typeof str !== 'string' || str.length === 0) {
        return '';
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export { capitalize };

//A reverseString function that takes a string and returns it reversed.

function reverseString(str){
    if (typeof str!== 'string'|| str.length === 0){
        return '';
    }
    return str.split('').reverse().join('');
}

export { reverseString };

//A calculator object that contains functions for the basic operations: add, subtract, divide, and multiply. 
// Each of these functions should take two numbers and return the correct calculation.

const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    divide: (a, b) => {
        if (b === 0) {
            throw new Error("Cannot divide by zero");
        }
        return a / b;
    },
    multiply: (a, b) => a * b
}

export { calculator };

//A caesarcipher function that takes a string and a number and
// returns the string with each letter shifted by the number of positions in the alphabet.

function caesarcipher(str, shift) {
    if (typeof str !== 'string' || typeof shift !== 'number') {
        return '';
    }
    return str.split('').map(char => {
        if (char >= 'a' && char <= 'z') {
            return String.fromCharCode((char.charCodeAt(0) - 97 + shift) % 26 + 97);
        } else if (char >= 'A' && char <= 'Z') {
            return String.fromCharCode((char.charCodeAt(0) - 65 + shift) % 26 + 65);
        } else {
            return char;
        }
    }).join('');
}

export { caesarcipher };


//An analyzeArray function that takes an array of numbers and
// returns an object with the following properties: average, min, max, and length.

function analyzeArray(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        return {};
    }

    if (!arr.every(num => typeof num === "number")) {
        return {};
    }

    const sum = arr.reduce((sum, num) => sum + num, 0);

    const average = Math.round(sum / arr.length);

    const min = Math.min(...arr);
    const max = Math.max(...arr);
    const length = arr.length;

    return { average, min, max, length };
}

export { analyzeArray };