import { useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Play, Power, RotateCw, Terminal, Files, 
  BarChart3, Settings, ChevronLeft, Upload, 
  File, Folder, Download, Trash2, HardDrive
} from 'lucide-react';
import { useDropzone } from 'react-dropzone';

import { renderService } from '../lib/render';

const BotControl = () => {
  const { botId } = useParams();
  const [activeTab, setActiveTab] = useState<'console' | 'files' | 'stats' | 'settings'>('console');
  const [status, setStatus] = useState<'running' | 'stopped' | 'restarting'>('running');
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    '[SYSTEM] Conectado à API da Render.com',
    '[SYSTEM] Sincronizando logs do serviço...',
  ]);
  const [terminalInput, setTerminalInput] = useState('');

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;
    setLogs(prev => [`> ${terminalInput}`, ...prev]);
    setTerminalInput('');
  };

  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [botFiles, setBotFiles] = useState([
    { name: 'node_modules', type: 'dir' },
    { name: 'commands', type: 'dir' },
    { name: 'index.js', type: 'file', size: '2.4 KB' },
    { name: 'package.json', type: 'file', size: '0.8 KB' },
    { name: 'config.json', type: 'file', size: '0.2 KB' },
  ]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setLogs(prev => [`[SYSTEM] Iniciando upload de ${file.name}...`, ...prev]);
    setUploadProgress(0);

    // Simulação de progresso de upload real
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        setUploadProgress(100);
        clearInterval(interval);
        
        setTimeout(() => {
          setUploadProgress(null);
          setLogs(prev => [`[SUCCESS] Upload de ${file.name} concluído. Extraindo arquivos...`, ...prev]);
          
          // Adiciona o novo arquivo/projeto à lista
          setBotFiles(prev => [
            { name: file.name, type: 'file', size: `${(file.size / 1024).toFixed(1)} KB` },
            ...prev
          ]);

          setLogs(prev => [`[SYSTEM] Reiniciando instância para aplicar alterações...`, ...prev]);
          controlBot('restart');
        }, 1000);
      } else {
        setUploadProgress(progress);
      }
    }, 400);
  }, [botId]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'application/zip': ['.zip'] },
    multiple: false
  });

  const controlBot = async (action: 'start' | 'stop' | 'restart') => {
    if (!botId) return;
    setIsActionLoading(true);
    setLogs(prev => [`[SYSTEM] Executando comando: ${action.toUpperCase()}...`, ...prev]);

    try {
      if (action === 'start') {
        await renderService.resumeService(botId);
        setStatus('running');
      } else if (action === 'stop') {
        await renderService.suspendService(botId);
        setStatus('stopped');
      } else {
        await renderService.restartService(botId);
        setStatus('restarting');
        setTimeout(() => setStatus('running'), 5000);
      }
      setLogs(prev => [`[SUCCESS] Comando ${action} executado com sucesso na Render.`, ...prev]);
    } catch (error) {
      setLogs(prev => [`[ERROR] Falha ao executar comando: ${action}. Verifique suas credenciais.`, ...prev]);
    } finally {
      setIsActionLoading(false);
    }
  };

  const tabs = [
    { id: 'console', label: 'Console', icon: Terminal },
    { id: 'files', label: 'Arquivos', icon: Files },
    { id: 'stats', label: 'Métricas', icon: BarChart3 },
    { id: 'settings', label: 'Configurações', icon: Settings },
  ] as const;

  return (
    <div className="bg-zinc-50 min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <Link to="/dashboard" className="inline-flex items-center space-x-2 text-zinc-500 hover:text-green-500 mb-8 transition-colors">
          <ChevronLeft size={20} />
          <span className="font-semibold">Voltar para o Dashboard</span>
        </Link>

        <div className="bg-white rounded-[32px] border border-zinc-100 shadow-sm overflow-hidden">
          {/* Header Panel */}
          <div className="p-8 border-b border-zinc-50 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex items-center space-x-6">
              <div className={`h-20 w-20 rounded-[24px] flex items-center justify-center text-white ${status === 'running' ? 'bg-green-500 shadow-xl shadow-green-100' : 'bg-zinc-300'}`}>
                <HardDrive size={36} />
              </div>
              <div>
                <h1 className="text-2xl font-black text-zinc-900">Moderator Bot</h1>
                <p className="text-zinc-500 text-sm font-medium">ID: {botId} • Plan: Starter</p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${status === 'running' ? 'bg-green-500 animate-pulse' : status === 'restarting' ? 'bg-yellow-500 animate-bounce' : 'bg-red-500'}`} />
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{status}</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 w-full lg:w-auto">
              {status !== 'running' ? (
                <button 
                  onClick={() => controlBot('start')}
                  disabled={isActionLoading}
                  className="flex-1 lg:flex-none flex items-center justify-center space-x-2 bg-green-500 text-white px-8 py-3 rounded-2xl font-bold hover:bg-green-600 transition-all shadow-lg shadow-green-100 disabled:opacity-50"
                >
                  <Play size={18} fill="currentColor" />
                  <span>{isActionLoading ? 'Processando...' : 'Iniciar'}</span>
                </button>
              ) : (
                <button 
                  onClick={() => controlBot('stop')}
                  disabled={isActionLoading}
                  className="flex-1 lg:flex-none flex items-center justify-center space-x-2 bg-zinc-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-zinc-800 transition-all disabled:opacity-50"
                >
                  <Power size={18} />
                  <span>{isActionLoading ? 'Processando...' : 'Parar'}</span>
                </button>
              )}
              <button 
                onClick={() => controlBot('restart')}
                disabled={isActionLoading}
                className="flex-1 lg:flex-none flex items-center justify-center space-x-2 bg-zinc-100 text-zinc-700 px-8 py-3 rounded-2xl font-bold hover:bg-zinc-200 transition-all disabled:opacity-50"
              >
                <RotateCw size={18} className={isActionLoading ? 'animate-spin' : ''} />
                <span>Reiniciar</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* Sidebar Tabs */}
            <div className="w-full lg:w-64 border-r border-zinc-50 p-4 space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    activeTab === tab.id 
                      ? 'bg-green-50 text-green-600' 
                      : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900'
                  }`}
                >
                  <tab.icon size={20} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-8 bg-zinc-50/30">
              {activeTab === 'console' && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="bg-zinc-900 rounded-3xl p-6 h-[450px] font-mono text-sm text-zinc-300 overflow-y-auto flex flex-col-reverse shadow-inner"
                >
                  <div className="flex flex-col h-full">
                    <div className="flex-1 space-y-1">
                      {logs.map((log, i) => (
                        <div key={i} className={log.startsWith('[SYSTEM]') ? 'text-green-400' : log.startsWith('>') ? 'text-white font-bold' : 'text-zinc-300'}>
                          {log}
                        </div>
                      ))}
                    </div>
                    <form onSubmit={handleTerminalSubmit} className="mt-4 flex items-center space-x-2 border-t border-zinc-800 pt-4">
                      <span className="text-green-500 font-bold">$</span>
                      <input 
                        type="text" 
                        value={terminalInput}
                        onChange={(e) => setTerminalInput(e.target.value)}
                        placeholder="Digite um comando..."
                        className="flex-1 bg-transparent border-none outline-none text-zinc-300 placeholder:text-zinc-700"
                      />
                    </form>
                  </div>
                </motion.div>
              )}

              {activeTab === 'files' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                  <div 
                    {...getRootProps()} 
                    className={`relative border-2 border-dashed rounded-[32px] p-12 text-center transition-all ${
                      isDragActive ? 'border-green-500 bg-green-50' : 'border-zinc-200 bg-white hover:border-green-300'
                    } ${uploadProgress !== null ? 'pointer-events-none' : ''}`}
                  >
                    <input {...getInputProps()} />
                    
                    {uploadProgress !== null ? (
                      <div className="space-y-4">
                        <div className="mx-auto h-2 w-64 bg-zinc-100 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-green-500" 
                            initial={{ width: 0 }}
                            animate={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                        <p className="text-sm font-bold text-green-600 animate-pulse">
                          Enviando e Processando: {Math.round(uploadProgress)}%
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <div className="h-16 w-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-4">
                          <Upload size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-900">Arraste seu bot aqui</h3>
                        <p className="text-zinc-500 mt-2">Apenas arquivos .zip contendo o bot em JavaScript</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-3xl border border-zinc-100 overflow-hidden">
                    <div className="p-4 bg-zinc-50 border-b border-zinc-100 flex justify-between items-center">
                      <span className="text-sm font-bold text-zinc-900">Diretório Raiz</span>
                      <div className="flex space-x-4">
                        <button className="text-xs font-bold text-green-500 hover:underline">Nova Pasta</button>
                        <button className="text-xs font-bold text-zinc-400 hover:text-zinc-600">Atualizar</button>
                      </div>
                    </div>
                    <div className="divide-y divide-zinc-50">
                      {botFiles.map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 hover:bg-zinc-50 group">
                          <div className="flex items-center space-x-3">
                            {item.type === 'dir' ? <Folder size={20} className="text-zinc-400" /> : <File size={20} className="text-zinc-400" />}
                            <span className="text-sm font-medium text-zinc-700">{item.name}</span>
                          </div>
                          <div className="flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="text-zinc-400 hover:text-green-500"><Download size={16} /></button>
                            <button className="text-zinc-400 hover:text-red-500"><Trash2 size={16} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'stats' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-3xl border border-zinc-100">
                    <h4 className="text-sm font-bold text-zinc-400 uppercase mb-4">Uso de Memória RAM</h4>
                    <div className="h-4 w-full bg-zinc-100 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 w-[45%]" />
                    </div>
                    <div className="mt-2 flex justify-between text-xs font-bold text-zinc-600">
                      <span>460 MB</span>
                      <span>1024 MB</span>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-zinc-100">
                    <h4 className="text-sm font-bold text-zinc-400 uppercase mb-4">Uso de CPU</h4>
                    <div className="h-4 w-full bg-zinc-100 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 w-[12%]" />
                    </div>
                    <div className="mt-2 flex justify-between text-xs font-bold text-zinc-600">
                      <span>12%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BotControl;
