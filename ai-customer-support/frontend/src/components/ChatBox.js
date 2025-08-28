import React, { useState } from "react";
import { observer } from "mobx-react";
import { chatStore } from "../stores/chatStore";

const ChatBox = observer(() => {
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input) return;
    await chatStore.sendMessage("User", input);
    setInput("");
  };

  return (
    <div className="chat-container">
      <div className="messages">
        {chatStore.messages.map((msg, idx) => (
          <div key={idx}>
            <p><b>You:</b> {msg.message}</p>
            <p><b>AI:</b> {msg.response}</p>
          </div>
        ))}
      </div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={handleSend}>Send</button>
    </div>
  );
});

export default ChatBox;
