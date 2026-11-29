// Send chat requests to the deployed Cloudflare Worker.
const WORKER_URL = "https://loreal-chatbot.beauty-advisor-demo-4827.workers.dev";
const MAX_HISTORY = 10;

// Keep recent successful exchanges in this tab for follow-up questions.
let history = [];
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatWindow = document.getElementById("chatWindow");
const latest = document.getElementById("latest");
const latestQuestion = document.getElementById("latestQuestion");
const chatStatus = document.getElementById("chatStatus");
const sendBtn = document.getElementById("sendBtn");

// Use textContent so typed questions and API replies appear as plain text.
function addMessage(role, message) {
  const bubble = document.createElement("div");
  bubble.className = `msg ${role}`;

  const label = document.createElement("strong");
  label.textContent = role === "user" ? "You" : "Beauty Advisor";
  const content = document.createElement("p");
  content.textContent = message;

  bubble.append(label, content);
  chatWindow.append(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

addMessage("ai", "Bonjour! I can help you explore L’Oréal makeup, skincare, haircare, and fragrance. What would you like to find today?");

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = userInput.value.trim();
  if (!question || sendBtn.disabled) return;
  if (!WORKER_URL) {
    chatStatus.textContent = "Add your deployed Cloudflare Worker URL in script.js to start chatting.";
    return;
  }

  // Update the latest question and wait for the reply before accepting another send.
  latest.hidden = false;
  latestQuestion.textContent = question;
  userInput.value = "";
  sendBtn.disabled = true;
  chatStatus.textContent = "Beauty Advisor is replying…";

  const messages = [...history, { role: "user", content: question }];
  try {
    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
      signal: AbortSignal.timeout(35000),
    });

    if (!response.ok) {
      chatStatus.textContent = response.status === 429
        ? "Too many messages. Wait a minute and try again."
        : "Beauty Advisor is unavailable right now. Try again shortly.";
      return;
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      chatStatus.textContent = "The reply was empty. Please try again.";
      return;
    }

    // Add the exchange only after it succeeds so retries do not duplicate questions.
    addMessage("user", question);
    addMessage("ai", reply);
    history = [...messages, { role: "assistant", content: reply }].slice(-MAX_HISTORY);
    chatStatus.textContent = "";
  } catch {
    chatStatus.textContent = "Couldn’t reach Beauty Advisor. Please try again.";
  } finally {
    // Restore a failed question unless the user has already started typing.
    if (chatStatus.textContent && !userInput.value) userInput.value = question;
    sendBtn.disabled = false;
    if (document.activeElement === document.body) userInput.focus();
  }
});
