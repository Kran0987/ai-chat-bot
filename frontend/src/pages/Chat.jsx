import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { sendMessage, fetchHistory, clearChat } from "../redux/slices/chatSlice";
import MessageBubble from "../components/MessageBubble";

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, loading } = useSelector((state) => state.chat);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchHistory());
  }, [dispatch]);

  const handleSend = () => {
    if (!input.trim()) return;
    dispatch(sendMessage(input));
    setInput("");
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900 p-4">
      <div className="flex-1 overflow-y-auto">
        {messages.map((m, i) => (
          <MessageBubble key={i} sender={m.role} message={m.content} />
        ))}
        {loading && <MessageBubble sender="bot" message="Typing..." />}
      </div>
      <div className="flex gap-2 mt-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 p-2 rounded bg-gray-700"
        />
        <button onClick={handleSend} className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">
          {loading ? "..." : "Send"}
        </button>
        <button onClick={() => dispatch(clearChat())} className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">
          Clear Chat
        </button>
      </div>
    </div>
  );
}
