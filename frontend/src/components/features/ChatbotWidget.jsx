import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// 3D Robot Avatar Component
function RobotAvatar({ hovered }) {
  const groupRef = useRef();
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
    if (headRef.current) {
      headRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
    }
    // Eye blinking animation
    if (leftEyeRef.current && rightEyeRef.current) {
      const blink = Math.sin(state.clock.elapsedTime * 2) > 0.95;
      leftEyeRef.current.scale.y = blink ? 0.1 : 1;
      rightEyeRef.current.scale.y = blink ? 0.1 : 1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Head */}
        <mesh ref={headRef} position={[0, 0, 0]}>
          <sphereGeometry args={[1, 32, 32]} />
          <MeshDistortMaterial
            color={hovered ? "#0d9488" : "#0f766e"}
            attach="material"
            distort={0.3}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Eyes */}
        <group position={[0, 0.2, 0.8]}>
          <mesh ref={leftEyeRef} position={[-0.3, 0, 0]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.5} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.3, 0, 0]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.5} />
          </mesh>
        </group>

        {/* Antenna */}
        <mesh position={[0, 1.2, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} />
          <meshStandardMaterial color="#0d9488" />
        </mesh>
        <mesh position={[0, 1.45, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.8} />
        </mesh>

        {/* Smile */}
        <mesh position={[0, -0.2, 0.85]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.3, 0.05, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
      </Float>
    </group>
  );
}

// Main 3D Scene
function Chatbot3DScene({ hovered }) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0d9488" />
      <RobotAvatar hovered={hovered} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}

// Chat Interface Component
function ChatInterface({ onClose }) {
  const INITIAL_GREETING = "👋 Namaste! I'm AyuBot, your Ayurvedic health companion. Ask me about wellness, doshas, or home remedies!";

  const [messages, setMessages] = useState([
    { sender: 'bot', text: INITIAL_GREETING }
  ]);
  // Separate chat history in Gemini format — maintained independently of display messages
  // so context is always accurate regardless of React's async state updates.
  const [chatHistory, setChatHistory] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleClearChat = () => {
    setMessages([
      { sender: 'bot', text: "👋 Namaste! Chat reset. How can I assist you with your health and wellness today?" }
    ]);
    // Reset history on new chat so the bot forgets the old context
    setChatHistory([]);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (input.trim() === '' || isLoading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const token = localStorage.getItem('ayu_token');

      // Use the dedicated chatHistory state (always up-to-date with previous turns)
      const response = await fetch(`/api/chatbot/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
        },
        body: JSON.stringify({ message: userText, history: chatHistory }),
        signal: AbortSignal.timeout(30000), // 30 second timeout
      });

      const data = await response.json();
      
      // Always show the reply, whether it's from AI or fallback
      if (data.reply) {
        setMessages(prev => [...prev, { sender: 'bot', text: data.reply }]);
        // Append this exchange to chatHistory so future messages have full context
        setChatHistory(prev => [
          ...prev,
          { role: 'user', parts: [{ text: userText }] },
          { role: 'model', parts: [{ text: data.reply }] },
        ]);
      } else {
        setMessages(prev => [...prev, {
          sender: 'bot',
          text: 'I apologize, but I\'m having trouble responding right now. Please try again.'
        }]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, {
        sender: 'bot',
        text: 'I apologize, but I\'m having trouble connecting right now. Please try again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="absolute bottom-20 right-0 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-bottom-4 duration-300 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 p-4 flex justify-between items-center shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-xs">
            <span className="text-base">🌿</span>
          </div>
          <div>
            <h3 className="text-white font-bold leading-tight text-sm">AyuBot</h3>
            <p className="text-teal-100 text-[11px] font-medium">Ayurvedic AI Assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleClearChat}
            title="Clear Chat"
            className="text-teal-100 hover:text-white hover:bg-white/10 rounded-full p-1.5 transition-colors text-xs flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          <button
            onClick={onClose}
            title="Close"
            className="text-white hover:bg-white/20 rounded-full p-1.5 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="h-84 max-h-[380px] overflow-y-auto p-4 space-y-3 bg-slate-50">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-br-sm shadow-xs'
                  : 'bg-white text-slate-800 rounded-bl-sm shadow-xs border border-slate-100'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white rounded-bl-sm shadow-xs border border-slate-100 p-3 rounded-2xl flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">AyuBot is thinking</span>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about symptoms, herbs, dosha..."
            disabled={isLoading}
            className="flex-1 px-4 py-2 text-xs sm:text-sm border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-slate-50"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white p-2.5 rounded-full hover:from-teal-700 hover:to-emerald-700 transition-all disabled:opacity-40 shadow-xs"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}

// Main Widget Component
export default function ChatbotWidget() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Chat Interface */}
      {isChatOpen && <ChatInterface onClose={() => setIsChatOpen(false)} />}

      {/* 3D Chatbot Button - Hidden when chat is open */}
      {!isChatOpen && (
        <div
          className={`w-20 h-20 cursor-pointer transition-all duration-300 ${isHovered ? 'scale-110' : 'scale-100'}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => setIsChatOpen(!isChatOpen)}
        >
          <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
            <Chatbot3DScene hovered={isHovered} />
          </Canvas>
          
          {/* Help tooltip */}
          {isHovered && !isChatOpen && (
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-slate-900/90 backdrop-blur-sm border border-slate-700 text-white text-xs px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
              Chat with AyuBot ✨
            </div>
          )}
        </div>
      )}
    </div>
  );
}