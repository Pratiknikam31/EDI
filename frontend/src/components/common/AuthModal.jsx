import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export const AuthModal = ({ isOpen, onClose }) => {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'
  const [loading, setLoading] = useState(false);

  if (!isOpen) {
    // console.log("AuthModal: Not open, returning null.");
    return null;
  }

  const resetForm = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setMessage('');
    setMessageType('');
    // console.log("AuthModal: Form reset.");
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setMessage('');
    setMessageType('');
    setLoading(true);

    if (isLogin && (!email || !password)) {
      setMessage('Please fill in all required fields.');
      setMessageType('error');
      setLoading(false);
      return;
    }

    if (!isLogin && (!username || !email || !password || !confirmPassword)) {
      setMessage('Please fill in all required fields.');
      setMessageType('error');
      setLoading(false);
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setMessage('Passwords do not match.');
      setMessageType('error');
      setLoading(false);
      return;
    }

    // --- Signup Logic ---
    if (!isLogin) {
      try {
        const result = await register(username, email, password);
        
        if (result.success) {
          setMessage('Signup successful! Welcome to AyuCare!');
          setMessageType('success');
          setTimeout(() => {
            onClose();
            resetForm();
          }, 1500);
        } else {
          setMessage(result.error);
          setMessageType('error');
        }
      } catch (error) {
        setMessage(`Signup failed: ${error.message}`);
        setMessageType('error');
      }
    }
    // --- Login Logic ---
    else {
      try {
        const result = await login(email, password);
        
        if (result.success) {
          setMessage(`Login successful! Welcome back, ${result.user.username}!`);
          setMessageType('success');
          setTimeout(() => {
            onClose();
            resetForm();
          }, 1500);
        } else {
          setMessage(result.error);
          setMessageType('error');
        }
      } catch (error) {
        setMessage(`Login failed: ${error.message}`);
        setMessageType('error');
      }
    }
    
    setLoading(false);
  };

  const handleCloseModal = () => {
    onClose();
    resetForm();
    // console.log("AuthModal: Close button clicked, modal closing.");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative bg-white/80 backdrop-blur-lg rounded-xl shadow-glow-md border border-ayuBlue/30 p-8 w-full max-w-md">
        <button
          onClick={handleCloseModal}
          className="absolute top-4 right-4 text-ayuGrayText hover:text-red-500 transition-colors text-2xl font-bold"
        >
          &times;
        </button>

        <h2 className="text-3xl font-rajdhani font-bold text-ayuBlue mb-6 text-center">
          {isLogin ? 'Login to AyuCare' : 'Signup for AyuCare'}
        </h2>

        {message && (
          <div className={`p-3 mb-4 rounded-lg text-center ${messageType === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-ayuGrayText text-sm font-medium mb-1">Username</label>
              <input
                type="text"
                className="w-full p-3 rounded-md bg-white/70 border border-ayuGreen/50 focus:outline-none focus:ring-2 focus:ring-ayuGreen text-ayuGrayText"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          )}

          <div>
            <label className="block text-ayuGrayText text-sm font-medium mb-1">
              {isLogin ? 'Email or Username' : 'Email'}
            </label>
            <input
              type={isLogin ? 'text' : 'email'}
              className="w-full p-3 rounded-md bg-white/70 border border-ayuGreen/50 focus:outline-none focus:ring-2 focus:ring-ayuGreen text-ayuGrayText"
              placeholder={isLogin ? 'kush@gmail.com or kush_dutta' : ''}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-ayuGrayText text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              className="w-full p-3 rounded-md bg-white/70 border border-ayuGreen/50 focus:outline-none focus:ring-2 focus:ring-ayuGreen text-ayuGrayText"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-ayuGrayText text-sm font-medium mb-1">Confirm Password</label>
              <input
                type="password"
                className="w-full p-3 rounded-md bg-white/70 border border-ayuGreen/50 focus:outline-none focus:ring-2 focus:ring-ayuGreen text-ayuGrayText"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-md bg-gradient-to-r from-ayuBlue to-ayuGreen text-white font-semibold text-lg shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Signup')}
          </button>
        </form>

        <p className="mt-6 text-center text-ayuGrayText">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              resetForm();
            }}
            className="text-ayuBlue hover:text-ayuGreen font-semibold transition-colors"
          >
            {isLogin ? 'Signup' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};