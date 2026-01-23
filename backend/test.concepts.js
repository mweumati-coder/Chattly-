// 1. DATA TYPES & 3. OPERATORS (=)
const appName = "Chatty-Invention"; // String
let userPoints = 100;               // Integer (Number)
let isOnline = true;                // Boolean

// 5. ARRAYS
let messageHistory = ["Hi Gem!", "Working on my app!", "Short msg"];

// 4. FUNCTIONS
function processMessage(user, text) {
  console.log("--- Processing New Message ---");

  // 3. OPERATORS (+, ==, <) & 2. CONDITIONS (If-Else)
  if (text.length == 0) {
    return "Error: Cannot send empty message.";
  }

  // 2. CONDITIONS (If)
  if (text.length > 20) {
    return "Error: Message is too long!";
  }

  // 3. OPERATORS (+=)
  userPoints += 5; // Reward user for sending a message
  
  return user + " sent: " + text;
}

// 2. CONDITIONS (For Loop) - Printing message history
console.log("Printing previous messages from " + appName + ":");

for (let i = 0; i < messageHistory.length; i++) {
  // Accessing array items with [i]
  console.log("History Item " + (i + 1) + ": " + messageHistory[i]);
}

// 2. CONDITIONS (While Loop) - Simulating a "Loading" status
let loadingPercent = 0;
while (loadingPercent < 100) {
  loadingPercent += 50; // Math operators
  console.log("App loading... " + loadingPercent + "%");
}

// Running our function
let result = processMessage("Developer", "Building my GitHub!");
console.log(result);
console.log("Current Points: " + userPoints);