// Q1. Add two Numbers 
let A1 = 2, B1 = 5;
function AddTwoNumbers(A, B) {
    return A + B;
}
console.log("Add:", AddTwoNumbers(A1, B1));


// Q2. Find if the conditions are obeyed or not? 
let A2 = 5, B2 = 3;
function Is_Valid(A, B) {
    return (A < 10 && A > B);
}
console.log("Valid:", Is_Valid(A2, B2));


// Q3.Check the conditions 
let A3 = 12, B3 = 20;
function Check(A, B) {
    return (A % 10 === 0 || B % 10 === 0);
}
console.log("Check:", Check(A3, B3));


// Q4.Find the first digit of a 4 digit number
let N4 = 4567;
function First_Digit(N) {
    return Math.floor(N / 1000);
}
console.log("First Digit:", First_Digit(N4));


// Q5.Find the last digit of a 4 digit number 
let N5 = 4567;
function Last_Digit(N) {
    return N % 10;
}
console.log("Last Digit:", Last_Digit(N5));


// Q6.Find the remainder 
let A6 = 2, B6 = 9;
function Find_the_remainder(A, B) {
    return B % A;
}
console.log("Remainder:", Find_the_remainder(A6, B6));


// Q7.Multiply two Numbers 
let A7 = 2, B7 = 5;
function Multiply_two_number(A, B) {
    return A * B;
}
console.log("Multiply:", Multiply_two_number(A7, B7));


// Q8. Marks Calculator
let A8 = 50, B8 = 20, C8 = 100;
function Sum(A, B, C) {
    return A + B + C;
}
function Average(A, B, C) {
    return ((A + B + C) / 3).toFixed(2);
}
console.log("Sum:", Sum(A8, B8, C8), "Average:", Average(A8, B8, C8));