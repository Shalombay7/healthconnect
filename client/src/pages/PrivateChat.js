import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

function PrivateChat() {
  const { doctorId } = useParams();
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    socket.emit('joinRoom', { roomId: doctorId });
    socket.on('receiveMessage', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
    return () => socket.off('receiveMessage');
  }, [doctorId]);

  const sendMessage = () => {
    socket.emit('sendMessage', { roomId: doctorId, message, senderId: 'user_id' });
    setMessage('');
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">Chat with Doctor</h1>
      <div className="h-64 overflow-y-auto border p-4">
        {messages.map((msg, index) => (
          <div key={index}>{msg.senderId}: {msg.message}</div>
        ))}
      </div>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border p-2 w-full"
      />
      <button onClick={sendMessage} className="bg-blue-500 text-white px-4 py-2 rounded">Send</button>
    </div>
  );
}

export default PrivateChat;