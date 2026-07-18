function InputBox({
  message,
  setMessage,
  sendMessage,
}) {
  return (
    <div className="inputArea">

      <input
        type="text"
        placeholder="Ask anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
      />

      <button onClick={sendMessage}>
        Send
      </button>

    </div>
  );
}

export default InputBox;