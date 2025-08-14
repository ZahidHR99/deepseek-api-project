const API_KEY = "sk-b5255279101b4e5682855ccb40e25610"; // 🔴 Replace with your actual API key
const API_URL = "https://api.deepseek.com/v1/chat/completions"; // Check the correct API endpoint

const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// Function to add a message to the chat box
function addMessage(role, content) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", `${role}-message`);
    messageDiv.textContent = content;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll to latest message
}

// Function to call DeepSeek API
async function callDeepSeekAPI(userMessage) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "deepseek-chat", // Check available models
                messages: [
                    { role: "user", content: userMessage }
                ]
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        const botReply = data.choices[0].message.content;
        addMessage("bot", botReply);
    } catch (error) {
        console.error("Error calling API:", error);
        addMessage("bot", "Sorry, I couldn't fetch a response. Please try again.");
    }
}

// Event listener for the send button
sendBtn.addEventListener("click", async () => {
    const message = userInput.value.trim();
    if (!message) return;

    addMessage("user", message);
    userInput.value = ""; // Clear input

    // Call API
    await callDeepSeekAPI(message);
});

// Allow pressing "Enter" to send
userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendBtn.click();
    }
});