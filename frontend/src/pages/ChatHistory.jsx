import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHistory } from "../redux/slices/chatSlice";

export default function ChatHistory() {
  const dispatch = useDispatch();
  const { messages } = useSelector((s) => s.chat);

  useEffect(() => {
    dispatch(fetchHistory());
  }, [dispatch]);

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">Chat History</h2>
      {messages.length === 0 ? (
        <p>No chat history found.</p>
      ) : (
        messages.map((m, i) => (
          <div key={i} className="border-b border-gray-700 py-2">
            <p><strong>{m.sender}:</strong> {m.message}</p>
          </div>
        ))
      )}
    </div>
  );
}
