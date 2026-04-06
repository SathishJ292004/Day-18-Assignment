console.log("For Loop: 1 to 10");
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

console.log("While Loop: 1 to 5");
let j = 1;
while (j <= 5) {
    console.log(j);
    j++;
}

console.log("Do-While Loop: 1 to 3");
let k = 1;
do {
    console.log(k);
    k++;
} while (k <= 3);

console.log("For Loop with continue and break");
for (let n = 1; n <= 10; n++) {
    if (n === 5) {
        continue;
    }
    if (n === 8) {
        break;
    }
    console.log(n);
}