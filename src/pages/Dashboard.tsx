import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Server, RotateCw, Settings, Trash2, Upload, RefreshCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { renderService } from '../lib/render';

const Dashboard = () => {
  const [bots, setBots] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [newBotName, setNewBotName] = useState('');
  const [testerTimeLeft, setTesterTimeLeft] = useState<number | null>(null);

  // Lógica do cronômetro para o bot gratuito
  useEffect(() => {
    const timer = setInterval(() => {
      const startTime = localStorage.getItem('tester_bot_start');
      if (startTime) {
        const elapsed = Math.floor((Date.now() - parseInt(startTime)) / 1000);
        const remaining = 3600 - elapsed;
        
        if (remaining <= 0) {
          setTesterTimeLeft(0);
          // Opcional: remover o bot da lista se expirado
          setBots(prev => prev.filter(b => b.plan !== 'Tester'));
          localStorage.removeItem('tester_bot_start');
        } else {
          setTesterTimeLeft(remaining);
        }
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchBots = async () => {
    setIsLoading(true);
    try {
      const data = await renderService.listServices();
      const formatted = (data || []).map((item: any) => ({
        id: item.service.id,
        name: item.service.name,
        status: item.service.suspended === 'suspended' ? 'stopped' : 'running',
        plan: item.service.type === 'web_service' ? 'Pro' : 'Starter',
        ram: 'Syncing...',
        cpu: 'Syncing...',
        raw: item.service
      }));
      setBots(formatted);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBots();
  }, []);

  const createTester = () => {
    const hasTester = bots.some(b => b.plan === 'Tester') || localStorage.getItem('tester_bot_start');
    
    if (hasTester) {
      alert('Você já atingiu o limite de 1 bot gratuito por conta.');
      return;
    }

    const startTime = Date.now().toString();
    localStorage.setItem('tester_bot_start', startTime);
    
    const newBot = {
      id: 'tester-' + Math.random().toString(36).substr(2, 9),
      name: `Free Tester Bot`,
      status: 'running' as const,
      plan: 'Tester',
      ram: '0MB/512MB',
      cpu: '0%'
    };
    setBots([newBot, ...bots]);
    setTesterTimeLeft(3600);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-zinc-50 min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-zinc-900">Seus Bots</h1>
            <p className="text-zinc-500">Gerencie suas instâncias reais da Render.com.</p>
          </div>
          <div className="flex space-x-4">
            <button 
              onClick={fetchBots}
              className="flex items-center justify-center h-12 w-12 rounded-2xl bg-white border border-zinc-200 text-zinc-500 hover:text-green-500 transition-all"
            >
              <RefreshCcw size={18} className={isLoading ? 'animate-spin' : ''} />
            </button>
            <button 
              onClick={createTester}
              disabled={!!testerTimeLeft}
              className={`flex items-center space-x-2 rounded-2xl border px-6 py-3 text-sm font-bold transition-all ${
                testerTimeLeft 
                  ? 'bg-zinc-50 border-zinc-100 text-zinc-400 cursor-not-allowed' 
                  : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              <Plus size={18} />
              <span>{testerTimeLeft ? `Expira em ${formatTime(testerTimeLeft)}` : 'Plano Tester (1h)'}</span>
            </button>
            <button 
              onClick={() => setIsCreating(true)}
              className="flex items-center space-x-2 rounded-2xl bg-green-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-green-200 hover:bg-green-600 transition-all"
            >
              <Plus size={18} />
              <span>Novo Bot</span>
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="h-12 w-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-zinc-500 font-bold">Conectando à API da Render...</p>
          </div>
        ) : bots.length === 0 ? (
          <div className="bg-white rounded-[32px] p-12 text-center border border-dashed border-zinc-200">
             <Server size={48} className="mx-auto text-zinc-200 mb-4" />
             <h3 className="text-xl font-bold text-zinc-900">Nenhum serviço encontrado</h3>
             <p className="text-zinc-500 mt-2">Sua conta Render está vazia ou a chave é inválida.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bots.map((bot) => (
              <motion.div
                layout
                key={bot.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl border border-zinc-100 p-6 shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${bot.status === 'running' ? 'bg-green-100 text-green-600' : 'bg-zinc-100 text-zinc-400'}`}>
                      <Server size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-zinc-900">{bot.name}</h3>
                      <div className="flex items-center space-x-2">
                        <span className={`h-2 w-2 rounded-full ${bot.status === 'running' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                        <span className="text-xs font-medium text-zinc-500 uppercase">{bot.status}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="bg-zinc-50 px-3 py-1 rounded-full text-[10px] font-bold text-zinc-400 uppercase">
                      {bot.plan}
                    </div>
                    {bot.plan === 'Tester' && testerTimeLeft !== null && (
                      <span className="text-[10px] text-green-500 font-bold mt-1 animate-pulse">
                        {formatTime(testerTimeLeft)} restantes
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-zinc-50 rounded-2xl p-3">
                    <p className="text-[10px] text-zinc-400 font-bold uppercase mb-1">Status API</p>
                    <p className="text-sm font-bold text-zinc-700">{bot.status}</p>
                  </div>
                  <div className="bg-zinc-50 rounded-2xl p-3">
                    <p className="text-[10px] text-zinc-400 font-bold uppercase mb-1">ID Instância</p>
                    <p className="text-[10px] font-mono text-zinc-400 truncate">{bot.id}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-zinc-50">
                  <div className="flex space-x-2">
                    {!bot.id.startsWith('mock-') && (
                      <button 
                        onClick={async () => {
                          try {
                            await renderService.restartService(bot.id);
                            alert('Reiniciando serviço na Render...');
                          } catch (err) {
                            alert('Erro ao reiniciar. Verifique o CORS.');
                          }
                        }}
                        className="h-10 w-10 flex items-center justify-center rounded-xl bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                      >
                        <RotateCw size={18} />
                      </button>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <Link 
                      to={`/dashboard/${bot.id}`}
                      className="h-10 w-10 flex items-center justify-center rounded-xl bg-zinc-900 text-white hover:bg-zinc-800"
                    >
                      <Settings size={18} />
                    </Link>
                    <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Create Bot Modal */}
        {isCreating && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-900/60 p-4 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-lg rounded-[32px] bg-white p-8 shadow-2xl"
            >
              <h2 className="text-2xl font-black text-zinc-900 mb-6">Criar Novo Bot</h2>
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-bold uppercase text-zinc-400">Nome do Bot</label>
                  <input 
                    type="text" 
                    value={newBotName}
                    onChange={(e) => setNewBotName(e.target.value)}
                    placeholder="Ex: Meu Bot Incrível" 
                    className="mt-2 w-full rounded-2xl border border-zinc-100 bg-zinc-50 px-4 py-4 text-sm focus:border-green-500 focus:outline-none" 
                  />
                </div>
                
                <div className="border-2 border-dashed border-zinc-100 rounded-2xl p-8 text-center bg-zinc-50">
                  <Upload size={32} className="mx-auto text-zinc-300 mb-2" />
                  <p className="text-sm text-zinc-500 font-medium">Upload do arquivo .zip do bot</p>
                </div>

                <div className="flex space-x-4">
                  <button 
                    onClick={() => setIsCreating(false)}
                    className="flex-1 rounded-2xl bg-zinc-100 py-4 font-bold text-zinc-600 hover:bg-zinc-200"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={() => {
                      if(!newBotName) return;
                      setBots([{
                        id: 'mock-' + Math.random().toString(36).substr(2, 9),
                        name: newBotName,
                        status: 'running',
                        plan: 'Starter',
                        ram: '0MB/1GB',
                        cpu: '0%'
                      }, ...bots]);
                      setIsCreating(false);
                      setNewBotName('');
                    }}
                    className="flex-1 rounded-2xl bg-green-500 py-4 font-bold text-white shadow-lg shadow-green-100 hover:bg-green-600"
                  >
                    Criar Bot
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
