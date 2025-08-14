// Chatbot.jsx
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FiSend, FiLoader } from "react-icons/fi";

export default function Chatbot() {
  const [chatMessages, setChatMessages] = useState([
    { from: "bot", text: "Hi! I'm CheerBuddy, your mental wellness assistant. How can I support you today?" },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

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
    } catch (err) {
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
    <div
      style={{
        border: "1px solid #e0e7ff",
        borderRadius: "16px",
        padding: "20px",
        height: "500px",
        display: "flex",
        flexDirection: "column",
        maxWidth: "500px",
        margin: "30px auto",
        backgroundColor: "#f8fafc",
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
        <div style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          backgroundColor: "#a5b4fc",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginRight: "12px",
          color: "white",
          fontWeight: "bold"
        }}>
          CB
        </div>
        <h2 style={{ 
          margin: 0, 
          color: "#4f46e5",
          fontSize: "1.5rem"
        }}>CheerBuddy</h2>
      </div>
      
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "15px",
          borderRadius: "12px",
          marginBottom: "15px",
          backgroundColor: "white",
          border: "1px solid #e0e7ff",
        }}
      >
        {chatMessages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: msg.from === "user" ? "flex-end" : "flex-start",
              marginBottom: "12px",
            }}
          >
            <div
              style={{
                maxWidth: "80%",
                padding: "12px 16px",
                borderRadius: msg.from === "user" 
                  ? "18px 18px 4px 18px" 
                  : "18px 18px 18px 4px",
                backgroundColor: msg.from === "user" 
                  ? "#4f46e5" 
                  : "#f1f5f9",
                color: msg.from === "user" 
                  ? "white" 
                  : "#1e293b",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
                lineHeight: "1.5",
                fontSize: "15px",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div style={{ 
        position: "relative",
        display: "flex",
        alignItems: "center"
      }}>
        <textarea
          placeholder="Share your thoughts..."
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={handleChatKeyDown}
          rows={2}
          style={{ 
            flex: 1,
            resize: "none", 
            padding: "12px 45px 12px 15px", 
            borderRadius: "12px", 
            border: "1px solid #e0e7ff",
            fontSize: "15px",
            backgroundColor: "white",
            outline: "none",
            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
          }}
          disabled={chatLoading}
        />
        <button
          onClick={sendChatMessage}
          disabled={chatLoading || !chatInput.trim()}
          style={{
            position: "absolute",
            right: "8px",
            backgroundColor: "transparent",
            border: "none",
            color: chatLoading || !chatInput.trim() ? "#cbd5e1" : "#4f46e5",
            cursor: chatLoading || !chatInput.trim() ? "default" : "pointer",
            padding: "8px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {chatLoading ? (
            <FiLoader style={{ animation: "spin 1s linear infinite" }} />
          ) : (
            <FiSend />
          )}
        </button>
      </div>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}