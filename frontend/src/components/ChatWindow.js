import React, { useState, useEffect } from 'react';
import '../components/ChatWindow.css';

function ChatWindow({ user }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const STORAGE_KEY = `chat-${user.id}`;

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages([]);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages, user]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage = {
      sender: 'You',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput('');
  };

  return (
    <div className="chat-window">
      <h3>Chat with {user.name}</h3>
      <div className="messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.sender === 'You' ? 'sent' : 'received'}`}>
            <div className="avatar">{msg.sender.charAt(0)}</div>
            <div className="bubble">
              <div className="text">{msg.text}</div>
              <div className="meta">{msg.sender} • {msg.timestamp}</div>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="chat-form">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default ChatWindow;