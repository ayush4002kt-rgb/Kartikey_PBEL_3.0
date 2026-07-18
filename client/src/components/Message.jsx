function Message({ text, sender, time }) {
  return (
    <div className={sender === "user" ? "user" : "bot"}>
      <p>{text}</p>

      <small>{time}</small>
    </div>
  );
}

export default Message;