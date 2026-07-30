import { useEffect, useState } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import StudentProjects from './components/StudentProjects';
import Demo from './components/Demo';
import Pricing from './components/Pricing';
import Quotation from './components/Quotation';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Blog from './components/Blog';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import { useLiveCurrencies } from './hooks/useLiveCurrencies';

function LoadingScreen() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(t);
  }, []);
  if (done) return null;
  return (
    <div className="fixed inset-0 z-[200] grid place-items-center bg-ink transition-opacity duration-500">
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500 shadow-glow-lg">
            <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none">
              <path d="M24 22L14 32l10 10" stroke="#111" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M40 22l10 10-10 10" stroke="#111" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M35 18l-6 28" stroke="#111" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-display text-xl font-800 text-white">
            CodeCraft<span className="text-emerald-500"> Studio</span>
          </span>
        </div>
        <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-marquee rounded-full bg-emerald-500" />
        </div>
      </div>
    </div>
  );
}

function CursorGlow() {
  useEffect(() => {
    const dot = document.createElement('div');
    dot.style.cssText =
      'position:fixed;width:400px;height:400px;border-radius:50%;pointer-events:none;z-index:0;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(0,200,83,0.08),transparent);transition:opacity .3s;mix-blend-mode:screen';
    document.body.appendChild(dot);
    const move = (e: MouseEvent) => {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
    };
    window.addEventListener('mousemove', move);
    return () => {
      window.removeEventListener('mousemove', move);
      document.body.removeChild(dot);
    };
  }, []);
  return null;
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState('English');
  const [currency, setCurrency] = useState('INR');
  const { currencies, isLive, lastUpdated } = useLiveCurrencies();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <>
      <LoadingScreen />
      <CursorGlow />
      <AnimatedBackground />
      <Navbar dark={dark} setDark={setDark} lang={lang} setLang={setLang} />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Portfolio />
        <StudentProjects />
        <Demo />
        <Pricing currency={currency} currencies={currencies} />
        <Quotation
          currency={currency}
          setCurrency={setCurrency}
          currencies={currencies}
          isLive={isLive}
          lastUpdated={lastUpdated}
        />
        <Testimonials />
        <About />
        <Blog />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
