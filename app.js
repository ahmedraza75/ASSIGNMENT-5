// Task 1: Forward Counting (For Loop)

for (let i = 1; i <= 20; i++) {
    console.log(i)
}

// Task 2: Backward Counting (For Loop)

for (let i = 20; i >= 1; i--) {
    console.log(i);
}

// Task 3: Even Numbers

for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Task 4: Odd Numbers

for (let i = 1; i <= 50; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

// Task 5: Forward Counting Using While Loop

let a = 1;

while (a <= 15) {
    console.log(a);
    a++;
}

// Task 6: Reverse Counting Using While Loop

let b = 15;

while (b >= 1) {
    console.log(b);
    b--;
}

// Task 7: Table Generator

let number = Number(prompt("Enter a number"));

for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}

// Task 8: Countdown Timer

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

console.log("Blast Off 🚀");

// Task 9: Dynamic Counting

let endNumber = Number(prompt("Enter the ending number"));

for (let i = 1; i <= endNumber; i++) {
    console.log(i);
}

// Task 10: Range Counter

let start = Number(prompt("Enter start number"));
let end = Number(prompt("Enter end number"));

if (start <= end) {
    for (let i = start; i <= end; i++) {
        console.log(i);
    }
} else {
    console.log("Start number should be less than or equal to end number.")
}