import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'system', content: 'Namaste! I am Kisan Sahayak. How can I help you with your farming or housing queries today?' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const toggleChat = () => setIsOpen(!isOpen);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const { data } = await axios.post('http://localhost:5000/api/chat', {
                message: input
            });
            const botMessage = { role: 'assistant', content: data.reply };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error(error);
            const msg = error.response?.data?.error || error.response?.data?.message || "Sorry, I am having trouble connecting to the network right now.";
            const errorMessage = { role: 'assistant', content: `Error: ${msg}` };
            setMessages(prev => [...prev, errorMessage]);
        }
        setLoading(false);
    };

    return (
        <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000, fontFamily: 'Arial, sans-serif' }}>
            {/* Chat Window */}
            {isOpen && (
                <div style={{
                    width: '350px',
                    height: '400px',
                    maxHeight: '70vh',
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '20px',
                    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                    display: 'flex',
                    flexDirection: 'column',
                    marginBottom: '10px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 255, 255, 0.18)'
                }} className="animate-fade-in">

                    {/* Header */}
                    <div style={{
                        padding: '15px',
                        background: 'linear-gradient(135deg, #1b5e20 0%, #4caf50 100%)',
                        color: 'white',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <h3 style={{ margin: 0, fontSize: '1.1rem' }}>🤖 Kisan Sahayak</h3>
                        <button onClick={toggleChat} style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.2rem', cursor: 'pointer' }}>×</button>
                    </div>

                    {/* Messages Body */}
                    <div style={{ flex: 1, padding: '15px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {messages.map((msg, idx) => (
                            <div key={idx} style={{
                                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                backgroundColor: msg.role === 'user' ? '#e8f5e9' : '#f5f5f5',
                                color: '#333',
                                padding: '10px 15px',
                                borderRadius: '15px',
                                maxWidth: '80%',
                                borderTopLeftRadius: msg.role === 'assistant' ? '2px' : '15px',
                                borderTopRightRadius: msg.role === 'user' ? '2px' : '15px',
                                boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                                fontSize: '0.9rem',
                                lineHeight: '1.4'
                            }}>
                                {msg.content}
                            </div>
                        ))}
                        {loading && (
                            <div style={{ alignSelf: 'flex-start', color: '#888', fontStyle: 'italic', fontSize: '0.8rem', paddingLeft: '10px' }}>
                                Thinking...
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <form onSubmit={handleSend} style={{ display: 'flex', padding: '10px', borderTop: '1px solid #eee' }}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about crops, schemes..."
                            style={{
                                flex: 1,
                                padding: '10px',
                                borderRadius: '20px',
                                border: '1px solid #ddd',
                                outline: 'none',
                                marginRight: '10px'
                            }}
                        />
                        <button type="submit" disabled={loading} style={{
                            backgroundColor: '#4caf50',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '40px',
                            height: '40px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                        }}>
                            ➤
                        </button>
                    </form>
                </div>
            )}

            {/* Toggle Button */}
            <button onClick={toggleChat} style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: '#2e7d32', // Darker green
                color: 'white',
                border: 'none',
                boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                cursor: 'pointer',
                fontSize: '2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.3s'
            }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                💬
            </button>
        </div>
    );
};

export default Chatbot;
