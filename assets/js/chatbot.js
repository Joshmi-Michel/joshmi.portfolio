
const toggle = document.getElementById("aiToggle");
const windowChat = document.getElementById("aiWindow");
const close = document.getElementById("aiClose");

const form = document.getElementById("aiForm");
const input = document.getElementById("aiInput");
const messages = document.getElementById("aiMessages");
const typing = document.getElementById("aiTyping");
const sendButton = document.getElementById("aiSend");

let conversation = [];
let busy = false;

// OUVRIR LE CHAT
function openChat() {
    windowChat.classList.add("active");
    windowChat.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    input.focus();
}

// FERMER LE CHAT
function closeChat() {
    windowChat.classList.remove("active");
    windowChat.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
}

toggle.addEventListener("click", () => {
    if (windowChat.classList.contains("active")) {
        closeChat();
    } else {
        openChat();
    }
});

close.addEventListener("click", closeChat);

// AFFICHER UN MESSAGE
function addMessage(text, type) {
    const message = document.createElement("div");

    message.className = `ai-message ${type}`;
    message.textContent = text;

    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;

    return message;
}

// ENVOYER UN MESSAGE
async function sendMessage(text) {

    if (busy || !text.trim()) return;

    busy = true;
    sendButton.disabled = true;
    input.disabled = true;

    // Afficher le message utilisateur
    addMessage(text, "user");

    // Afficher le chargement
    typing.hidden = false;
    messages.scrollTop = messages.scrollHeight;

    try {

        const response = await fetch(
            "/.netlify/functions/chatbot",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message: text,
                    history: conversation
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Erreur serveur");
        }

        // Ajouter le message à l'historique
        conversation.push({
            role: "user",
            content: text
        });

        conversation.push({
            role: "assistant",
            content: data.reply
        });

        // Garder seulement les 10 derniers messages
        conversation = conversation.slice(-10);

        // Afficher la réponse
        addMessage(data.reply, "bot");

    } catch (error) {

        console.error(error);

        addMessage(
            "Désolé, je ne peux pas répondre pour le moment. Veuillez réessayer.",
            "bot"
        );

    } finally {

        typing.hidden = true;
        busy = false;
        sendButton.disabled = false;
        input.disabled = false;
        input.focus();

    }
}

// FORMULAIRE
form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const text = input.value.trim();

    if (!text || busy) return;

    input.value = "";

    await sendMessage(text);

});

// QUESTIONS SUGGÉRÉES
document.querySelectorAll(".ai-suggestions button")
    .forEach(button => {

        button.addEventListener("click", () => {

            const question = button.dataset.question;

            sendMessage(question);

        });

    });

// TOUCHE ESCAPE
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeChat();
    }

});
