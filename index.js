// ==========================
// PROBLEM 1: SUM OF DISTINCT ELEMENTS
// ==========================

function sumDistinctElements(set1, set2) {
    let sum = 0;

    // Add elements from set1 not in set2
    for (let i = 0; i < set1.length; i++) {
        if (!set2.includes(set1[i])) {
            sum += set1[i];
        }
    }

    // Add elements from set2 not in set1
    for (let i = 0; i < set2.length; i++) {
        if (!set1.includes(set2[i])) {
            sum += set2[i];
        }
    }

    return sum;
}

// Example usage Problem 1
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];
console.log("---- Problem 1 ----");
console.log("Set 1:", set1);
console.log("Set 2:", set2);
console.log("Sum of distinct elements:", sumDistinctElements(set1, set2)); // 13

// ==========================
// PROBLEM 2: DOT PRODUCT AND ORTHOGONALITY
// ==========================

// Dot product function
function dotProduct(v1, v2) {
    let ps = 0; // scalar product variable
    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }
    return ps;
}

// Function to check orthogonality for multiple vector pairs
function checkOrthogonal(vectors1, vectors2) {
    for (let i = 0; i < vectors1.length; i++) {
        const v1 = vectors1[i];
        const v2 = vectors2[i];
        const product = dotProduct(v1, v2);
        if (product === 0) {
            console.log(`Vector pair ${i + 1} is orthogonal.`);
        } else {
            console.log(`Vector pair ${i + 1} is NOT orthogonal.`);
        }
    }
}

// Example usage Problem 2
const vectors1 = [
    [1, 0, 0],
    [1, 2, 3]
];

const vectors2 = [
    [0, 1, 0],
    [3, -2, 1]
];

console.log("\n---- Problem 2 ----");
console.log("Vector pairs:");
for (let i = 0; i < vectors1.length; i++) {
    console.log(`Pair ${i + 1}:`, vectors1[i], vectors2[i]);
}
checkOrthogonal(vectors1, vectors2);
