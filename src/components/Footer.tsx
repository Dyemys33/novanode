import { Server } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-zinc-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500 text-white">
                <Server size={20} />
              </div>
              <span className="text-lg font-bold tracking-tight text-zinc-900">NovaNode</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-zinc-500">
              A hospedagem de Discord bots mais rápida e confiável do mercado brasileiro. 
              Performance sem compromisso para o seu projeto.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900">Links</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="/" className="text-sm text-zinc-500 hover:text-green-500">Início</a></li>
              <li><a href="/pricing" className="text-sm text-zinc-500 hover:text-green-500">Planos</a></li>
              <li><a href="/dashboard" className="text-sm text-zinc-500 hover:text-green-500">Dashboard</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900">Suporte</h3>
            <ul className="mt-4 space-y-2">
              <li><span className="text-sm text-zinc-500">Termos de Uso</span></li>
              <li><span className="text-sm text-zinc-500">Privacidade</span></li>
              <li><span className="text-sm text-zinc-500">Comunidade</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-zinc-100 pt-8 text-center">
          <p className="text-sm text-zinc-400">&copy; {new Date().getFullYear()} NovaNode Hosting. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
