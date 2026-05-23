import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, ShieldCheck, Zap, LifeBuoy, ArrowRight } from 'lucide-react';
import axios from 'axios';
import { CONFIG } from '../lib/config';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const Support = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Bem-vindo à Central de Atendimento NovaNode. Sou seu assistente técnico especializado em hospedagem de bots para Discord. Como posso ajudar com sua infraestrutura hoje?' }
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
    const updatedMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(updatedMessages as Message[]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          model: 'mixtral-8x7b-32768',
          messages: [
            { 
              role: 'system', 
              content: 'Você é o Engenheiro de Suporte Senior da NovaNode. Sua função é resolver problemas técnicos de hospedagem de Discord bots. Seja direto, técnico e não use emojis. Planos: Tester (1h grátis), Starter (R$5), Pro (R$25), Elite (R$50), Behemoth (R$100). Infraestrutura baseada em Render.com e pagamentos via Asaas. Responda em Português do Brasil.' 
            },
            ...updatedMessages.map(m => ({ role: m.role, content: m.content }))
          ],
          temperature: 0.3,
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
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Ocorreu um erro na comunicação com o servidor de IA. Por favor, tente novamente.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Informações de Suporte */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-black text-zinc-900 mb-4">Central de <span className="text-green-500">Suporte</span></h1>
              <p className="text-zinc-500">Nossa IA está treinada para resolver qualquer dúvida técnica sobre sua hospedagem em segundos.</p>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 group hover:border-green-200 transition-colors">
                <ShieldCheck className="text-green-500 mb-4" size={28} />
                <h3 className="font-bold text-zinc-900 mb-2">Segurança Total</h3>
                <p className="text-xs text-zinc-500">Seus dados e códigos estão protegidos por criptografia de ponta a ponta.</p>
              </div>
              <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 group hover:border-green-200 transition-colors">
                <Zap className="text-green-500 mb-4" size={28} />
                <h3 className="font-bold text-zinc-900 mb-2">Resposta Instantânea</h3>
                <p className="text-xs text-zinc-500">Tempo médio de resposta inferior a 2 segundos via IA.</p>
              </div>
              <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 group hover:border-green-200 transition-colors">
                <LifeBuoy className="text-green-500 mb-4" size={28} />
                <h3 className="font-bold text-zinc-900 mb-2">Documentação</h3>
                <p className="text-xs text-zinc-500">Acesse nossa wiki completa para guias passo a passo.</p>
              </div>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-2 flex flex-col h-[700px] bg-white rounded-[40px] border border-zinc-100 shadow-2xl shadow-green-500/5 overflow-hidden">
            <div className="p-6 border-b border-zinc-50 flex items-center justify-between bg-zinc-900 text-white">
              <div className="flex items-center space-x-4">
                <div className="h-10 w-10 rounded-2xl bg-green-500 flex items-center justify-center">
                  <Bot size={24} />
                </div>
                <div>
                  <h2 className="font-bold leading-none">NovaNode AI Agent</h2>
                  <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest">Online • Suporte Técnico</span>
                </div>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 bg-zinc-50/30">
              <AnimatePresence>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] rounded-[24px] px-6 py-4 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-green-500 text-white shadow-xl shadow-green-100'
                        : 'bg-white text-zinc-700 border border-zinc-100 shadow-sm'
                    }`}>
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-zinc-100 rounded-full px-6 py-2 flex items-center space-x-2 shadow-sm">
                    <div className="flex space-x-1">
                      <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase">Processando</span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-white border-t border-zinc-50">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Descreva seu problema ou dúvida..."
                  className="w-full rounded-2xl border border-zinc-100 bg-zinc-50 pl-6 pr-16 py-5 text-sm focus:border-green-500 focus:outline-none transition-all"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading}
                  className="absolute right-2 top-2 h-12 w-12 rounded-xl bg-zinc-900 text-white flex items-center justify-center hover:bg-green-500 transition-all disabled:bg-zinc-200"
                >
                  <Send size={20} />
                </button>
              </div>
              <p className="mt-4 text-center text-[10px] text-zinc-400 font-medium">
                Respostas geradas por IA. Para casos críticos, solicite falar com um humano.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Support;
