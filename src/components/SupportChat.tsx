import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { CONFIG } from '../lib/config';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SupportChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Olá! Sou o assistente da NovaNode. Como posso ajudar com sua hospedagem hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    const updatedMessages: Message[] = [...messages, { role: 'user', content: userMsg }];
    
    setInput('');
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          model: 'mixtral-8x7b-32768',
          messages: [
            { 
              role: 'system', 
              content: 'Você é o Assistente Virtual da NovaNode. Seja profissional, moderno e técnico. A NovaNode hospeda bots de Discord com alta performance. Planos de R$5 a R$100. Oferecemos um plano tester gratuito de 1 hora. Não use emojis em suas respostas. Fale em Português do Brasil.' 
            },
            ...updatedMessages.map(m => ({ role: m.role, content: m.content }))
          ],
          temperature: 0.5,
        },
        {
          headers: {
            'Authorization': `Bearer ${CONFIG.SUPPORT_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const assistantMsg = response.data.choices[0].message.content;
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMsg }]);
    } catch (error: any) {
      console.error('Support Chat Error:', error.response?.data || error.message);
      setMessages(prev => [...prev, { role: 'assistant', content: 'O sistema de suporte esta temporariamente indisponivel. Por favor, tente novamente em alguns instantes.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 flex h-[500px] w-[350px] flex-col overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-green-500 p-4 text-white">
              <div className="flex items-center space-x-2">
                <div className="rounded-full bg-white/20 p-1">
                  <Bot size={20} />
                </div>
                <span className="font-semibold">Suporte NovaNode</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-green-100">
                <X size={20} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                    msg.role === 'user' 
                      ? 'bg-green-500 text-white shadow-md shadow-green-100' 
                      : 'bg-zinc-100 text-zinc-800'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-100 text-zinc-400 rounded-2xl px-4 py-2 text-xs">
                    Digitando...
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-zinc-100 p-4">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Como podemos ajudar?"
                  className="flex-1 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm focus:border-green-500 focus:outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white transition-colors hover:bg-green-600 disabled:bg-zinc-300"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl shadow-green-200 transition-colors hover:bg-green-600"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>
    </div>
  );
};

export default SupportChat;
