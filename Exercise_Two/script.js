// ------------------------------
// Exercise 1 - Letter Grade
// ------------------------------

//Sir, The Exercise not mentioned about get a user input. so I will go with a default value.

let myScore = 85;

if (myScore > 90) {
    console.log("A");
} else if (myScore >= 80 && myScore <= 90) {
    console.log("B");
} else {
    console.log("C");
}


// ------------------------------
// Exercise 2 - Triangle Pattern
// ------------------------------

let triangleValue = "";

for (let i = 1; i <= 10; i++) {
    triangleValue = triangleValue + "2";
    console.log(triangleValue);
}


// ------------------------------
// Exercise 3 - Fibonacci Sequence
// ------------------------------

let num1 = 0;
let num2 = 1;
let nextNum;

for (let i = 1; i <= 5; i++) {
    if (i === 1) {
        console.log(num1);
    } else if (i === 2) {
        console.log(num2);
    } else {
        nextNum = num1 + num2;
        console.log(nextNum);
        num1 = num2;
        num2 = nextNum;
    }
}