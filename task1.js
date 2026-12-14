function isInvalidData(numbers) {       
    return !Array.isArray(numbers) || numbers.length === 0 || !numbers.every(Number.isFinite);    
}

function filterEvenNumbers(numbers) {
    if (isInvalidData(numbers)) {
        return "Wrong input data!";        
    }
    const evenNum = numbers.filter((number) => number % 2 === 0);
    return evenNum;
}

function mapSquareNumbers(numbers) {
    if (isInvalidData(numbers)) {
        return "Wrong input data!";        
    }
    const squareNum = numbers.map((number) => number ** 2);
    return squareNum;
}

function sumEvenNumbers(numbers) {
    if (isInvalidData(numbers)) {
        return "Wrong input data!";        
    }
    const evenSum = numbers.reduce((sum, currentNumber) => {
    if (currentNumber % 2 === 0) {
        sum += currentNumber;
    }
    return sum;
}, 0);
    return evenSum;
}

const numbers = [12, 7, 18, 5, 10, 3, 20];

console.log(`Initial array: ${numbers}`);

const evenNumbers = filterEvenNumbers(numbers);
console.log(`Filtered even numbers: ${evenNumbers}`);

const squareNumbers = mapSquareNumbers(evenNumbers);
console.log(`Mapped squares of even numbers: ${squareNumbers}`);

const evenSum = sumEvenNumbers(numbers);
console.log(`Sum of even numbers in array: ${evenSum}`);



