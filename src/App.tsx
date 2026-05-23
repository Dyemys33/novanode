import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SupportChat from './components/SupportChat';

const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const BotControl = lazy(() => import('./pages/BotControl'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Support = lazy(() => import('./pages/Support'));

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-green-200 selection:text-green-900 overflow-x-hidden">
        <Navbar />
        <main>
          <Suspense fallback={
            <div className="flex h-screen w-full items-center justify-center">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-green-500 border-t-transparent" />
            </div>
          }>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/support" element={<Support />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/dashboard/:botId" element={<BotControl />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>
        <Footer />
        <SupportChat />
      </div>
    </Router>
  );
}

export default App;
