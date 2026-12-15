
const chatForm = document.getElementById("chat-form");

const questionInput = document.getElementById("question");

const messages = document.getElementById("messages");

const sendButton = document.getElementById("send-button");


// Add a message to the conversation
function addMessage(role, text, sources = []) {

    const row = document.createElement("div");

    row.className = `message ${role}`;

    const avatar = document.createElement("div");

    avatar.className = "avatar";

    avatar.textContent = role === "user" ? "YOU" : "AI";

    const content = document.createElement("div");

    content.className = "message-content";

    const bubble = document.createElement("div");

    bubble.className = "bubble";

    bubble.textContent = text;

    content.appendChild(bubble);

    // Display retrieved source documents
    if (sources.length > 0) {

        const sourceList = document.createElement("div");

        sourceList.className = "source-list";

        sources.forEach((source) => {

            const chip = document.createElement("span");

            chip.className = "source-chip";

            chip.textContent =
                `${source.source} · Chunk ${source.chunk}`;

            sourceList.appendChild(chip);

        });

        content.appendChild(sourceList);
    }

    row.appendChild(avatar);

    row.appendChild(content);

    messages.appendChild(row);

    row.scrollIntoView({
        behavior: "smooth",
        block: "end"
    });

    return row;
}


// Send question to FastAPI
chatForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const question = questionInput.value.trim();

    if (!question) return;

    // Display user message
    addMessage("user", question);

    questionInput.value = "";

    sendButton.disabled = true;

    sendButton.textContent = "Thinking...";

    // Show loading message
    const loadingMessage = addMessage(
        "assistant",
        "Searching your documents and preparing an answer..."
    );

    try {

        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: question
            })

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.detail || "Something went wrong."
            );
        }

        // Remove loading message
        loadingMessage.remove();

        // Display AI response and sources
        addMessage(
            "assistant",
            data.answer,
            data.sources || []
        );

    }

    catch (error) {

        loadingMessage.remove();

        addMessage(
            "assistant",
            "Error: " + error.message
        );

    }

    finally {

        sendButton.disabled = false;

        sendButton.textContent = "Send ↑";

        questionInput.focus();

    }

});


// Handle suggested questions
document.querySelectorAll(".suggestion").forEach((button) => {

    button.addEventListener("click", () => {

        questionInput.value = button.dataset.question;

        chatForm.requestSubmit();

    });

});
