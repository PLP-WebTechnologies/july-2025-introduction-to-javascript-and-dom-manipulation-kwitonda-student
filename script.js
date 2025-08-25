/***********************
 🎯 Part 1: Variables + Conditionals
************************/
let userName = null;  
let finalName = userName ?? "Sir or Madam";   // Use default if null
console.log(`Welcome, ${finalName}!`);

let age = 20;
if (age >= 18) {
    console.log("You are an adult and can use all tools.");
} else {
    console.log("You are under 18, limited access granted.");
}


/***********************
 ❤️ Part 2: Custom Functions
************************/

// Function 1: Calculate the square of a number
function squareNumber(num) {
    return num * num;
}
console.log(`The square of 10 is ${squareNumber(10)}`);

// Function 2: Toggle background color of body
function toggleBackground() {
    const body = document.body;
    body.style.backgroundColor =
        body.style.backgroundColor === "lightyellow" ? "#055a6b" : "lightyellow";
}


/***********************
 🔁 Part 3: Loops
************************/

// For loop: count from 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(`Counting: ${i}`);
}

// While loop: print even numbers up to 10
let num = 2;
while (num <= 10) {
    console.log(`Even Number: ${num}`);
    num += 2;
}


/***********************
 🌐 Part 4: DOM Interactions
************************/



// 1. Change text when clicking a button
const header = document.querySelector("header h1");
header.addEventListener("click", () => {
    header.textContent = "🚀 My Awesome Digital Skills";
});

// 2. Create a new paragraph in 'Learning' section
const learningSection = document.getElementById("learning");
const newParagraph = document.createElement("p");
newParagraph.textContent = "It makes things easier for me, being flexible and accessing my studies at any time!";
learningSection.appendChild(newParagraph);


// Wait until the DOM is fully loaded before creating the button
document.addEventListener("DOMContentLoaded", () => {
    const footer = document.querySelector("footer");
    const btn = document.createElement("button");
    btn.textContent = "Toggle Background";
    btn.style.marginTop = "1rem";
    footer.appendChild(btn);

    // Attach the click event AFTER button is created
    btn.addEventListener("click", toggleBackground);
});

