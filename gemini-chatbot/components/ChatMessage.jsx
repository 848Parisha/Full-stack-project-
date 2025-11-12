"use client";
import { motion } from "framer-motion";

export default function ChatMessage({ message, isUser }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}
    >
      <div
        className={`max-w-[75%] rounded-2xl px-5 py-3 shadow-md ${
          isUser
            ? "bg-gradient-to-r from-blue-500 via-purple-500 to-purple-600 text-white"
            : "bg-white/90 backdrop-blur-sm text-gray-800 border border-gray-100"
        }`}
      >
        <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{message}</p>
      </div>
    </motion.div>
  );
}
