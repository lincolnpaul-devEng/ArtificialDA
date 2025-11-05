document.addEventListener("DOMContentLoaded", function() {
    const userInput = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    userInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            const userText = userInput.value;
            userInput.value = "";
            
            // Display user message
            let userMessage = document.createElement("div");
            userMessage.textContent = "You: " + userText;
            chatBox.appendChild(userMessage);

            // Here you would send the userText to the backend 
            // and get a response from ADA
            let adaResponse = document.createElement("div");
            adaResponse.textContent = "ADA: Thinking...";
            chatBox.appendChild(adaResponse);
        }
    });
});
