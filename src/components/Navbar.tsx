import { Link } from 'react-router-dom';
import { Server } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500 text-white shadow-lg shadow-green-200">
            <Server size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-zinc-900">Nova<span className="text-green-500">Node</span></span>
        </Link>

        <div className="hidden space-x-8 md:flex">
          <Link to="/" className="text-sm font-medium text-zinc-600 transition-colors hover:text-green-500">Início</Link>
          <Link to="/pricing" className="text-sm font-medium text-zinc-600 transition-colors hover:text-green-500">Planos</Link>
          <Link to="/support" className="text-sm font-medium text-zinc-600 transition-colors hover:text-green-500">Suporte</Link>
          <Link to="/dashboard" className="text-sm font-medium text-zinc-600 transition-colors hover:text-green-500">Dashboard</Link>
        </div>

        <div className="flex items-center space-x-4">
          <Link to="/dashboard" className="hidden text-sm font-semibold text-zinc-900 md:block">Entrar</Link>
          <Link to="/pricing" className="rounded-full bg-green-500 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-green-200 transition-all hover:bg-green-600 hover:shadow-green-300 active:scale-95">
            Começar Agora
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
