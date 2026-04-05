// Function that displays a greeting message
function displayGreeting() {
    // Get user input
    const userName = document.getElementById("userNameInput").value || "Guest";
    const userAgeInput = document.getElementById("userAgeInput").value;
    const userAge = parseInt(userAgeInput);
    
    let message = `Hello, ${userName}!<br><br>`;
    
    // Condition that checks if the user is above 18 or not
    if (isNaN(userAge)) {
        message += "Please enter a valid age.<br><br>";
    } else if (userAge >= 18) {
        message += `You are ${userAge} years old, which means you are an adult. ✓<br><br>`;
    } else {
        message += `You are ${userAge} years old, which means you are a minor.<br><br>`;
    }
    
    // Loop that counts from 1 to 5
    message += "Counting from 1 to 5: ";
    for (let i = 1; i <= 5; i++) {
        message += i;
        if (i < 5) {
            message += ", ";
        }
    }
    message += "<br><br>";
    
    message += "Welcome to the demo!";
    
    // Display the message in the output box
    document.getElementById("output").innerHTML = message;
}

// Button event listener that triggers the function when clicked
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("greetBtn").addEventListener("click", displayGreeting);
    
    // Display initial greeting message
    document.getElementById("output").innerHTML = "Welcome! Enter your name and age, then click the button to see the greeting.";
});