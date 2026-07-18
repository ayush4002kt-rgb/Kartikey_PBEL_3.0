import Message from "./Message";
import InputBox from "./InputBox";
function ChatBox({
  messages,
  message,
  setMessage,
  sendMessage,
  loading,
  clearChat,
  downloadChat,
  chatEndRef,
  darkMode,
  setDarkMode,
}){

  return (
    <div className="chatBox">

     <div className="header">
  <h2>🎓 AI Student Support Chatbot</h2>

  <div className="headerButtons">

    <button
      className="downloadBtn"
      onClick={downloadChat}
    >
      📄 PDF
    </button>

    <button
      className="clearBtn"
      onClick={clearChat}
    >
      🗑 Clear
    </button>
    <button
  className="darkBtn"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? "☀️" : "🌙"}
</button>
<button
  className="downloadBtn"
  onClick={downloadChat}
>
  📄 PDF
</button>

  </div>
</div>

      <div className="messages">

        {messages.map((msg, index) => (
          <Message
            key={index}
            text={msg.text}
            sender={msg.sender}
            time={msg.time}
          />
        ))}

        {loading && (
          <div className="bot">
            🤖 AI is typing...
          </div>
        )}

        <div ref={chatEndRef}></div>

      </div>

      <InputBox
        message={message}
        setMessage={setMessage}
        sendMessage={sendMessage}
      />

    </div>
  );
}

export default ChatBox;