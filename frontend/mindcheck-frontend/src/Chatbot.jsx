// Chatbot.jsx
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FiSend } from "react-icons/fi";

export default function Chatbot() {
  const [chatMessages, setChatMessages] = useState([
    { from: "bot", text: "Hi! I'm CheerBuddy, your mental wellness assistant. How can I support you today?" },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const messagesRef = useRef(null);

  // Scroll to bottom on new message
  useEffect(() => {
    // Scroll only the message list, so the page itself doesn't jump
    const list = messagesRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [chatMessages, chatLoading]);

  const sendChatMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg = { from: "user", text: chatInput.trim() };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setChatLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", { message: userMsg.text });
      const botReply = res.data.reply || "I'm here to listen. Could you tell me more about how you're feeling?";
      setChatMessages((prev) => [...prev, { from: "bot", text: botReply }]);
    } catch {
      setChatMessages((prev) => [...prev, { from: "bot", text: "I'm having trouble connecting. Please try again later." }]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleChatKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage();
    }
  };

  return (
    <aside className="panel chat" aria-label="Chat with CheerBuddy">
      <div className="chat-header">
        <h2>Chat with CheerBuddy</h2>
        <p>Your mental wellness assistant</p>
      </div>

      <div className="chat-messages" ref={messagesRef} role="log">
        {chatMessages.map((msg, i) => (
          <div key={i} className={`bubble ${msg.from}`}>
            {msg.text}
          </div>
        ))}
        {chatLoading && <div className="bubble bot typing">Typing...</div>}
      </div>

      <div className="chat-input">
        <textarea
          aria-label="Your message"
          placeholder="Share your thoughts..."
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={handleChatKeyDown}
          disabled={chatLoading}
        />
        <button
          type="button"
          aria-label="Send message"
          onClick={sendChatMessage}
          disabled={chatLoading || !chatInput.trim()}
        >
          <FiSend />
        </button>
      </div>
    </aside>
  );
}
