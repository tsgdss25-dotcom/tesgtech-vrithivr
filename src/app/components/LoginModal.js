'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const LoginModal = ({ onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Basic validation
    if (!email || !password) {
      setError('Please enter both email and password.');
      setIsSubmitting(false);
      return;
    }

    // --- In a real app, you would call your API here ---
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // For demonstration, we'll simulate a successful login
    if (email === 'parent@example.com' && password === 'password123') {
      onLoginSuccess({ name: 'Parent' }); // Pass user data back
    } else {
      setError('Invalid credentials. Please try again.');
    }
    setIsSubmitting(false);
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-[10000] p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md relative"
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors" aria-label="Close login modal">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Parent Login</h2>
        {error && <p className="text-red-500 text-center mb-4 text-sm">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="text-md font-semibold text-gray-700">Email Address</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition-shadow" placeholder="parent@example.com" required />
          </div>
          <div>
            <label htmlFor="password" className="text-md font-semibold text-gray-700">Password</label>
            <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition-shadow" placeholder="password123" required />
          </div>
          <button type="submit" className="w-full py-3 px-6 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors duration-300 shadow-md hover:shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default LoginModal;