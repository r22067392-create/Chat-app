import { useEffect, useState, useContext } from 'react';
import { AuthContext } from './AuthContext';
import { io } from 'socket.io-client';

function Chat() {
  const { token } = useContext(AuthContext);
  const [socket, setSocket] = useState(null);
  const [to, setTo] = useState('');
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const s = io('http://localhost:5000', {
      auth: { token },
    });
    s.on('receive_message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
    setSocket(s);
    return () => s.disconnect();
  }, [token]);

  const sendMessage = () => {
    socket.emit('private_message', { to, text });
    setMessages((prev) => [...prev, { sender: 'You', receiver: to, text }]);
    setText('');
  };

  return (
    <div>
      <input placeholder="To user" value={to} onChange={(e) => setTo(e.target.value)} />
      <input placeholder="Message" value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
      {messages.map((m, i) => (
        <p key={i}>{m.sender}: {m.text}</p>
      ))}
    </div>
  );
}