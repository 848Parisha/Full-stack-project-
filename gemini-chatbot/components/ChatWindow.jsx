"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ChatMessage from "./ChatMessage";
import Sidebar from "./Sidebar";
import { sendMessageToGemini } from "@/lib/gemini";

export default function ChatWindow() {
  const [chats, setChats] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const savedChats = localStorage.getItem("allChats");
    if (savedChats) {
      const parsedChats = JSON.parse(savedChats);
      setChats(parsedChats);
      if (parsedChats.length > 0) {
        setCurrentChatId(parsedChats[0].id);
        setMessages(parsedChats[0].messages);
      }
    }
  }, []);

  useEffect(() => {
    if (chats.length > 0) {
      localStorage.setItem("allChats", JSON.stringify(chats));
    }
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, messages]);

  const handleNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: "New Conversation",
      timestamp: new Date().toLocaleString(),
      messages: [],
    };
    setChats((prev) => [newChat, ...prev]);
    setCurrentChatId(newChat.id);
    setMessages([]);
  };

  const handleSelectChat = (chatId) => {
    const chat = chats.find((c) => c.id === chatId);
    if (chat) {
      setCurrentChatId(chatId);
      setMessages(chat.messages);
    }
  };

  const handleDeleteChat = (chatId) => {
    const updatedChats = chats.filter((c) => c.id !== chatId);
    setChats(updatedChats);
    if (currentChatId === chatId) {
      if (updatedChats.length > 0) {
        setCurrentChatId(updatedChats[0].id);
        setMessages(updatedChats[0].messages);
      } else {
        setCurrentChatId(null);
        setMessages([]);
      }
    }
    localStorage.setItem("allChats", JSON.stringify(updatedChats));
  };

  const updateCurrentChat = (newMessages) => {
    setMessages(newMessages);
    setChats((prev) =>
      prev.map((chat) => {
        if (chat.id === currentChatId) {
          const title = newMessages.length > 0 
            ? newMessages[0].text.substring(0, 30) + (newMessages[0].text.length > 30 ? "..." : "")
            : "New Conversation";
          return { ...chat, messages: newMessages, title, timestamp: new Date().toLocaleString() };
        }
        return chat;
      })
    );
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    if (!currentChatId) {
      handleNewChat();
    }

    const userMessage = input.trim();
    setInput("");
    const newMessages = [...messages, { text: userMessage, isUser: true }];
    updateCurrentChat(newMessages);
    setIsLoading(true);

    try {
      const response = await sendMessageToGemini(userMessage);
      const finalMessages = [...newMessages, { text: response, isUser: false }];
      updateCurrentChat(finalMessages);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage = error.message.includes("API key")
        ? "⚠️ Please add your Gemini API key to .env.local"
        : "Sorry, I couldn't process that. Please try again.";
      const finalMessages = [...newMessages, { text: errorMessage, isUser: false }];
      updateCurrentChat(finalMessages);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen">
      <AnimatePresence>
        {sidebarOpen && (
          <Sidebar
            chats={chats}
            currentChatId={currentChatId}
            onSelectChat={handleSelectChat}
            onNewChat={handleNewChat}
            onDeleteChat={handleDeleteChat}
          />
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between px-6 py-4 border-b border-white/50 bg-white/20 backdrop-blur-sm"
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white/30 rounded-lg transition-all"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="text-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI Assistant
            </h1>
          </div>
          <div className="w-10" />
        </motion.div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 mt-20">
                <div className="text-6xl">💬</div>
                <p className="text-lg font-medium">Start a conversation</p>
                <p className="text-sm text-gray-400">Ask me anything...</p>
              </div>
            )}
            {messages.map((msg, idx) => (
              <ChatMessage key={idx} message={msg.text} isUser={msg.isUser} />
            ))}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start mb-4"
              >
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-3 border border-gray-200">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="p-6 bg-white/20 backdrop-blur-sm border-t border-white/50">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-2 max-w-4xl mx-auto"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="flex-1 px-6 py-4 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent shadow-lg transition-all text-gray-800 placeholder:text-gray-400"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-purple-600 text-white rounded-full font-medium hover:shadow-xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isLoading ? "..." : "Send"}
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
