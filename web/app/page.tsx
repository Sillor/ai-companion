'use client';

import { useState } from 'react';

interface ChatResponse {
  reply: string;
  model: string;
  sessionId?: string;
}

export default function Home() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [system, setSystem] = useState('You are a helpful AI assistant.');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const sendMessage = async () => {
    if (!message.trim()) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: message.trim(),
          system: system.trim()
        }),
      });
      
      if (!res.ok) throw new Error('Failed to get response');
      
      const data: ChatResponse = await res.json();
      setResponse(data.reply);
    } catch (err) {
      setError('Failed to get response. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearAll = () => {
    setMessage('');
    setResponse('');
    setError('');
  };

  return (
    <main className="min-h-screen bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-white mb-2">
            AI Companion
          </h1>
          <p className="text-gray-400">
            Local AI chat powered by Ollama
          </p>
        </div>

        {/* Main Interface */}
        <div className="space-y-6">
          {/* System Prompt */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
            <label htmlFor="system" className="block text-sm font-medium text-gray-300 mb-2">
              AI Behavior
            </label>
            <textarea
              id="system"
              value={system}
              onChange={(e) => setSystem(e.target.value)}
              placeholder="Define how the AI should behave..."
              className="w-full h-16 px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Input Section */}
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
              Your Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              className="w-full h-20 px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              disabled={isLoading}
            />
            
            <div className="flex gap-3 mt-4">
              <button
                onClick={sendMessage}
                disabled={!message.trim() || isLoading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white text-sm font-medium py-2 px-4 rounded-md transition-colors disabled:cursor-not-allowed"
              >
                {isLoading ? 'Sending...' : 'Send'}
              </button>
              
              <button
                onClick={clearAll}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 text-sm font-medium rounded-md transition-colors border border-gray-600"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Response Section */}
          {response && (
            <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
              <h3 className="text-sm font-medium text-gray-300 mb-3">AI Response</h3>
              <div className="bg-gray-700 rounded-md p-4 border border-gray-600">
                <p className="text-gray-100 text-sm leading-relaxed whitespace-pre-wrap">
                  {response}
                </p>
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
              <div className="flex items-center text-red-300">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">{error}</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Built with FastAPI, Next.js, and Ollama
          </p>
        </div>
      </div>
    </main>
  );
}
