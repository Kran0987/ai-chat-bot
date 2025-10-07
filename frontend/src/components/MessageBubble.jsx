import React from "react";

export default function MessageBubble({ sender, message }) {
  const isUser = sender === "user";

  return (
    <div className={`my-2 flex items-start gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
          🤖
        </div>
      )}
      <div className={`p-3 rounded-lg max-w-[70%] ${isUser ? "bg-blue-600 text-white" : "bg-gray-700 text-white"}`}>
        <p>{message}</p>
      </div>
      {isUser && (
        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
          👤
        </div>
      )}
    </div>
  );
}
