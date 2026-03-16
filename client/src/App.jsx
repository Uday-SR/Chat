import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import './App.css';

const socket = io('http://localhost:5000');

function App() {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    socket.on('receive_message', (data) => {
      console.log("Received", data);
      setChat(prevChat => {
        const updatedChat = [...prevChat, data];
        console.log("Current chat state:", updatedChat);
        return updatedChat;
      });
    });
    
    socket.on('connect_error', (err) => {
      console.error("Connection Error:", err.message);
    });

    return () => {
      socket.off('receive_message');
      socket.off('connect_error');
    };
  }, []);

  const sendMessage = () => {
    if (message.trim() !== '') {
      setIsSending(true);
      socket.emit('send_message', { message, sender: socket.id });
      setMessage('');
      setIsSending(false);
    }
  };

  return (
    <div className='container'>
      
      <header>

        <h1>Talk</h1>

      </header> 

      <main>
        <div className='main'>
          <section className='form'>

            <input
              style={{ flex: 1, padding: '0.5rem' }}
              type="text"
              value={message}
              placeholder="Type a message..."
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
            />

            <button style={{ padding: '0.5rem 1rem' }} onClick={sendMessage}>
              Send
            </button>

          </section>
         
          <section style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '1rem',
            minHeight: '200px',
            backgroundColor: '#f9f9f9',
            top: '1rem',
          }}>
            {chat.length === 0 ? (
              <p>No messages yet...</p>
            ) : (
               chat.map((msg) => {
                return (
                  <div key={msg.id} >
                    {msg.sender} : {msg.message}
                  </div>
                )  
              })
            )}
          </section>
        </div> 
      </main>   
    </div>
  );
}  

export default App;


