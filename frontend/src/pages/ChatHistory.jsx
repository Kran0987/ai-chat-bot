import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHistory } from "../redux/slices/chatSlice";

export default function ChatHistory() {
  const dispatch = useDispatch();
  const { messages } = useSelector((s) => s.chat);

  useEffect(() => {
    dispatch(fetchHistory());
  }, [dispatch]);

  const groupedMessages = useMemo(() => {
    const groups = {};
    messages.forEach((m) => {
      if (!m.timestamp) return;
      const date = new Date(m.timestamp);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(today.getDate() - 1);
      let dateKey;
      if (date.toDateString() === today.toDateString()) {
        dateKey = "Today";
      } else if (date.toDateString() === yesterday.toDateString()) {
        dateKey = "Yesterday";
      } else {
        dateKey = date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      }
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(m);
    });
    const sortedKeys = Object.keys(groups).sort((a, b) => {
      if (a === "Today") return -1;
      if (b === "Today") return 1;
      if (a === "Yesterday") return -1;
      if (b === "Yesterday") return 1;
      return new Date(b) - new Date(a);
    });
    return sortedKeys.map((key) => ({
      date: key,
      messages: groups[key].sort(
        (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
      ),
    }));
  }, [messages]);

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">Chat History</h2>
      {messages.length === 0 ? (
        <p>No chat history found.</p>
      ) : (
        groupedMessages.map((group) => (
          <div key={group.date} className="mb-6">
            <h3 className="text-xl font-semibold mb-2 text-gray-300">
              {group.date}
            </h3>
            {group.messages.map((m, i) => (
              <div key={i} className="border-b border-gray-700 py-2">
                <p>
                  <strong>
                    {m.role === "user" ? "You" : "Chatbot"}:
                  </strong>{" "}
                  {m.content}
                </p>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
