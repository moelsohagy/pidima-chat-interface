// IMPORTANT: Replace this with the actual API endpoint from Pidima's documentation
const API_ENDPOINT = "https://api.pidima.ai/v1/chat";

document.addEventListener("DOMContentLoaded", () => {
  const chatLauncher = document.getElementById("chat-launcher");
  const chatWindow = document.getElementById("chat-window");
  const chatHistory = document.getElementById("chat-history");
  const messageInput = document.getElementById("message-input");
  const chatForm = document.getElementById("chat-form");
  const themeToggle = document.getElementById("theme-toggle");
  const typingIndicator = document.getElementById("typing-indicator");

  // --- CHAT WINDOW VISIBILITY ---
  chatLauncher.addEventListener("click", () => {
    const isHidden = chatWindow.hasAttribute("hidden");
    if (isHidden) {
      chatWindow.removeAttribute("hidden");
      chatLauncher.setAttribute("aria-expanded", "true");
      messageInput.focus();
    } else {
      chatWindow.setAttribute("hidden", "");
      chatLauncher.setAttribute("aria-expanded", "false");
    }
  });

  // --- THEME TOGGLE ---
  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("chat-theme", theme);
  };

  themeToggle.addEventListener("click", () => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme") || "light";
    const newTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(newTheme);
  });

  // Apply saved theme on load
  const savedTheme = localStorage.getItem("chat-theme") || "light";
  applyTheme(savedTheme);

  // --- MESSAGE HANDLING ---
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const messageText = messageInput.value.trim();
    if (messageText) {
      const userMessageElement = addMessage(messageText, "user");
      messageInput.value = "";
      integrateWithPidimaAI(messageText, userMessageElement);
    }
  });

  const addMessage = (text, sender) => {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", sender);

    const contentElement = document.createElement("div");
    contentElement.classList.add("message-content");
    contentElement.textContent = text;

    // Create a meta container for timestamp and status
    const metaElement = document.createElement("div");
    metaElement.classList.add("message-meta");

    const timestampElement = document.createElement("div");
    timestampElement.classList.add("message-timestamp");
    timestampElement.textContent = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    metaElement.appendChild(timestampElement);

    // Add status indicator only for user messages
    if (sender === "user") {
      const statusElement = document.createElement("span");
      statusElement.classList.add(
        "message-status",
        "material-symbols-outlined"
      );
      // Initial status is "sent"
      statusElement.dataset.status = "sent";
      metaElement.appendChild(statusElement);
    }

    messageElement.appendChild(contentElement);
    messageElement.appendChild(metaElement);

    // Append before typingIndicator
    chatHistory.insertBefore(messageElement, typingIndicator);

    // Scroll to the latest message
    chatHistory.scrollTop = chatHistory.scrollHeight;

    return messageElement;
  };

  const showTypingIndicator = (show) => {
    if (show) {
      typingIndicator.removeAttribute("hidden");
      chatHistory.scrollTop = chatHistory.scrollHeight;
    } else {
      typingIndicator.setAttribute("hidden", "");
    }
  };

  const integrateWithPidimaAI = async (userMessage, userMessageElement) => {
    const statusElement = userMessageElement.querySelector(".message-status");

    // 1. Mark as delivered and show typing indicator
    if (statusElement) statusElement.dataset.status = "delivered";
    showTypingIndicator(true);

    try {
      // 2. Make the actual API call to Pidima's AI
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // 'Authorization': 'Bearer YOUR_API_KEY' // Include if auth is needed
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const botMessage = data.reply || "Sorry, I couldn't get a response.";

      // 3. Mark user message as "read" and add bot's response
      if (statusElement) statusElement.dataset.status = "read";
      addMessage(botMessage, "bot");
    } catch (error) {
      console.error("Failed to fetch AI response:", error);
      addMessage("Oops! Something went wrong. Please try again later.", "bot");
    } finally {
      // 4. Hide the typing indicator
      showTypingIndicator(false);
    }
  };

  // Add a welcome message on chat open
  addMessage(
    "Welcome to Pidima's AI Assistant! How can I assist you today?",
    "bot"
  );
});
