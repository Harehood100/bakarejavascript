// Variable storing a user's name
const userName = "John Doe";

// Variable to store user age
const userAge = 25;

// Function that displays a greeting message
function displayGreeting() {
    let greetingMessage = `Hello, ${userName}!<br>`;
    
    // Condition checking if user is above 18 or not
    if (userAge >= 18) {
        greetingMessage += `You are ${userAge} years old - You are an adult. ✓<br>`;
    } else {
        greetingMessage += `You are ${userAge} years old - You are a minor.<br>`;
    }
    
    // Loop that counts from 1 to 5
    greetingMessage += `Count: `;
    for (let i = 1; i <= 5; i++) {
        greetingMessage += i;
        if (i < 5) {
            greetingMessage += ", ";
        }
    }
    greetingMessage += "<br>";
    
    // Display the message
    document.getElementById("output").innerHTML = greetingMessage;
}

// Button event listener that triggers the function when clicked
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("greetBtn").addEventListener("click", displayGreeting);
});
