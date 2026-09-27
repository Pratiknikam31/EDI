// frontend/src/components/common/ChatbotModal.jsx
import React, { useState, useEffect, useRef } from 'react';

export const ChatbotModal = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([]); // { text: "...", sender: "user" | "bot" }
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      // Clear history when modal opens (optional, depends on desired behavior)
      clearBackendChatHistory();
      setMessages([]);
      setInputMessage('');
      setError('');
    }
  }, [isOpen]);

  const backendUrl = import.meta.env.VITE_BACKEND_URL ?? '';

  const clearBackendChatHistory = async () => {
    try {
      const token = localStorage.getItem('ayu_token');
      if (!token) return;

      const response = await fetch(`${backendUrl}/api/chatbot/clear-history`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
    } catch (err) {
      console.error('Failed to clear backend chat history:', err);
    }
  };


  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (inputMessage.trim() === '') return;

    const userMessage = { text: inputMessage, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem('ayu_token');
      if (!token) {
        setError('Please log in to chat with the AI.');
        setLoading(false);
        return;
      }

      const response = await fetch(`${backendUrl}/api/chatbot/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ message: inputMessage }),
        signal: AbortSignal.timeout(30000), // 30 second timeout
      });

      const data = await response.json();

      // Always show the reply, whether it's from AI or fallback
      if (data.reply) {
        const botMessage = { text: data.reply, sender: 'bot' };
        setMessages((prev) => [...prev, botMessage]);
      } else {
        const botMessage = { text: 'I apologize, but I\'m having trouble responding right now. Please try again.', sender: 'bot' };
        setMessages((prev) => [...prev, botMessage]);
      }
    } catch (err) {
      console.error('Chat error:', err);
      setError(err.message || 'Could not connect to AI. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4">
      <div className="relative bg-white/10 backdrop-blur-lg rounded-xl shadow-glow-md p-6 w-full max-w-xl h-[80vh] flex flex-col border border-ayuGreen/20">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-2xl hover:text-ayuBlue transition-colors"
        >
          &times;
        </button>

        <h2 className="text-3xl font-rajdhani font-bold text-ayuGreen mb-4 text-center">
          AI Health Compass Chat
        </h2>

        {error && <p className="bg-red-500/20 text-red-400 p-2 rounded-md mb-4 text-center text-sm">{error}</p>}

        <div className="flex-grow overflow-y-auto space-y-4 p-3 bg-white/5 rounded-lg mb-4 custom-scrollbar">
          {messages.length === 0 && !loading && (
            <p className="text-ayuMidGray text-center italic mt-10">
              Ask me anything about health, wellness, or Ayurvedic insights!
            </p>
          )}
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] p-3 rounded-lg whitespace-pre-wrap ${
                  msg.sender === 'user'
                    ? 'bg-ayuBlue text-white rounded-br-none'
                    : 'bg-ayuGreen/20 text-ayuGrayText rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="max-w-[70%] p-3 rounded-lg bg-ayuGreen/20 text-ayuGrayText rounded-bl-none">
                <span className="animate-pulse">Typing...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} /> {/* Scroll to this element */}
        </div>

        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            className="flex-grow p-3 rounded-md bg-white/5 border border-ayuBlue/30 text-white placeholder-ayuMidGray focus:outline-none focus:ring-2 focus:ring-ayuGreen"
            placeholder="Type your message..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-md bg-gradient-to-r from-ayuBlue to-ayuGreen text-white font-semibold hover:from-ayuGreen hover:to-ayuBlue transition-colors"
            disabled={loading}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};  