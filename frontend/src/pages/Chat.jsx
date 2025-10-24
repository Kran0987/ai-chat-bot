import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { sendMessage, fetchHistory, clearChat, addMessage } from "../redux/slices/chatSlice";
import MessageBubble from "../components/MessageBubble";
import { predefinedQA } from "../data/chatbotQuestion";

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, loading } = useSelector((state) => state.chat);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchHistory());
  }, [dispatch]);

  const todayMessages = messages.filter(m => {
    if (!m.timestamp) return false;
    const messageDate = new Date(m.timestamp);
    const today = new Date();
    return messageDate.toDateString() === today.toDateString();
  });

  const handleSend = () => {
    if (!input.trim()) return;
    const lowerInput = input.toLowerCase().trim();
    const inputWords = lowerInput.split(/\s+/).filter(word => word.length > 0);
    let bestMatch = null;
    let maxMatches = 0;
    predefinedQA.forEach(qa => {
      let qaMatches = 0;
      qa.keywords.forEach(keyword => {
        const keywordWords = keyword.toLowerCase().split(/\s+/).filter(w => w.length > 0);
        keywordWords.forEach(kw => {
          if (inputWords.includes(kw)) {
            qaMatches++;
          }
        });
      });
      if (qaMatches > maxMatches) {
        maxMatches = qaMatches;
        bestMatch = qa;
      }
    });
    const userMsg = { role: 'user', content: input };
    let botMsg;
    if (bestMatch && maxMatches > 0) {
      botMsg = { role: 'bot', content: bestMatch.answer };
    } else {
      botMsg = { role: 'bot', content: "Sorry, I don't understand that. Ask 'hello' or 'help' for examples." };
    }
    dispatch(addMessage(userMsg));
    dispatch(addMessage(botMsg));
    dispatch(sendMessage([userMsg, botMsg]));
    setInput("");
  };

  console.log(messages);

  return (
    <div className="h-screen flex flex-col bg-gray-900 p-4">
      <div className="flex-1 overflow-y-auto">
        {todayMessages.filter(m => m && m.role).map((m, i) => (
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
