import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Zap, Cpu, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.15], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.15], [0, -100]);
  const rotateX = useTransform(scrollYProgress, [0, 0.15], [0, 15]);

  const features = [
    {
      title: 'Performance Extrema',
      description: 'Processadores de última geração e armazenamento NVMe para execução instantânea.',
      icon: <Zap className="text-green-500" size={32} />,
    },
    {
      title: 'Proteção DDoS',
      description: 'Sua aplicação segura contra ataques maliciosos com nossa proteção de nível empresarial.',
      icon: <Shield className="text-green-500" size={32} />,
    },
    {
      title: 'Painel Moderno',
      description: 'Gerencie arquivos, logs e status do seu bot em uma interface intuitiva.',
      icon: <Cpu className="text-green-500" size={32} />,
    },
    {
      title: 'Uptime 99.9%',
      description: 'Infraestrutura redundante para garantir que seu bot nunca fique offline.',
      icon: <Globe className="text-green-500" size={32} />,
    },
  ];

  return (
    <div ref={containerRef} className="relative">
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white pt-20 perspective-1000">
        <motion.div 
          style={{ opacity, scale, y, rotateX }}
          className="container relative z-10 mx-auto px-4 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 inline-flex items-center space-x-2 rounded-full bg-green-50 px-4 py-1.5 text-sm font-semibold text-green-600 border border-green-100">
              <Zap size={14} />
              <span>A nova era da hospedagem chegou</span>
            </span>
            <h1 className="mb-6 text-5xl font-black tracking-tight text-zinc-900 sm:text-7xl">
              Hospede seu Bot com <br />
              <span className="text-green-500">Poder Absoluto</span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-500 sm:text-xl">
              Infraestrutura de alta performance para Discord bots. 
              Simples, rápido e incrivelmente potente. Comece agora gratuitamente.
            </p>
            <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-6 sm:space-y-0">
              <Link
                to="/pricing"
                className="group flex items-center space-x-2 rounded-full bg-green-500 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-green-200 transition-all hover:bg-green-600 hover:shadow-green-300 active:scale-95"
              >
                <span>Ver Planos</span>
                <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
              </Link>
              <Link
                to="/dashboard"
                className="rounded-full bg-zinc-900 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-zinc-200 transition-all hover:bg-zinc-800 active:scale-95"
              >
                Teste Grátis
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 40 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-16 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl"
          >
            <img 
              src="/hero-bg.jpg" 
              alt="NovaNode Dashboard Preview" 
              className="h-auto w-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
        </motion.div>

        {/* Abstract Background Elements */}
        <div className="absolute left-0 top-0 -z-10 h-full w-full">
          <div className="absolute left-[-10%] top-[20%] h-96 w-96 rounded-full bg-green-200/20 blur-[120px]" />
          <div className="absolute right-[-10%] bottom-[20%] h-96 w-96 rounded-full bg-green-300/20 blur-[120px]" />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-zinc-50 py-32">
        <div className="container mx-auto px-4">
          <div className="mb-20 text-center">
            <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl">Por que escolher a NovaNode?</h2>
            <p className="mt-4 text-zinc-500">Tecnologia de ponta para quem não aceita menos que o melhor.</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: -5,
                  translateZ: 20
                }}
                className="group rounded-3xl border border-zinc-100 bg-white p-8 shadow-sm transition-all hover:border-green-200 hover:shadow-xl hover:shadow-green-500/5 perspective-1000"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 transition-colors group-hover:bg-green-500 group-hover:text-white">
                  {feature.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-zinc-900">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-500">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Numbers */}
      <section className="bg-white py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between space-y-12 lg:flex-row lg:space-y-0">
            <div className="max-w-xl text-center lg:text-left">
              <h2 className="text-4xl font-bold text-zinc-900">Nossa infraestrutura escala com você.</h2>
              <p className="mt-6 text-lg text-zinc-500">
                Seja para um bot pequeno ou uma aplicação com milhões de usuários, 
                temos a estrutura necessária para manter tudo rodando perfeitamente.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="text-green-500" />
                  <span className="font-semibold text-zinc-700">Painel Customizado</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="text-green-500" />
                  <span className="font-semibold text-zinc-700">Setup Instantâneo</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="text-green-500" />
                  <span className="font-semibold text-zinc-700">Baixa Latência</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="text-green-500" />
                  <span className="font-semibold text-zinc-700">Backup Diário</span>
                </div>
              </div>
            </div>
            
            <div className="relative w-full max-w-md">
              <div className="aspect-square rounded-full bg-gradient-to-br from-green-500 to-green-300 opacity-10 blur-3xl" />
              <div className="relative flex flex-col space-y-6">
                <div className="ml-0 flex items-center space-x-4 rounded-2xl border border-zinc-100 bg-white p-6 shadow-xl lg:ml-12">
                   <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">12k</div>
                   <div>
                     <p className="font-bold text-zinc-900">Bots Ativos</p>
                     <p className="text-sm text-zinc-500">Crescendo a cada dia</p>
                   </div>
                </div>
                <div className="mr-0 flex items-center space-x-4 rounded-2xl border border-zinc-100 bg-white p-6 shadow-xl lg:mr-12">
                   <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">99%</div>
                   <div>
                     <p className="font-bold text-zinc-900">Uptime Médio</p>
                     <p className="text-sm text-zinc-500">Disponibilidade total</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
