/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Star, 
  ChevronDown, 
  Smartphone, 
  Printer, 
  ShieldCheck, 
  Zap, 
  Palette, 
  BookOpen, 
  Calculator, 
  History, 
  Globe, 
  Beaker, 
  Heart, 
  Music, 
  Dumbbell, 
  Laptop, 
  Languages, 
  Clock,
  ArrowRight,
  ArrowUp,
  MessageCircle,
  Award,
  Pencil,
  Cloud,
  Sun,
  Ghost,
  Smile,
  Tent
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  onClick 
}: { 
  children: React.ReactNode; 
  className?: string; 
  variant?: 'primary' | 'secondary' | 'accent';
  onClick?: () => void;
}) => {
  const variants = {
    primary: "bg-brand-green hover:bg-brand-green/90 text-white shadow-lg shadow-brand-green/20",
    secondary: "bg-brand-orange hover:bg-brand-orange/90 text-white shadow-lg shadow-brand-orange/20",
    accent: "bg-brand-pink hover:bg-brand-pink/90 text-white shadow-lg shadow-brand-pink/20",
  };

  return (
    <motion.button
      animate={{ 
        scale: [1, 1.05, 1],
        boxShadow: [
          "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          "0 25px 35px -5px rgba(0, 0, 0, 0.2), 0 15px 15px -5px rgba(0, 0, 0, 0.1)",
          "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
        ]
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        "px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 cursor-pointer",
        variants[variant],
        className
      )}
    >
      {children}
    </motion.button>
  );
};

const SectionHeader = ({ title, subtitle, centered = true }: { title: string; subtitle?: string; centered?: boolean }) => (
  <div className={cn("mb-12", centered && "text-center")}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="font-display text-4xl md:text-5xl text-slate-900 mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const AccordionItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left font-bold text-lg text-slate-800 hover:text-brand-green transition-colors"
      >
        <span>{question}</span>
        <ChevronDown className={cn("transition-transform duration-300", isOpen && "rotate-180")} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const QuickFAQItem = ({ question, answer, last = false }: { question: string; answer: string; last?: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={cn(!last && "border-b border-slate-50")}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-2 text-lg md:text-sm font-bold text-slate-600 hover:text-brand-pink transition-colors text-left"
      >
        <span>{question}</span>
        <span className="text-brand-pink shrink-0">{isOpen ? '-' : '+'}</span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-3 text-sm text-slate-500 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- App ---

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToOffer = () => {
    document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="font-black text-xl md:text-2xl tracking-tighter text-brand-pink">VAMOS <span className="text-brand-green">COLORIR</span></div>
          </div>
          
          <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden sm:flex items-center gap-3">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=80&h=80&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=80&h=80&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=80&h=80&auto=format&fit=crop"
                ].map((src, i) => (
                  <img 
                    key={i} 
                    src={src} 
                    className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 object-cover" 
                    alt={`Mamãe ${i + 1}`}
                  />
                ))}
              </div>
              <div className="text-[12px] md:text-[11px] font-bold text-slate-500 uppercase tracking-tight">
                +5.000 mamães ★★★★★
              </div>
            </div>
            <Button onClick={scrollToOffer} className="px-4 py-2 md:px-6 md:py-2 text-xs md:text-sm bg-brand-orange">
              QUERO AGORA
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-20">
        {/* HERO SECTION - GEOMETRIC GRID */}
        <section className="bg-gradient-to-b from-[#fafaf8] to-slate-50 border-b border-slate-100 relative overflow-hidden">
          {/* Background Animated Drawings */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.15] overflow-hidden">
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -left-10 text-brand-pink"
            >
              <Star size={200} />
            </motion.div>
            <motion.div 
              animate={{ rotate: -360 }} 
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-20 -right-20 text-brand-green"
            >
              <Palette size={250} />
            </motion.div>
            <motion.div 
              animate={{ 
                x: [0, 100, 0],
                y: [0, 50, 0],
                rotate: [0, 20, 0]
              }} 
              transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 right-1/4 text-brand-orange"
            >
              <Sun size={120} />
            </motion.div>
            <motion.div 
              animate={{ 
                x: [0, -80, 0],
                y: [0, 100, 0],
                rotate: [0, -15, 0]
              }} 
              transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-1/4 left-1/3 text-brand-pink"
            >
              <Cloud size={180} />
            </motion.div>
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-10 text-brand-yellow"
            >
              <Pencil size={100} />
            </motion.div>
            
            {/* Added more elements */}
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, -45, 0]
              }} 
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-1/2 text-brand-pink"
            >
              <Heart size={80} />
            </motion.div>
            <motion.div 
              animate={{ 
                y: [0, -50, 0],
                rotate: [0, 360]
              }} 
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-10 right-1/3 text-brand-green"
            >
              <Smile size={90} />
            </motion.div>
            <motion.div 
              animate={{ 
                x: [-20, 20, -20],
              }} 
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/3 left-1/4 text-brand-orange"
            >
              <Music size={60} />
            </motion.div>
            <motion.div 
              animate={{ 
                rotate: [10, -10, 10],
              }} 
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-1/2 right-10 text-brand-yellow"
            >
              <Tent size={110} />
            </motion.div>
          </div>

          <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
              {/* Left Column: Hero Content */}
              <div className="flex flex-col">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-4xl sm:text-5xl md:text-7xl text-slate-900 leading-[1.1] md:leading-[1.05] mb-6 text-center lg:text-left"
                >
                  Educação com <span className="relative inline-block">
                    <span className="text-brand-orange underline decoration-brand-yellow/50 underline-offset-8">Magia</span>
                    <motion.div
                      animate={{
                        x: [0, 60, 0, 60, 0],
                        y: [0, -10, 5, -10, 0],
                        rotate: [0, 15, 25, 15, 0]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute -top-4 -right-4 text-brand-orange pointer-events-none"
                    >
                      <Pencil size={32} fill="currentColor" fillOpacity={0.2} />
                    </motion.div>
                  </span> e Diversão Fora das Telas
                </motion.h1>
                <p className="text-base md:text-xl text-slate-500 mb-8 max-w-xl leading-relaxed text-center lg:text-left mx-auto lg:mx-0">
                  Transforme o aprendizado do seu filho com o kit digital premium de atividades que estimula a criatividade, coordenação e alfabetização de forma lúdica.
                </p>

                {/* Mockup Container */}
                <div className="relative group perspective-1000">
                  <div className="bg-white rounded-[40px] p-4 shadow-soft border-8 border-white relative overflow-hidden h-[320px] md:h-[400px] flex items-center justify-center bg-linear-to-br from-[#f0fdf4] to-white">
                    <div className="text-center">
                      <div className="text-6xl mb-4">🎨 📚 ✨</div>
                      <div className="font-black text-xl text-slate-800 tracking-tight">CONTEÚDO DIGITAL EXCLUSIVO</div>
                      <div className="text-sm text-slate-400 font-medium">PRONTO PARA IMPRIMIR E USAR</div>
                    </div>
                  </div>
                </div>

                {/* Quick Features */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-8 py-8">
                  {[
                    { label: "Acesso Vitalício", color: "bg-brand-green" },
                    { label: "PDF de Alta Qualidade", color: "bg-brand-pink" },
                    { label: "Bônus Exclusivos", color: "bg-brand-orange" }
                  ].map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 text-base sm:text-sm font-bold text-slate-700">
                      <div className={cn("w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px]", feat.color)}>✓</div>
                      {feat.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Sidebar Plan/Subjects */}
              <div className="flex flex-col gap-6 sticky top-24">
                {/* Offer Card */}
                <div className="bg-white border-2 border-brand-orange/10 rounded-[24px] p-8 shadow-soft flex flex-col items-center text-center gap-6 group relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-24 h-24 bg-brand-yellow/10 rounded-full blur-2xl -mr-12 -mt-12" />
                   <div className="bg-brand-orange/10 text-brand-orange px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-brand-orange/20 relative z-10">
                     Oferta de Lançamento
                   </div>
                   <div className="flex flex-col items-center">
                      <span className="text-slate-400 line-through text-sm font-medium">De R$ 97,90</span>
                      <div className="flex items-center gap-1">
                        <span className="text-5xl font-black text-slate-900">R$ 29,90</span>
                      </div>
                   </div>
                   <Button onClick={scrollToOffer} variant="secondary" className="w-full py-4 text-base md:text-lg shadow-xl shadow-brand-orange/40 whitespace-nowrap">
                     QUERO MEU KIT AGORA!
                   </Button>
                   <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest space-y-1">
                     <div>Cartão, Pix ou Boleto</div>
                     <div className="text-brand-green">• Entrega Imediata •</div>
                   </div>
                </div>

                {/* Subjects Grid Card */}
                <div className="bg-white border border-slate-100 rounded-[24px] p-6 shadow-card">
                  <h4 className="font-bold text-xl md:text-base text-slate-800 mb-4 flex items-center gap-2">
                    <BookOpen size={16} className="text-brand-pink" /> 
                    Disciplinas Incluídas:
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="subject-pill pill-pt">Português</div>
                    <div className="subject-pill pill-mat">Matemática</div>
                    <div className="subject-pill pill-ing">Inglês</div>
                    <div className="subject-pill pill-cie">Ciências</div>
                    <div className="subject-pill pill-pt">História</div>
                    <div className="subject-pill pill-mat">Geografia</div>
                  </div>
                </div>

                {/* FAQ Quick Card */}
                <div className="bg-white border border-slate-100 rounded-[24px] p-6 shadow-card">
                  <h4 className="font-bold text-xl md:text-base text-slate-800 mb-4 flex items-center gap-2">
                    <MessageCircle size={16} className="text-brand-pink" /> 
                    Ficou com dúvida?
                  </h4>
                  <div className="space-y-1">
                    <QuickFAQItem 
                      question="Precisa imprimir?" 
                      answer="Não! Você pode imprimir apenas as atividades que desejar, quantas vezes quiser." 
                    />
                    <QuickFAQItem 
                      question="Como recebo o acesso?" 
                      answer="O acesso é imediato via e-mail assim que o pagamento for confirmado." 
                    />
                    <QuickFAQItem 
                      question="Serve para qual idade?" 
                      answer="Sim, ideal para crianças de 3 a 10 anos em fase escolar." 
                      last 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GUARANTEE STRIP */}
        <section className="bg-white border-y border-slate-100 py-8 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 lg:gap-20 text-base md:text-sm">
              <div className="flex items-center gap-3 text-center md:text-left">
                <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">🏆</div>
                <div className="font-bold text-slate-700">Selo de Qualidade: <span className="text-slate-400 font-medium">Material Pedagógico</span></div>
              </div>
              <div className="hidden md:block w-px h-6 bg-brand-green/20"></div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">🛡️</div>
                <div className="font-bold text-slate-700">Garantia Total: <span className="text-slate-400 font-medium">7 dias para testar</span></div>
              </div>
              <div className="hidden md:block w-px h-6 bg-brand-green/20"></div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">🔐</div>
                <div className="font-bold text-brand-green uppercase tracking-widest text-sm">Compra 100% Segura</div>
              </div>
            </div>
          </div>
        </section>

        {/* NOVA SEÇÃO DE CONTEÚDO DETALHADO */}
        <section className="py-16 md:py-24 bg-slate-50/50 border-y border-slate-200/60">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-6xl text-slate-900 mb-6 leading-[1.1]">
                Transforme o aprendizado infantil em uma <span className="text-brand-pink">experiência criativa</span> e encantadora
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Se você é pai, mãe ou professor(a) e acredita que a imaginação é a base do aprendizado, esse kit é para você.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="bg-brand-green/5 p-8 md:p-12 rounded-[40px] border border-brand-green/10 shadow-soft">
                <h3 className="font-sans text-2xl font-semibold text-slate-800 mb-6">
                  Apresentamos o Kit Completo de Educação Infantil
                </h3>
                <p className="text-base md:text-lg text-slate-600 mb-6 font-bold">
                  Com 115 eBooks educativos, totalizando 3.114 páginas, sendo:
                </p>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <CheckCircle2 className="text-brand-green shrink-0 mt-1" size={20} />
                    <span className="text-slate-700"><strong>44 eBooks para colorir</strong>, com diversos temas que estimulam a criatividade e a imaginação</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="text-brand-green shrink-0 mt-1" size={20} />
                    <span className="text-slate-700"><strong>71 eBooks de atividades escolares</strong>, com foco em coordenação motora, alfabetização, atenção e desenvolvimento cognitivo</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-8">
                <div>
                  <h4 className="font-bold text-xl md:text-base text-slate-800 mb-4 flex items-center gap-2">
                     <Heart className="text-brand-pink" size={20} />
                     Esse kit ajuda a criança a:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      "Desenvolver a coordenação motora", 
                      "Aprender letras, números e formas", 
                      "Criar, imaginar e se expressar", 
                      "Aprender brincando, sem pressão"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-lg md:text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-yellow shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-brand-orange/5 p-6 rounded-3xl border border-brand-orange/10">
                  <h4 className="font-bold text-xl md:text-base text-slate-800 mb-4">Conteúdo digital, prático e reutilizável:</h4>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex items-center gap-2 text-lg md:text-base text-slate-700 font-bold">
                      <Zap size={20} className="text-brand-orange" fill="currentColor" />
                      Acesso imediato
                    </div>
                    <div className="flex items-center gap-2 text-lg md:text-base text-slate-700 font-bold">
                      <Printer size={20} className="text-brand-orange" />
                      Pode ser impresso quantas vezes quiser
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <Button onClick={scrollToOffer} variant="secondary" className="w-full sm:w-auto px-10 py-4 md:px-12 md:py-6 text-base sm:text-lg md:text-2xl whitespace-nowrap">
                SIM! QUERO MEU KIT AGORA
              </Button>
            </div>
          </div>
        </section>

        {/* SEÇÃO NOSSOS TEMAS */}
        <section className="py-24 bg-[#FFF9F0] border-b border-orange-200/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-6xl text-slate-900 mb-6 font-bold">
                Nossos Temas
              </h2>
              <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
                Uma variedade incrível de temas que encantam e ensinam ao mesmo tempo.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-6xl mx-auto">
              {[
                "Cavalo", "abelha", "Páscoa", "festa de junho", "arco-íris", "fazenda", 
                "Branca de Neve", "101 Dálmatas", "Bob Esponja", "Tom e Jerry", "Halloween", 
                "Moana", "Mulan", "Chapeuzinho Vermelho", "fada", "números", "astronauta", 
                "amigo aconchegante", "dinossauro", "produtos Bobbie", "Disney", "frango pintado", 
                "Dora a Aventureira", "Peppa Pig", "Lilo e Stitch", "carro", "As Meninas Superpoderosas", 
                "Baby Shark", "Roblox", "Backyardigans", "Masha e o Urso", "Bolofofos", "Jesus", 
                "Batman", "Neymar", "futebol", "anime", "Minecraft", "Os Simpsons", 
                "Patrulha Canina", "Bluey", "Atividades para desen"
              ].map((tema, i) => {
                const colors = [
                  "bg-brand-pink/10 text-brand-pink border-brand-pink/20",
                  "bg-brand-green/10 text-brand-green border-brand-green/20",
                  "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
                  "bg-brand-yellow/10 text-brand-yellow border-brand-yellow/20",
                  "bg-blue-100 text-blue-600 border-blue-200",
                  "bg-purple-100 text-purple-600 border-purple-200"
                ];
                const colorClass = colors[i % colors.length];
                return (
                  <motion.span
                    key={tema}
                    whileHover={{ scale: 1.05 }}
                    className={cn(
                      "px-6 py-3 rounded-2xl font-semibold text-base md:text-sm border-2 transition-colors cursor-default",
                      colorClass
                    )}
                  >
                    {tema}
                  </motion.span>
                );
              })}
            </div>

            <div className="flex justify-center">
              <Button onClick={scrollToOffer} variant="secondary" className="w-full sm:w-auto px-10 py-4 md:px-12 md:py-6 text-base sm:text-lg md:text-2xl whitespace-nowrap">
                QUERO MEU KIT AGORA!
              </Button>
            </div>
          </div>
        </section>
        
        {/* SEÇÃO ATIVIDADES PARA DESENVOLVIMENTO INFANTIL */}
        <section className="py-24 bg-white border-b border-slate-100 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-6xl text-slate-900 mb-6 font-bold leading-tight">
                Atividades para <span className="text-brand-orange">desenvolvimento infantil</span>
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Mais do que apenas colorir, nosso material foca no progresso real da criança através de atividades lúdicas e estruturadas.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
              {[
                { src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800", alt: "Coordenação Motora" },
                { src: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=800", alt: "Criatividade" },
                { src: "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?q=80&w=800", alt: "Alfabetização" },
                { src: "https://images.unsplash.com/photo-1618842676088-c4d48a6a7c9d?q=80&w=800", alt: "Raciocínio Lógico" },
                { src: "https://images.unsplash.com/photo-1513364233959-1ec3521955cc?q=80&w=800", alt: "Desenho e Cor" },
                { src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=800", alt: "Concentração" },
                { src: "https://images.unsplash.com/photo-1515516089376-88db1e26e9c0?q=80&w=800", alt: "Atenção Plena" },
                { src: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=800", alt: "Formas e Números" }
              ].map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative rounded-[40px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-100 bg-white"
                >
                  <div className="aspect-[4/5] md:aspect-[3/4] overflow-hidden">
                    <img 
                      src={img.src} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                      alt={img.alt} 
                    />
                    
                    {/* Glassy Tag */}
                    <div className="absolute top-4 left-4 z-10">
                      <div className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] font-medium uppercase tracking-widest shadow-lg">
                        Atividade
                      </div>
                    </div>
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-6 md:p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-white font-sans text-xl md:text-2xl font-semibold leading-tight group-hover:text-brand-orange transition-colors">
                        {img.alt}
                      </h3>
                      <div className="h-1 w-0 group-hover:w-12 bg-brand-orange transition-all duration-500 mt-2" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center">
              <Button onClick={scrollToOffer} variant="secondary" className="w-full sm:w-auto px-10 py-4 md:px-12 md:py-6 text-base sm:text-lg md:text-2xl whitespace-nowrap">
                QUERO MEU KIT AGORA!
              </Button>
            </div>
          </div>
        </section>

        {/* DOR E SOLUÇÃO */}
        <section className="py-24 bg-[#FFF0F3] border-y border-pink-200/40">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-white rounded-[40px] p-8 md:p-16 shadow-soft text-center group">
              <span className="text-brand-pink font-bold text-sm tracking-widest uppercase mb-4 block">O Desafio de Hoje</span>
              <h2 className="font-display text-3xl md:text-5xl text-slate-900 mb-8">Seu filho passa horas no Celular ou Tablet?</h2>
              <p className="text-base md:text-lg text-slate-600 mb-12 leading-relaxed">
                Sabemos o quanto é difícil competir com os jogos viciantes e vídeos infinitos. O excesso de telas prejudica a concentração, a criatividade e o desenvolvimento motor.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 text-left mb-12">
                <div className="bg-red-50 p-6 rounded-2xl border border-red-100 italic transition-transform group-hover:-translate-y-1">
                  "Sinto que meu filho está perdendo o interesse em estudar..."
                </div>
                <div className="bg-brand-green/5 p-6 rounded-2xl border border-brand-green/10 font-bold text-brand-green italic transition-transform group-hover:-translate-y-1">
                  "Com o Vamos Colorir, ele descobriu o prazer de criar e aprender brincando!"
                </div>
              </div>
              <div className="flex justify-center">
                <Button onClick={scrollToOffer} variant="secondary" className="w-full sm:w-auto px-10 py-4 md:px-12 md:py-6 text-base md:text-lg whitespace-nowrap">
                  QUERO MEU KIT AGORA
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFÍCIOS PRINCIPAIS */}
        <section className="py-24 bg-slate-50/80 border-b border-slate-200/50">
          <div className="container mx-auto px-4">
            <SectionHeader 
              title="Por que escolher nosso material?" 
              subtitle="Criado por especialistas em educação infantil para garantir o melhor desenvolvimento."
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {[
                { icon: Palette, color: "bg-brand-pink", title: "Coordenação Motora", desc: "Exercícios que melhoram o controle da escrita e movimentos finos." },
                { icon: BookOpen, color: "bg-brand-green", title: "Alfabetização Leve", desc: "Noções básicas de letras e sílabas através do lúdico." },
                { icon: Heart, color: "bg-brand-orange", title: "Concentração", desc: "Atividades focais que ajudam a criança a manter a atenção por mais tempo." },
                { icon: Award, color: "bg-brand-yellow", title: "Confiança", desc: "Cada atividade concluída gera orgulho e autonomia na criança." },
                { icon: MessageCircle, color: "bg-brand-pink", title: "Socialização", desc: "Estimula a troca de ideias e o compartilhamento de aprendizado." },
                { icon: Zap, color: "bg-brand-orange", title: "Fim do Ócio", desc: "Diga adeus ao tédio e ao uso excessivo de eletrônicos." },
              ].map((item, id) => (
                <motion.div
                  key={id}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-3xl shadow-soft border border-slate-200 border-b-4 border-b-transparent hover:border-b-brand-green transition-all"
                >
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6", item.color)}>
                    <item.icon size={32} />
                  </div>
                  <h3 className="font-sans text-2xl font-semibold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-base md:text-lg text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-center">
              <Button onClick={scrollToOffer} variant="secondary" className="w-full sm:w-auto px-10 py-4 md:px-12 md:py-6 text-base md:text-lg whitespace-nowrap">
                QUERO MEU KIT AGORA
              </Button>
            </div>
          </div>
        </section>

        {/* DISCIPLINAS INCLUÍDAS */}
        <section className="py-24 bg-[#F0FDF4] border-y border-green-200/40">
          <div className="container mx-auto px-4 text-center">
            <SectionHeader 
              title="Explore um Mundo de Conhecimento"
              subtitle="Um conteúdo completo que abrange todas as áreas essenciais para o desenvolvimento escolar."
            />
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
              {[
                { icon: BookOpen, label: "Português", color: "text-brand-pink", desc: "Leitura e escrita" },
                { icon: Calculator, label: "Matemática", color: "text-brand-green", desc: "Lógica e números" },
                { icon: History, label: "História", color: "text-brand-orange", desc: "Culturas e fatos" },
                { icon: Globe, label: "Geografia", color: "text-brand-green", desc: "Mapas e clima" },
                { icon: Beaker, label: "Ciências", color: "text-brand-pink", desc: "Natureza e corpo" },
                { icon: Heart, label: "Valores", color: "text-brand-orange", desc: "Ética e respeito" },
                { icon: Palette, label: "Artes", color: "text-brand-pink", desc: "Cores e desenho" },
                { icon: Dumbbell, label: "Educação Física", color: "text-brand-green", desc: "Saúde e coordenação" },
                { icon: Laptop, label: "Tecnologia", color: "text-brand-orange", desc: "Mundo digital" },
                { icon: Languages, label: "Inglês", color: "text-brand-green", desc: "Vocabulário" },
              ].map((item, id) => (
                <motion.div 
                  key={id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: id * 0.05 }}
                  className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-lg transition-all"
                >
                  <item.icon className={cn("mx-auto mb-4", item.color)} size={32} />
                  <h4 className="text-xs font-medium text-slate-500 uppercase tracking-[0.15em] mb-2">{item.label}</h4>
                  <p className="text-base md:text-lg text-slate-900 font-normal leading-tight">{item.desc}</p>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-center">
              <Button onClick={scrollToOffer} variant="secondary" className="w-full sm:w-auto px-10 py-4 md:px-12 md:py-6 text-base md:text-lg whitespace-nowrap">
                QUERO MEU KIT AGORA
              </Button>
            </div>
          </div>
        </section>

        {/* NOSSO PLANO / OFERTA */}
        <section id="planos" className="py-24 relative overflow-hidden bg-brand-fundo/50">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="relative group/offer">
              {/* Decorative elements behind the card */}
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-brand-yellow/30 rounded-full blur-3xl -z-10 group-hover/offer:scale-110 transition-transform duration-1000" />
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-brand-pink/20 rounded-full blur-3xl -z-10 group-hover/offer:scale-110 transition-transform duration-1000" />
              
              <div className="bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#312e81] text-white rounded-[40px] p-1 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.6)] relative overflow-hidden border border-white/10 group-hover/offer:border-white/20 transition-colors duration-500">
                {/* Patterns and Glows */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#4f46e533,transparent)] pointer-events-none" />
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] pointer-events-none" />
                
                <div className="grid md:grid-cols-5 items-stretch relative">
                  {/* Info Part */}
                  <div className="md:col-span-3 p-8 md:p-16 flex flex-col justify-center relative">
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-orange to-brand-pink text-white px-5 py-2 rounded-full font-black text-[11px] uppercase tracking-[0.2em] mb-10 w-fit shadow-xl shadow-brand-orange/20 animate-pulse">
                      <Zap size={14} fill="currentColor" />
                      Acesso Vitalício
                    </div>
                    <h2 className="font-display text-4xl md:text-5xl mb-8 text-white leading-[1.1] font-bold">
                      Pronto para ver a <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-yellow via-yellow-200 to-brand-green drop-shadow-[0_0_15px_rgba(255,221,69,0.3)]">evolução</span> do seu filho?
                    </h2>
                    <p className="text-slate-400 text-base md:text-lg mb-10 max-w-md leading-relaxed">
                      Junte-se a milhares de famílias que já transformaram a rotina de estudos em <span className="text-white font-semibold">pura diversão</span>.
                    </p>
                    
                    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
                      {[
                        "Mais de 1.000 páginas",
                        "Material pedagógico",
                        "Bônus: Alfabeto",
                        "Atualizações inclusas"
                      ].map((text, i) => (
                        <div key={i} className="flex items-center gap-3 text-slate-300 font-medium group/item hover:text-white transition-colors">
                          <div className="w-5 h-5 rounded-full bg-brand-green/20 flex items-center justify-center border border-brand-green/30 group-hover/item:scale-110 transition-transform">
                            <CheckCircle2 size={12} className="text-brand-green" fill="currentColor" fillOpacity={0.2} />
                          </div>
                          <span className="text-base sm:text-sm">{text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing Part */}
                  <div className="md:col-span-2 bg-white/[0.03] backdrop-blur-3xl border-t md:border-t-0 md:border-l border-white/10 p-8 md:p-12 flex flex-col items-center justify-center text-center relative overflow-hidden">
                    {/* Interior glow */}
                    <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-brand-green/20 blur-[100px]" />
                    <div className="absolute -top-20 -left-20 w-40 h-40 bg-brand-yellow/10 blur-[100px]" />

                    {/* Discount badge */}
                    <div className="absolute top-6 right-6 bg-brand-green text-white font-black px-4 py-1.5 rounded-xl text-xs shadow-2xl rotate-6 hover:rotate-0 transition-transform cursor-default">
                      70% OFF
                    </div>

                    <span className="text-slate-500 line-through text-xl mb-3 opacity-70">R$ 97,90</span>
                    <div className="flex items-start justify-center gap-1 mb-8 group/price">
                      <span className="text-brand-green text-2xl font-black mt-2">R$</span>
                      <span className="text-6xl md:text-8xl font-display text-white font-black tracking-tighter drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)] group-hover/price:scale-105 transition-transform duration-500">29,90</span>
                    </div>

                    <Button variant="secondary" className="w-full py-4 text-lg shadow-[0_20px_40px_rgba(255,107,0,0.25)] bg-gradient-to-r from-brand-orange to-brand-pink border-none text-white font-bold hover:scale-[1.02] transition-all">
                      Quero meu kit agora!
                    </Button>
                    
                    <p className="mt-6 text-slate-500 text-xs font-semibold uppercase tracking-[0.1em]">Preço único por tempo limitado</p>

                    <div className="mt-12 grid grid-cols-2 gap-6 w-full border-t border-white/5 pt-8">
                       <div className="flex flex-col items-center gap-2 group/icon">
                         <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover/icon:bg-brand-green/20 transition-colors">
                           <ShieldCheck className="text-brand-green" size={24} />
                         </div>
                         <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Seguro</span>
                       </div>
                       <div className="flex flex-col items-center gap-2 group/icon">
                         <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover/icon:bg-brand-yellow/20 transition-colors">
                           <Zap className="text-brand-yellow" size={24} fill="currentColor" />
                         </div>
                         <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Imediato</span>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDER / CARROSSEL INTERATIVO - LOOP INFINITO */}
        <section className="py-24 bg-white border-b border-slate-100 overflow-hidden">
          <div className="container mx-auto px-4 mb-12">
            <SectionHeader title="Espiada no Material" subtitle="Veja o que está esperando pelo seu filho..." />
          </div>
          
          <div className="relative pause-on-hover">
            {/* Botões de Navegação */}
            <button 
              onClick={() => {
                const el = document.getElementById('marquee-container');
                if (el) el.scrollLeft -= 400;
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-brand-pink hover:bg-brand-pink hover:text-white transition-all border border-slate-100"
            >
              <ChevronDown className="rotate-90" />
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('marquee-container');
                if (el) el.scrollLeft += 400;
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-brand-pink hover:bg-brand-pink hover:text-white transition-all border border-slate-100"
            >
              <ChevronDown className="-rotate-90" />
            </button>

              <div 
                id="marquee-container"
                className="overflow-hidden"
              >
                <div className="animate-marquee gap-6 py-4">
                  {[
                    "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800",
                    "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=800",
                    "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=800",
                    "https://images.unsplash.com/photo-1515516089376-88db1e26e9c0?q=80&w=800",
                    "https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=800",
                    "https://images.unsplash.com/photo-1626017044561-26c79659029a?q=80&w=800",
                    // Duplicando para o loop infinito
                    "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800",
                    "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=800",
                    "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=800",
                    "https://images.unsplash.com/photo-1515516089376-88db1e26e9c0?q=80&w=800",
                    "https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=800",
                    "https://images.unsplash.com/photo-1626017044561-26c79659029a?q=80&w=800"
                  ].map((src, i) => (
                    <div 
                      key={i} 
                      className="w-[300px] md:w-[450px] h-[300px] md:h-[400px] rounded-[30px] overflow-hidden shadow-xl border-4 border-white shrink-0 mx-3"
                    >
                      <img 
                        src={src} 
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
                        alt={`Atividade ${i + 1}`} 
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

          <div className="container mx-auto px-4">
            <div className="flex justify-center mt-12">
              <Button onClick={scrollToOffer} variant="secondary" className="w-full sm:w-auto px-10 py-4 md:py-5 text-base md:text-xl shadow-xl shadow-brand-orange/30 whitespace-nowrap">
                QUERO MEU KIT AGORA
              </Button>
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className="py-24 bg-[#F8FAFC] border-y border-slate-200/60">
          <div className="container mx-auto px-4">
            <SectionHeader title="O que as mamães dizem" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {[
                { name: "Mariana Silva", role: "Mãe do Leo (5 anos)", quote: "Melhor investimento que fiz este ano. O material é lindo e meu filho fica horas focado." },
                { name: "Patrícia Costa", role: "Mãe da Alice (4 anos)", quote: "A entrega foi imediata. Imprimi em casa mesmo e ela já começou a colorir. Recomendo demais!" },
                { name: "Fernanda Lima", role: "Mãe do Gabriel (7 anos)", quote: "Achei super completo. Ajuda muito nas tarefas escolares e tira ele um pouco do celular." },
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl shadow-soft">
                  <div className="flex text-yellow-400 mb-4">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-base md:text-lg text-slate-600 mb-6 italic">"{item.quote}"</p>
                  <div className="flex items-center gap-4">
                    <img 
                      src={[
                        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop"
                      ][i]} 
                      className="w-12 h-12 rounded-full bg-slate-100 object-cover" 
                    />
                    <div>
                      <h4 className="font-bold text-slate-900">{item.name}</h4>
                      <p className="text-sm text-slate-500 uppercase tracking-wider">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center">
              <Button onClick={scrollToOffer} variant="secondary" className="w-full sm:w-auto px-10 py-4 md:px-12 md:py-6 text-base md:text-lg whitespace-nowrap">
                QUERO MEU KIT AGORA
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <SectionHeader title="Perguntas Frequentes" />
            <div className="space-y-2">
              <AccordionItem question="Como recebo o material?" answer="O acesso é imediato! Assim que o pagamento for confirmado, você receberá um e-mail com o link de download de todos os arquivos em PDF." />
              <AccordionItem question="Serve para qualquer idade?" answer="Sim, o material foi pensado para crianças na fase de educação infantil e primeiros anos do fundamental (3 a 10 anos)." />
              <AccordionItem question="Preciso imprimir tudo de uma vez?" answer="Não! Você pode imprimir apenas as atividades que desejar, quantas vezes quiser. Você tem acesso vitalício aos arquivos." />
              <AccordionItem question="É seguro comprar?" answer="Totalmente seguro. Utilizamos as maiores plataformas de pagamento do Brasil com criptografia de ponta." />
              <AccordionItem question="Funciona no celular?" answer="Sim, você pode baixar o material no celular ou tablet, mas recomendamos a impressão para que a prática motora seja bem executada." />
            </div>
          </div>
        </section>

        {/* GARANTIA */}
        <section className="py-24 bg-gradient-to-r from-brand-green to-[#25D366] text-white">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12 max-w-5xl">
            <motion.div 
              initial={{ rotate: -10 }}
              whileInView={{ rotate: 0 }}
              className="w-48 h-48 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-4 border-white shadow-2xl shrink-0"
            >
              <div className="text-center">
                <span className="font-display text-6xl block">7</span>
                <span className="font-bold uppercase text-xs tracking-widest">Dias de Garantia</span>
              </div>
            </motion.div>
            <div>
              <h2 className="font-display text-4xl mb-4">Risco Zero para você!</h2>
              <p className="text-xl text-white/80 leading-relaxed mb-6">
                Estamos tão confiantes na qualidade do nosso material que te damos 7 dias para testar. Se por qualquer motivo você não ficar satisfeito(a), devolvemos 100% do seu dinheiro. Sem perguntas.
              </p>
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 fill="currentColor" className="text-white" /> Satisfação Garantida ou seu dinheiro de volta.
              </div>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-32 bg-gradient-to-b from-white to-brand-pink/10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-slate-200 to-transparent" />
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-display text-4xl md:text-6xl text-slate-900 mb-8">Dê o primeiro passo para o <span className="text-brand-green">sucesso</span> do seu filho.</h2>
            <p className="text-lg md:text-xl text-slate-600 mb-12">Não perca a chance de transformar o aprendizado em uma verdadeira brincadeira educativa.</p>
            <div className="flex justify-center">
              <Button onClick={scrollToOffer} variant="secondary" className="w-full sm:w-auto px-10 py-4 md:px-12 md:py-6 text-base sm:text-lg md:text-2xl whitespace-nowrap">
                SIM! QUERO MEU KIT AGORA
              </Button>
            </div>
            <p className="mt-6 text-slate-400 text-sm flex items-center justify-center gap-2">
              <Clock size={14} /> Oferta válida por tempo limitado
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 pt-16 pb-8 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-brand-pink rounded-lg flex items-center justify-center text-white font-display text-2xl">V</div>
                <span className="font-display text-2xl leading-none">Vamos<span className="text-brand-green">Colorir</span></span>
              </div>
              <p className="text-slate-400 text-base sm:text-sm max-w-sm mb-6">
                Ajudando pais e mães a transformarem o tempo livre das crianças em aprendizado real e diversão criativa.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-brand-yellow">Suporte</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-brand-yellow">Links Rápidos</h4>
              <ul className="space-y-4 text-slate-400">
                <li><button onClick={scrollToOffer} className="hover:text-white transition-colors text-left w-full">Garanta sua oferta</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Sobre o material</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Depoimentos</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-base md:text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} Vamos Colorir. Todos os direitos reservados.</p>
            <img src="https://img.shields.io/badge/Pagamento-Seguro-green?style=flat-square" alt="Secure Payment" />
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5, y: 100 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
        aria-label="Contato no WhatsApp"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-[#25D366] rounded-full -z-10 opacity-50"
        />
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
          alt="WhatsApp"
          className="w-8 h-8"
          referrerPolicy="no-referrer"
        />
        <span className="absolute right-full mr-4 bg-white text-slate-800 px-3 py-1.5 rounded-lg text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Dúvidas? Fale conosco!
        </span>
      </motion.a>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            onClick={scrollToTop}
            className="fixed bottom-6 left-6 z-50 bg-white/90 backdrop-blur-sm text-slate-800 p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-white transition-colors group border border-slate-200"
            aria-label="Voltar ao topo"
          >
            <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
            <span className="absolute left-full ml-4 bg-slate-800 text-white px-3 py-1.5 rounded-lg text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Voltar ao topo
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
