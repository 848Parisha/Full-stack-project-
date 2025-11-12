"use client";
import { motion } from "framer-motion";

export default function Sidebar({ chats, currentChatId, onSelectChat, onNewChat, onDeleteChat }) {
  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="w-64 bg-white/30 backdrop-blur-lg border-r border-white/50 flex flex-col h-screen"
    >
      <div className="p-4 border-b border-white/50">
        <button
          onClick={onNewChat}
          className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <span className="text-xl">+</span>
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {chats.length === 0 ? (
          <p className="text-gray-400 text-sm text-center mt-4">No chats yet</p>
        ) : (
          chats.map((chat) => (
            <div
              key={chat.id}
              className={`group relative p-3 rounded-lg cursor-pointer transition-all ${
                currentChatId === chat.id
                  ? "bg-white/60 shadow-md"
                  : "bg-white/20 hover:bg-white/40"
              }`}
              onClick={() => onSelectChat(chat.id)}
            >
              <p className="text-sm font-medium text-gray-800 truncate pr-6">
                {chat.title}
              </p>
              <p className="text-xs text-gray-500 mt-1">{chat.timestamp}</p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteChat(chat.id);
                }}
                className="absolute right-2 top-3 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>

      <div className="p-4 border-t border-white/50">
        <p className="text-xs text-gray-500 text-center">AI Assistant v1.0</p>
      </div>
    </motion.div>
  );
}
