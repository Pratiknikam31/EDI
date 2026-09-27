import React, { useState, useEffect, useRef } from 'react';

export const Chatbot = ({ onUpdateRisk }) => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "👋 Hi! I'm AyuBot" }
  ]);
  const [chatHistory, setChatHistory] = useState([]); // Gemini format history
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (input.trim() === '' || isLoading) return;

    const userText = input.trim();
    setInput('');

    // Add user message to UI
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const response = await fetch(`/api/chatbot/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: chatHistory,
        }),
        signal: AbortSignal.timeout(30000), // 30 second timeout
      });

      const data = await response.json();
      const botReply = data.reply;

      // Add bot reply to UI (whether from AI or fallback)
      if (botReply) {
        setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);

        // Update chat history in Gemini format for context
        setChatHistory(prev => [
          ...prev,
          { role: 'user', parts: [{ text: userText }] },
          { role: 'model', parts: [{ text: botReply }] },
        ]);
      } else {
        setMessages(prev => [...prev, {
          sender: 'bot',
          text: 'I apologize, but I\'m having trouble responding right now. Please try again.'
        }]);
      }

    } catch (error) {
      console.error('Chatbot error:', error);
      setMessages(prev => [...prev, {
        sender: 'bot',
        text: 'I apologize, but I\'m having trouble connecting right now. Please try again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([{ sender: 'bot', text: '🔄 Chat cleared! Ask me anything.' }]);
    setChatHistory([]);
  };

  return (
    <div className="relative w-full max-w-lg mx-auto bg-white/60 backdrop-blur-lg rounded-xl shadow-glow-sm border border-ayuBlue/20 p-4 flex flex-col h-[500px] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-rajdhani font-semibold text-ayuBlue">
          Chat with AyuBot ✨
        </h3>
        <button
          onClick={handleClearChat}
          className="text-xs text-ayuMidGray hover:text-red-400 transition-colors px-2 py-1 rounded border border-gray-200 hover:border-red-300"
        >
          Clear Chat
        </button>
      </div>

      {/* Messages */}
      <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
        {messages.map((msg, index) => (
          <div key={index} className={`mb-3 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
            <span
              className={`inline-block p-3 rounded-lg max-w-[85%] break-words shadow-sm text-sm whitespace-pre-wrap ${msg.sender === 'user'
                  ? 'bg-ayuBlue text-white rounded-br-none'
                  : 'bg-gray-100 text-ayuGrayText rounded-bl-none'
                }`}
            >
              {msg.text}
            </span>
          </div>
        ))}

        {/* Typing indicator */}
        {isLoading && (
          <div className="text-left mb-3">
            <span className="inline-block p-3 rounded-lg bg-gray-100 text-ayuGrayText rounded-bl-none shadow-sm">
              <span className="flex gap-1 items-center">
                <span className="w-2 h-2 bg-ayuBlue rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-ayuBlue rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-ayuBlue rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </span>
            </span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="flex mt-4 gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything..."
          disabled={isLoading}
          className="flex-grow p-3 rounded-l-lg border border-ayuGreen focus:outline-none focus:ring-2 focus:ring-ayuGreen bg-white/80 text-ayuGrayText disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-ayuGreen text-white px-5 rounded-r-lg font-semibold shadow-md hover:bg-ayuBlue transition-colors disabled:opacity-60"
        >
          {isLoading ? '...' : 'Send'}
        </button>
      </form>
    </div>
  );
};