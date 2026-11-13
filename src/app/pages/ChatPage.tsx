import { useState } from 'react';
import { Send, Paperclip, Phone, Video, MoreVertical, TrendingDown, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export function ChatPage() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'buyer',
      text: 'Hi, I am interested in your Swift VXI 2021',
      time: '10:30 AM',
    },
    {
      id: 2,
      sender: 'seller',
      text: 'Hello! Thanks for your interest. The car is in excellent condition.',
      time: '10:32 AM',
    },
    {
      id: 3,
      sender: 'buyer',
      text: 'What is your final price? Any room for negotiation?',
      time: '10:35 AM',
    },
    {
      id: 4,
      sender: 'ai',
      text: 'AI Suggestion: Based on market analysis, a fair negotiation range is ₹5.70L - ₹5.80L',
      time: '10:35 AM',
      suggestion: { min: 570000, max: 580000 },
    },
    {
      id: 5,
      sender: 'seller',
      text: 'Listed price is ₹5.85L. I can consider ₹5.75L as final price.',
      time: '10:38 AM',
    },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([
        ...messages,
        {
          id: messages.length + 1,
          sender: 'buyer',
          text: message,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setMessage('');
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card/50 backdrop-blur-xl rounded-2xl border border-border overflow-hidden" style={{ height: 'calc(100vh - 160px)' }}>
          <div className="flex h-full">
            <div className="w-80 border-r border-border">
              <div className="p-4 border-b border-border">
                <h2 className="text-xl font-semibold">Messages</h2>
              </div>
              <div className="overflow-y-auto" style={{ height: 'calc(100% - 73px)' }}>
                {[
                  {
                    name: 'Rajesh Kumar',
                    car: 'Swift VXI 2021',
                    lastMessage: 'I can consider ₹5.75L as final price.',
                    time: '10:38 AM',
                    unread: 2,
                    active: true,
                  },
                  {
                    name: 'Priya Sharma',
                    car: 'Hyundai i20',
                    lastMessage: 'Is the car still available?',
                    time: 'Yesterday',
                    unread: 0,
                    active: false,
                  },
                ].map((chat, index) => (
                  <div
                    key={index}
                    className={`p-4 border-b border-border cursor-pointer transition-all ${
                      chat.active ? 'bg-primary/10' : 'hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-lg font-semibold">{chat.name[0]}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold truncate">{chat.name}</h3>
                          <span className="text-xs text-muted-foreground flex-shrink-0">{chat.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mb-1">{chat.car}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
                          {chat.unread > 0 && (
                            <span className="ml-2 px-2 py-0.5 rounded-full bg-primary text-white text-xs flex-shrink-0">
                              {chat.unread}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 flex flex-col">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="font-semibold">R</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Rajesh Kumar</h3>
                    <p className="text-xs text-muted-foreground">Swift VXI 2021 • Online</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-muted transition-all">
                    <Phone className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-muted transition-all">
                    <Video className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-muted transition-all">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg, index) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex ${msg.sender === 'buyer' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.sender === 'ai' ? (
                      <div className="max-w-lg w-full">
                        <div className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                              <TrendingDown className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-primary mb-1">AI Negotiation Assistant</p>
                              <p className="text-sm">{msg.text}</p>
                            </div>
                          </div>
                          {msg.suggestion && (
                            <div className="grid grid-cols-2 gap-3">
                              <div className="p-3 rounded-lg bg-card/50">
                                <p className="text-xs text-muted-foreground mb-1">Fair Min</p>
                                <p className="font-semibold text-green-500">₹{(msg.suggestion.min / 100000).toFixed(2)}L</p>
                              </div>
                              <div className="p-3 rounded-lg bg-card/50">
                                <p className="text-xs text-muted-foreground mb-1">Fair Max</p>
                                <p className="font-semibold text-primary">₹{(msg.suggestion.max / 100000).toFixed(2)}L</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className={`max-w-md ${msg.sender === 'buyer' ? 'bg-gradient-to-br from-primary to-accent' : 'bg-muted'} rounded-2xl px-4 py-3`}>
                        <p className={`${msg.sender === 'buyer' ? 'text-white' : 'text-foreground'}`}>{msg.text}</p>
                        <p className={`text-xs mt-1 ${msg.sender === 'buyer' ? 'text-white/70' : 'text-muted-foreground'}`}>
                          {msg.time}
                        </p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="p-4 border-t border-border">
                <div className="flex items-center gap-3">
                  <button className="p-2 rounded-lg hover:bg-muted transition-all">
                    <Paperclip className="w-5 h-5 text-muted-foreground" />
                  </button>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-3 bg-muted rounded-xl border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                  <button
                    onClick={handleSend}
                    className="p-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:shadow-primary/50 transition-all"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
