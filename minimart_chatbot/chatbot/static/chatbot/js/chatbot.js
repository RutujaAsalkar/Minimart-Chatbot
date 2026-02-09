const btn = document.getElementById("chatbot-btn");
const box = document.getElementById("chatbot-box");
const input = document.getElementById("msg");
const chatArea = document.getElementById("chat-area");

btn.onclick = () => {
    box.style.display = box.style.display === "block" ? "none" : "block";
};

input.addEventListener("keypress", function (e) {
    if (e.key === "Enter" && input.value.trim() !== "") {

        let userMsg = input.value;
        chatArea.innerHTML += `<div><b>You:</b> ${userMsg}</div>`;

        fetch(`/get-response/?message=${userMsg}`)
            .then(response => response.json())
            .then(data => {
                chatArea.innerHTML += `<div><b>MiniMart:</b> ${data.reply}</div>`;
            });

        input.value = "";
    }
});
