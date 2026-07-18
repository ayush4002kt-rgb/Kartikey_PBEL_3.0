import jsPDF from "jspdf";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";
import ChatBox from "./components/ChatBox";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);
  const [darkMode, setDarkMode] = useState(false);

  const [messages, setMessages] = useState(() => {
    const savedChat = localStorage.getItem("chatHistory");

    return savedChat
      ? JSON.parse(savedChat)
      : [
          {
            text: "Hello 👋 How can I help you today?",
            sender: "bot",
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ];
  });
  useEffect(() => {
  document.body.className = darkMode ? "dark" : "";
}, [darkMode]);

  // Auto Scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Save Chat History
  useEffect(() => {
    localStorage.setItem(
      "chatHistory",
      JSON.stringify(messages)
    );
  }, [messages]);

  const sendMessage = async () => {
    if (message.trim() === "") return;

    const userMessage = {
      text: message,
      sender: "user",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);

    setMessage("");

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/chat",
        {
          message: userMessage.text,
        }
      );

      const botMessage = {
        text: response.data.reply,
        sender: "bot",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.log(error);

      setMessages((prev) => [
        ...prev,
        {
          text: "Server Error 😔",
          sender: "bot",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    localStorage.removeItem("chatHistory");

    setMessages([
      {
        text: "Hello 👋 How can I help you today?",
        sender: "bot",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  };
  const downloadChat = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("AI Student Support Chatbot", 20, 20);

  let y = 40;

  messages.forEach((msg) => {
    const line = `${msg.sender.toUpperCase()}: ${msg.text}`;

    const lines = doc.splitTextToSize(line, 170);

    doc.text(lines, 20, y);

    y += lines.length * 8 + 5;

    if (y > 270) {
      doc.addPage();
      y = 20;
    }
  });

  doc.save("Chat_History.pdf");
};

  return (
    <div className="container">
     <ChatBox
  messages={messages}
  message={message}
  setMessage={setMessage}
  sendMessage={sendMessage}
  loading={loading}
  clearChat={clearChat}
  downloadChat={downloadChat}
  chatEndRef={chatEndRef}
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/> 
    </div>
  );
}

export default App;