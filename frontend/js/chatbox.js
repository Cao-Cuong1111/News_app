if (!document.getElementById("chat-container")) {
  //Tạo nút chat
  const toggleBtn = document.createElement("button");
  toggleBtn.id = "chat-toggle-btn";
  const toggleIcon = document.createElement("span");
  toggleIcon.id = "toggle-icon";
  toggleIcon.textContent = "💬";
  toggleBtn.appendChild(toggleIcon);

  //Tạo khung chat
  const chatContainer = document.createElement("div");
  chatContainer.id = "chat-container";
  chatContainer.style.display = "none";

  //header chat
  const chatHeader = document.createElement("div");
  chatHeader.id = "chat-header";
  const headerTitle = document.createElement("span");
  headerTitle.textContent = "Hỗ trợ trực tuyến";
  const closeBtn = document.createElement("button");
  closeBtn.id = "close-btn";
  closeBtn.innerHTML = "&times;";
  chatHeader.appendChild(headerTitle);
  chatHeader.appendChild(closeBtn);

  //body chat
  const chatBody = document.createElement("div");
  chatBody.id = "chat-body";
  const firstMessage = document.createElement("div");
  firstMessage.classList.add("message", "ai-message");
  firstMessage.textContent = "Chào bạn, tôi có thể giúp gì cho bạn?";
  chatBody.appendChild(firstMessage);

  //input chat
  const chatInputarea = document.createElement("div");
  chatInputarea.id = "chat-input-area";
  const chatInput = document.createElement("input");
  chatInput.type = "text";
  chatInput.id = "chat-input";
  chatInput.placeholder = "Nhập tin nhắn...";

  const sendBtn = document.createElement("button");
  sendBtn.id = "send-btn";
  sendBtn.textContent = "➤";

  chatInputarea.appendChild(chatInput);
  chatInputarea.appendChild(sendBtn);

  //ghép các phần lại
  chatContainer.appendChild(chatHeader);
  chatContainer.appendChild(chatBody);
  chatContainer.appendChild(chatInputarea);

  //thêm vào body
  document.body.appendChild(toggleBtn);
  document.body.appendChild(chatContainer);
}

const chatToggleBtn = document.getElementById("chat-toggle-btn");
const chatContainer = document.getElementById("chat-container");
const closeBtn = document.getElementById("close-btn");
const chatBody = document.getElementById("chat-body");
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");
const toggleIcon = document.getElementById("toggle-icon");

let chatHistory = [
  {
    role: "user",
    parts: [{ text: "Chào bạn." }],
  },
  {
    role: "model",
    parts: [{ text: "Chào bạn, tôi có thể giúp gì cho bạn?" }],
  },
];

chatToggleBtn.addEventListener("click", () => {
  const isHidden =
    chatContainer.style.display === "none" ||
    chatContainer.style.display === "";
  chatContainer.style.display = isHidden ? "flex" : "none";
  toggleIcon.textContent = isHidden ? "—" : "💬";
});

closeBtn.addEventListener("click", () => {
  chatContainer.style.display = "none";
  toggleIcon.textContent = "💬";
});

chatInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

sendBtn.addEventListener("click", sendMessage);

async function sendMessage() {
  const userMessage = chatInput.value.trim();
  if (userMessage === "") return;

  // Hiển thị tin nhắn người dùng
  appendMessage(userMessage, "user");
  chatInput.value = "";

  // Hiển thị loading
  const loadingMessage = appendMessage("", "ai", true);

  // Thêm tin nhắn vào lịch sử
  chatHistory.push({
    role: "user",
    parts: [{ text: userMessage }],
  });

  try {
    const payload = {
      contents: chatHistory,
    };
    const apiKey = "AIzaSyD8Vp7iZuuCKiZ0dWdAC4XadyXFq5rYxzo";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const result = await response.json();
    const modelMessage =
      result.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Không thể tạo phản hồi.";

    // Cập nhật loading message với tin nhắn từ AI
    updateMessage(loadingMessage, modelMessage);
    chatHistory.push({
      role: "model",
      parts: [{ text: modelMessage }],
    });
  } catch (error) {
    console.error("Lỗi khi gọi API Gemini:", error);
    updateMessage(loadingMessage, "Rất tiếc, đã có lỗi xảy ra.");
  }
}

function appendMessage(text, sender, isLoading = false) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message");
  messageDiv.classList.add(`${sender}-message`);

  if (isLoading) {
    messageDiv.innerHTML = `
                    <div class="loading-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                `;
  } else {
    messageDiv.textContent = text;
  }

  chatBody.appendChild(messageDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
  return messageDiv; // Trả về element để có thể cập nhật sau
}

function updateMessage(messageElement, newText) {
  messageElement.textContent = newText;
  chatBody.scrollTop = chatBody.scrollHeight;
}
