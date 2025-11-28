import React, { useState, useEffect, useRef } from 'react';
import { Send, MoreHorizontal, Shield, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: '1', user: 'DaveyB_99', avatar: 'https://picsum.photos/seed/u1/40/40', message: 'Come on you Cannons! 🔴', timestamp: '14:55' },
  { id: '2', user: 'SarahJ', avatar: 'https://picsum.photos/seed/u2/40/40', message: 'Looking sharp today lads.', timestamp: '14:56' },
  { id: '3', user: 'Admin', avatar: '', message: 'Welcome to the official match stream. Please be respectful in chat.', timestamp: '14:50', isMod: true },
  { id: '4', user: 'TacticsTim', avatar: 'https://picsum.photos/seed/u3/40/40', message: 'That pressing trap is working beautifully.', timestamp: '14:58' },
  { id: '5', user: 'AwayDayRob', avatar: 'https://picsum.photos/seed/u4/40/40', message: 'Any updates on the injury?', timestamp: '15:01' },
  { id: '6', user: 'GoalMachine', avatar: 'https://picsum.photos/seed/u5/40/40', message: 'Need a goal before half time!', timestamp: '15:02' },
  { id: '7', user: 'LocalFan', avatar: 'https://picsum.photos/seed/u6/40/40', message: 'Love the new camera angle on VEO view.', timestamp: '15:03' },
];

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      user: 'You',
      avatar: 'https://picsum.photos/seed/you/40/40',
      message: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  return (
    <div className="flex flex-col h-full bg-transparent">
      {/* Glass Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/5 bg-white/5 backdrop-blur-md">
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-cw-red animate-pulse"></div>
           <h3 className="font-bold text-white text-sm tracking-wide">LIVE CHAT</h3>
        </div>
        <button className="text-gray-400 hover:text-white p-1 hover:bg-white/10 rounded-lg transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Area - Transparent with subtle gradient */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4 bg-gradient-to-b from-transparent to-black/20">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 group animate-in slide-in-from-bottom-2 duration-300`}>
            {msg.avatar ? (
              <img src={msg.avatar} alt={msg.user} className="w-8 h-8 rounded-full object-cover shrink-0 ring-2 ring-transparent group-hover:ring-white/20 transition-all" />
            ) : (
               <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cw-red to-red-900 flex items-center justify-center shrink-0 shadow-glow">
                  <Shield className="w-3 h-3 text-white" />
               </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2 mb-0.5">
                <span className={`text-sm font-bold truncate ${msg.isMod ? 'text-cw-red drop-shadow-md' : 'text-gray-300 group-hover:text-white transition-colors'}`}>
                  {msg.user}
                </span>
                {msg.isMod && <Shield className="w-3 h-3 text-cw-red" />}
                <span className="text-[10px] text-gray-600 group-hover:text-gray-500 transition-colors">{msg.timestamp}</span>
              </div>
              <div className={`text-sm text-gray-300 break-words leading-relaxed ${msg.isMod ? 'bg-cw-red/10 border border-cw-red/20 p-2 rounded-lg rounded-tl-none' : ''}`}>
                 {msg.message}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area - Floating Glass */}
      <div className="p-4 bg-black/40 backdrop-blur-xl border-t border-white/5">
        <div className="flex gap-2 mb-3 overflow-x-auto scrollbar-hide">
           {['🔥 Hype', '👏 Clap', '⚽ Goal', '🔴 Cards'].map(reaction => (
              <button key={reaction} className="text-xs bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white px-3 py-1.5 rounded-full transition-all border border-white/5 whitespace-nowrap">
                {reaction}
              </button>
           ))}
        </div>
        <form onSubmit={handleSendMessage} className="relative group">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Send a message..."
            className="w-full bg-white/5 text-white border border-white/10 rounded-xl pl-4 pr-12 py-3.5 focus:outline-none focus:border-cw-red/50 focus:bg-white/10 focus:shadow-glow transition-all placeholder-gray-500 text-sm backdrop-blur-sm"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-cw-grey hover:text-white hover:bg-cw-red rounded-lg transition-all duration-300"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;