const API_KEY = "AIzaSyBnc6-QYIr9iRJYxoCQ_DuXhgQsrs7QJuw"; // <-- Put your API key here
const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const themeToggle = document.getElementById("themeToggle");


sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    
    chatBox.innerHTML += `<div class="message user-message">${message}</div>`;
    userInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    
    try {
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: message }] }]
            })
        });
        const data = await res.json();
        const botResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

        chatBox.innerHTML += `<div class="message bot-message">${botResponse}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    } catch (err) {
        chatBox.innerHTML += `<div class="message bot-message">Error: ${err.message}</div>`;
    }
}


themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeToggle.textContent = document.body.classList.contains("light-mode") ? "☀️" : "🌙";
});
