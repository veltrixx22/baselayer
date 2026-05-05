import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  User, 
  ShoppingBag, 
  ArrowRight, 
  Mail, 
  Twitter,
  Facebook,
  Share2,
  ChevronRight,
  ShieldCheck,
  Zap,
  Globe,
  Snowflake,
  Lock,
  Package,
  X,
  CheckCircle2
} from 'lucide-react';

// --- Types ---
interface TimeLeft {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// --- Components ---

const ReservationModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/reserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });

      if (response.ok) {
        setStep('success');
      } else {
        alert('Erro ao processar reserva. Tente novamente.');
      }
    } catch (error) {
      console.error('Erro na reserva:', error);
      alert('Erro de conexão. Verifique sua internet.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-black border border-white/10 p-8 sm:p-12 overflow-hidden ice-block"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            {step === 'form' ? (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Snowflake className="text-ice" size={20} />
                  <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-ice">Acesso Antecipado</span>
                </div>
                
                <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tighter mb-4 uppercase">
                  RESERVE SUA <br />LUGAR NA <span className="text-ice">BASE.</span>
                </h2>
                
                <p className="text-white/40 text-sm mb-8">
                  Deixe seu e-mail para receber o código de acesso exclusivo 24h antes do lançamento oficial.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2">Nome Completo</label>
                    <input 
                      required
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Diego Sousa"
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-4 text-sm focus:border-ice/50 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2">E-mail</label>
                    <input 
                      required
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-4 text-sm focus:border-ice/50 outline-none transition-colors"
                    />
                  </div>
                  
                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-ice-gradient text-black font-display font-bold py-4 rounded-sm mt-4 hover:scale-[0.98] transition-transform disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2 uppercase tracking-wider text-sm"
                  >
                    {loading ? "Processando..." : "Confirmar Reserva"}
                    {!loading && <ArrowRight size={18} />}
                  </button>
                </form>

                <div className="mt-8 flex items-center justify-center gap-6 opacity-30">
                  <Package size={16} />
                  <Lock size={16} />
                  <ShieldCheck size={16} />
                </div>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-ice/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-ice/20">
                  <CheckCircle2 size={40} className="text-ice" />
                </div>
                <h2 className="text-3xl font-display font-bold tracking-tighter mb-4 uppercase">Reserva Confirmada</h2>
                <p className="text-white/40 text-sm mb-8 max-w-xs mx-auto">
                  Enviamos um e-mail de confirmação para <span className="text-white font-medium">{email}</span>. Você está na lista prioritária.
                </p>
                <button 
                  onClick={onClose}
                  className="px-8 py-3 border border-white/10 rounded-sm text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                >
                  Fechar
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const CountdownItem = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="w-14 h-18 sm:w-20 sm:h-24 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center mb-2 backdrop-blur-md ice-block">
      <span className="text-2xl sm:text-4xl font-display font-bold tracking-tighter tabular-nums">
        {value.toString().padStart(2, '0')}
      </span>
    </div>
    <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 font-medium">
      {label}
    </span>
  </div>
);

const NavItem = ({ label, href = "#" }: { label: string; href?: string }) => (
  <a 
    href={href} 
    className="text-xs uppercase tracking-widest font-semibold text-white/60 hover:text-white transition-colors"
  >
    {label}
  </a>
);

const FeatureItem = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="flex items-start gap-3">
    <div className="p-2 bg-white/5 rounded-lg border border-white/10">
      <Icon size={16} className="text-ice" />
    </div>
    <div>
      <h4 className="text-[10px] uppercase tracking-widest font-bold mb-0.5">{title}</h4>
      <p className="text-[10px] text-white/40">{description}</p>
    </div>
  </div>
);

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    years: 1,
    months: 6,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setFullYear(targetDate.getFullYear() + 1);
    targetDate.setMonth(targetDate.getMonth() + 6);

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(timer);
        return;
      }

      const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365));
      const months = Math.floor((difference % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
      const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ years, months, days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-ice selection:text-black overflow-x-hidden">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-black z-10 opacity-60" />
        <img 
          src="https://images.unsplash.com/photo-1473081556163-2a17de81fc97?q=80&w=1920&auto=format&fit=crop" 
          alt="Atmospheric Background" 
          className="w-full h-full object-cover grayscale opacity-40 scale-110"
          referrerPolicy="no-referrer"
        />
        {/* Animated Particles/Snow effect placeholder */}
        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white/20 rounded-full blur-[1px]"
              style={{
                width: Math.random() * 4 + 2 + 'px',
                height: Math.random() * 4 + 2 + 'px',
                left: Math.random() * 100 + '%',
                top: -10 + '%'
              }}
              animate={{
                top: '110%',
                left: `${(Math.random() - 0.5) * 20 + 50}%`,
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 20
              }}
            />
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-8 sm:px-12">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 md:w-10 md:h-10 border-2 border-white flex items-center justify-center p-1">
              <Snowflake className="text-white" />
            </div>
            <span className="font-display font-bold text-xl md:text-2xl tracking-tighter uppercase">Base Layer</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            <NavItem label="Nova Coleção" />
            <NavItem label="Masculino" />
            <NavItem label="Feminino" />
            <NavItem label="Acessórios" />
            <NavItem label="Sobre" />
          </div>
        </div>

        <div className="flex items-center gap-6 text-white/60">
          <button className="hover:text-white transition-colors cursor-pointer"><Search size={20} /></button>
          <button className="hidden sm:block hover:text-white transition-colors cursor-pointer"><User size={20} /></button>
          <div className="relative group cursor-pointer">
            <ShoppingBag size={20} className="group-hover:text-white transition-colors" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-ice text-black text-[10px] font-bold flex items-center justify-center rounded-full">0</span>
          </div>
        </div>
      </nav>

      <main className="relative z-40 max-w-7xl mx-auto px-6 sm:px-12 pt-24 pb-32 flex flex-col items-center text-center">
        {/* Hero Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl flex flex-col items-center"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="h-[1px] w-12 bg-white/20" />
            <span className="text-ice text-xs font-bold uppercase tracking-[0.3em]">Drop Exclusivo</span>
            <div className="h-[1px] w-12 bg-white/20" />
          </div>

          <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.95] tracking-tighter mb-8 uppercase italic-none">
            A BASE DE TUDO <br />
            ESTÁ POR <span className="text-ice text-glow">VIR.</span>
          </h1>

          <p className="text-white/60 text-sm md:text-lg mb-12 max-w-xl leading-relaxed">
            Peças limitadas, estética streetwear premium e lançamento especial em 1 ano e 6 meses. O Essencial elevado ao extremo. <span className="text-ice/80 font-medium italic">Fique atento: o drop pode ficar disponível a qualquer momento durante este período.</span>
          </p>

          <div className="mb-12 w-full flex flex-col items-center">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold mb-8">Contagem Regressiva para o Drop</h3>
            <div className="flex gap-2 sm:gap-4 flex-wrap justify-center items-start">
              <CountdownItem value={timeLeft.years} label="Ano" />
              <div className="pt-6 sm:pt-8 text-white/20 text-xl font-light animate-pulse">:</div>
              <CountdownItem value={timeLeft.months} label="Meses" />
              <div className="pt-6 sm:pt-8 text-white/20 text-xl font-light animate-pulse hidden xs:block">:</div>
              <CountdownItem value={timeLeft.days} label="Dias" />
              <div className="pt-6 sm:pt-8 text-white/20 text-xl font-light animate-pulse hidden sm:block">:</div>
              <CountdownItem value={timeLeft.hours} label="Horas" />
              <div className="pt-6 sm:pt-8 text-white/20 text-xl font-light animate-pulse hidden md:block">:</div>
              <CountdownItem value={timeLeft.minutes} label="Minutos" />
              <div className="pt-6 sm:pt-8 text-white/20 text-xl font-light animate-pulse hidden lg:block">:</div>
              <CountdownItem value={timeLeft.seconds} label="Segundos" />
            </div>
          </div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="group flex items-center justify-between w-full sm:w-[360px] bg-ice-gradient p-1 rounded-sm overflow-hidden hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
          >
            <div className="flex-1 text-black font-display font-bold py-5 px-6 text-sm uppercase tracking-wider flex items-center justify-center gap-3">
              Reserve suas peças agora
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-16 pt-12 border-t border-white/10 w-full">
            <FeatureItem 
              icon={Snowflake} 
              title="Peças Limitadas" 
              description="Estoque ultra limitado" 
            />
            <FeatureItem 
              icon={Lock} 
              title="Acesso Antecipado" 
              description="Para membros da base" 
            />
            <FeatureItem 
              icon={Package} 
              title="Entrega Prioritária" 
              description="No lançamento oficial" 
            />
          </div>
        </motion.div>
      </main>

      {/* Newsletter Section */}
      <section className="relative z-40 bg-black/80 backdrop-blur-3xl border-y border-white/5 py-12 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
              <Mail size={18} className="text-ice" />
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-1">Seja o primeiro a saber</h3>
              <p className="text-[10px] text-white/40">Cadastre seu e-mail e receba novidades exclusivas da Base.</p>
            </div>
          </div>

          <form className="flex w-full md:w-[400px] gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Seu melhor e-mail" 
              className="flex-1 bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-xs focus:border-ice/50 outline-none transition-colors"
            />
            <button className="bg-white/10 hover:bg-white/20 px-4 py-3 rounded-sm transition-colors cursor-pointer">
              <ChevronRight size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* Footer Branding */}
      <footer className="relative z-40 py-12 px-6 sm:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-3 opacity-60 hover:opacity-100 transition-opacity">
            <Zap size={24} className="text-ice mb-2" />
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold">Design Autêntico</h4>
            <p className="text-[10px] text-white/40">Feito para se destacar na multidão.</p>
          </div>
          <div className="flex flex-col items-center md:items-start gap-3 opacity-60 hover:opacity-100 transition-opacity">
            <ShieldCheck size={24} className="text-ice mb-2" />
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold">Qualidade Premium</h4>
            <p className="text-[10px] text-white/40">Materiais selecionados com rigor.</p>
          </div>
          <div className="flex flex-col items-center md:items-start gap-3 opacity-60 hover:opacity-100 transition-opacity">
            <Globe size={24} className="text-ice mb-2" />
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold">Estética Streetwear</h4>
            <p className="text-[10px] text-white/40">Urbano. Minimalista. Atemporal.</p>
          </div>
        </div>
        
        <div className="mt-16 text-center text-[10px] text-white/20 uppercase tracking-[0.5em]">
          &copy; 2026 Base Layer. All Rights Reserved.
        </div>
      </footer>

      <ReservationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
