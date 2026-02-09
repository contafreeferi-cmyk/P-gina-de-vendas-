import React, { useState, useEffect } from 'react';
import { PACKS, FAQS, PROS_CONS, MAIN_OFFER_BENEFITS } from './constants';
import { Pack } from './types';

const UrgencyBar: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 14, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) { seconds--; }
        else if (minutes > 0) { seconds = 59; minutes--; }
        else if (hours > 0) { seconds = 59; minutes = 59; hours--; }
        else { hours = 0; minutes = 14; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const TimerUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-zinc-900 border border-[#FFB800]/30 rounded-lg px-2 py-1 md:px-3 md:py-1.5 min-w-[38px] md:min-w-[50px] shadow-inner text-center">
        <span className="text-[#FFB800] font-mono text-xl md:text-2xl font-black tabular-nums drop-shadow-[0_0_8px_rgba(255,184,0,0.4)]">
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className="text-[8px] md:text-[10px] text-zinc-500 font-bold uppercase mt-0.5 tracking-tighter">
        {label}
      </span>
    </div>
  );

  return (
    <div className="fixed top-0 left-0 w-full z-50 h-[80px] bg-black/95 backdrop-blur-md flex items-center justify-center shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-zinc-800">
      <div className="flex items-center gap-4 md:gap-8 max-w-7xl w-full px-4 justify-center">
        <div className="hidden sm:flex items-center gap-2">
          <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_red]"></div>
          <p className="text-white font-black text-xs md:text-sm uppercase tracking-widest whitespace-nowrap">
            A OFERTA EXPIRA EM:
          </p>
        </div>
        <div className="flex items-center gap-1.5 md:gap-3">
          <TimerUnit value={timeLeft.hours} label="Hrs" />
          <span className="text-[#FFB800] font-bold text-xl mb-4 md:mb-5">:</span>
          <TimerUnit value={timeLeft.minutes} label="Min" />
          <span className="text-[#FFB800] font-bold text-xl mb-4 md:mb-5">:</span>
          <TimerUnit value={timeLeft.seconds} label="Seg" />
        </div>
        <div className="hidden lg:block">
           <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-[0.2em] bg-white/5 px-4 py-2 rounded-full border border-white/10 italic">
             Apenas 4 vagas disponíveis com este preço
           </p>
        </div>
      </div>
    </div>
  );
};

const Hero: React.FC = () => (
  <section className="pt-[160px] pb-[60px] px-6 text-center max-w-6xl mx-auto animate-fade-in-up">
    <div className="inline-block bg-[#FFB800]/10 border border-[#FFB800]/20 text-[#FFB800] text-[10px] md:text-xs font-black px-6 py-2 rounded-full mb-8 uppercase tracking-[0.3em] shadow-[0_0_20px_rgba(255,184,0,0.1)]">
       MÉTODO COPIAR E COLAR ATUALIZADO 2025
    </div>
    <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] mb-8 uppercase tracking-tighter">
      A MÁQUINA DE CONTEÚDO <span className="text-[#FFB800] drop-shadow-[0_0_15px_rgba(255,184,0,0.3)]">VIRAL</span>
    </h1>
    <h2 className="text-xl md:text-3xl font-medium text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
      Tenha acesso a maior biblioteca de cortes do Brasil e comece a <span className="text-white font-extrabold underline decoration-[#FFB800] underline-offset-8">vender no automático</span> todos os dias.
    </h2>
    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
      <a href="#special-offer" className="w-full md:w-auto inline-block bg-[#FFB800] text-black font-black py-6 px-16 rounded-full text-2xl md:text-3xl hover:scale-105 hover:shadow-[0_0_60px_rgba(255,184,0,0.5)] transition-all duration-300 uppercase tracking-tighter shadow-xl">
        QUERO O ACESSO COMPLETO
      </a>
    </div>
    <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-12 opacity-40 grayscale hover:grayscale-0 transition-all">
       <span className="text-xs md:text-sm font-bold uppercase tracking-widest">TikTok Ads</span>
       <span className="text-xs md:text-sm font-bold uppercase tracking-widest">Instagram Reels</span>
       <span className="text-xs md:text-sm font-bold uppercase tracking-widest">YouTube Shorts</span>
       <span className="text-xs md:text-sm font-bold uppercase tracking-widest">Kwai</span>
    </div>
  </section>
);

const ProsAndCons: React.FC = () => (
  <section className="py-24 px-6 max-w-7xl mx-auto bg-zinc-900/10 rounded-[3rem] border border-white/5 my-20">
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 italic">O JOGO MUDOU.</h2>
      <p className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-sm">Você ainda está jogando do jeito antigo?</p>
    </div>
    <div className="grid lg:grid-cols-2 gap-12">
      {/* Cons */}
      <div className="bg-red-500/5 border border-red-500/10 rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden group">
        <div className="absolute top-[-20px] right-[-20px] text-red-500/5 text-[12rem] font-black group-hover:scale-110 transition-transform">✕</div>
        <h3 className="text-red-500 font-black text-3xl mb-10 uppercase tracking-tighter flex items-center gap-4">
          O JEITO TRADICIONAL
        </h3>
        <ul className="space-y-8 relative z-10">
          {PROS_CONS.cons.map((item, i) => (
            <li key={i} className="flex gap-5 items-start">
              <span className="bg-red-500/20 text-red-500 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs shrink-0 mt-1">✕</span>
              <p className="text-zinc-500 text-base md:text-lg leading-snug">{item}</p>
            </li>
          ))}
        </ul>
      </div>
      {/* Pros */}
      <div className="bg-[#FFB800]/5 border border-[#FFB800]/20 rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden group shadow-[0_0_50px_rgba(255,184,0,0.05)]">
        <div className="absolute top-[-20px] right-[-20px] text-[#FFB800]/5 text-[12rem] font-black group-hover:scale-110 transition-transform">★</div>
        <h3 className="text-[#FFB800] font-black text-3xl mb-10 uppercase tracking-tighter flex items-center gap-4">
          COM O VIRALPACK
        </h3>
        <ul className="space-y-8 relative z-10">
          {PROS_CONS.pros.map((item, i) => (
            <li key={i} className="flex gap-5 items-start">
              <span className="bg-[#FFB800] text-black rounded-full w-6 h-6 flex items-center justify-center font-black text-xs shrink-0 mt-1">✓</span>
              <p className="text-zinc-100 text-base md:text-lg leading-snug font-semibold">{item}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

const PackCard: React.FC<{ pack: Pack }> = ({ pack }) => (
  <div className="bg-zinc-900/40 overflow-hidden border border-zinc-800 hover:border-[#FFB800]/50 transition-all duration-500 group flex flex-col shadow-2xl p-5 rounded-[2.5rem]">
    <div className="w-full aspect-square mb-6 relative overflow-hidden rounded-[2rem]">
      <img src={pack.image} alt={pack.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      <div className="absolute bottom-4 left-4 right-4">
         <span className="bg-[#FFB800] text-black text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Pack Selecionado</span>
      </div>
    </div>
    <div className="flex flex-col flex-grow">
      <h5 className="text-lg md:text-xl font-black text-white mb-4 uppercase tracking-tighter leading-tight">{pack.name}</h5>
      <div className="flex flex-col gap-2 mb-8 flex-grow">
        {pack.benefits.map((b, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-[#FFB800] text-sm">✓</span>
            <span className="text-xs text-zinc-400 font-medium uppercase tracking-tight">{b}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-6 border-t border-zinc-800/50">
        <div className="flex items-baseline justify-between mb-4">
           <span className="text-[#FFB800] font-black text-xl md:text-2xl">{pack.price}</span>
           <span className="text-[9px] text-zinc-600 uppercase font-black tracking-widest">Unidade</span>
        </div>
        <button className="w-full bg-zinc-800 text-white group-hover:bg-[#FFB800] group-hover:text-black text-xs font-black py-4 rounded-2xl uppercase transition-all shadow-lg active:scale-95">
          COMPRAR INDIVIDUAL
        </button>
      </div>
    </div>
  </div>
);

const SpecialOffer: React.FC = () => {
  return (
    <section id="special-offer" className="py-32 px-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#FFB800]/5 via-transparent to-transparent opacity-50"></div>
      
      <div className="max-w-5xl mx-auto bg-black rounded-[4rem] p-10 md:p-20 border-4 border-[#FFB800] text-center relative overflow-hidden shadow-[0_0_150px_rgba(255,184,0,0.15)]">
        {/* Badge */}
        <div className="absolute -top-12 -right-12 bg-[#FFB800] text-black font-black px-24 py-12 rotate-45 uppercase text-sm tracking-[0.3em] shadow-2xl hidden lg:block">
           OFERTA LIMITADA
        </div>
        
        <h2 className="text-5xl md:text-8xl font-black text-white mb-8 uppercase tracking-tighter leading-none">
          COMBO <span className="text-[#FFB800]">PREMIUM</span>
        </h2>
        
        <div className="bg-zinc-900/30 rounded-[3rem] p-8 md:p-12 mb-12 border border-white/5">
          <p className="text-[#FFB800] text-lg md:text-2xl mb-12 font-black uppercase tracking-[0.3em] italic">
            O QUE VOCÊ VAI RECEBER:
          </p>
          
          <div className="grid md:grid-cols-2 gap-y-6 gap-x-12 text-left">
             {MAIN_OFFER_BENEFITS.map((benefit, i) => (
               <div key={i} className="flex items-center gap-4 group">
                  <div className="bg-[#FFB800] text-black rounded-xl w-8 h-8 flex items-center justify-center font-black text-sm shrink-0 shadow-[0_0_15px_rgba(255,184,0,0.3)]">
                    {i + 1}
                  </div>
                  <span className="text-zinc-200 text-sm md:text-base font-bold uppercase tracking-tight group-hover:text-white transition-colors">{benefit}</span>
               </div>
             ))}
          </div>
        </div>

        <div className="mb-14 flex flex-col items-center">
          <p className="text-zinc-700 line-through text-2xl md:text-3xl font-black italic mb-6">
            VALOR TOTAL: R$ 110,40
          </p>
          
          <div className="price-shine flex flex-col md:flex-row items-center justify-center gap-2 md:gap-8 bg-zinc-900/80 py-10 px-16 rounded-[3.5rem] border-2 border-zinc-800 group hover:border-[#FFB800]/30 transition-all duration-500">
            <span className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter">APENAS</span>
            <div className="flex items-end gap-2">
               <span className="text-3xl md:text-5xl font-black text-[#FFB800] mb-3 md:mb-6">R$</span>
               <span className="text-8xl md:text-[11rem] font-black text-[#FFB800] tracking-tighter leading-none drop-shadow-[0_0_20px_rgba(255,184,0,0.4)]">19,90</span>
            </div>
          </div>
          
          <p className="mt-8 text-zinc-500 font-black uppercase text-sm tracking-[0.4em] flex items-center gap-3">
            <span className="w-12 h-px bg-zinc-800"></span>
            PAGAMENTO ÚNICO
            <span className="w-12 h-px bg-zinc-800"></span>
          </p>
        </div>

        <button className="w-full bg-[#FFB800] text-black font-black py-8 px-10 rounded-full text-3xl md:text-5xl hover:scale-105 transition-all duration-300 shadow-[0_30px_70px_rgba(255,184,0,0.4)] uppercase tracking-tighter relative group">
          <span className="relative z-10">LIBERAR MEU ACESSO AGORA</span>
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity rounded-full"></div>
        </button>
        
        <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-40">
           <div className="flex flex-col items-center">
              <span className="text-2xl mb-1">🛡️</span>
              <span className="text-[10px] font-bold uppercase tracking-widest">7 Dias de Garantia</span>
           </div>
           <div className="flex flex-col items-center">
              <span className="text-2xl mb-1">⚡</span>
              <span className="text-[10px] font-bold uppercase tracking-widest">Entrega Imediata</span>
           </div>
           <div className="flex flex-col items-center">
              <span className="text-2xl mb-1">🔒</span>
              <span className="text-[10px] font-bold uppercase tracking-widest">Checkout Seguro</span>
           </div>
        </div>
      </div>
    </section>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section className="py-32 px-6 max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-7xl font-black text-center text-white mb-20 uppercase tracking-tighter italic">DÚVIDAS?</h2>
      <div className="space-y-6">
        {FAQS.map((faq, i) => (
          <div key={i} className="border-b border-zinc-800 last:border-0 pb-6 group">
            <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full py-6 text-left flex justify-between items-center transition-all">
              <span className={`font-black text-lg md:text-2xl uppercase tracking-tighter leading-tight pr-8 transition-colors ${openIndex === i ? 'text-[#FFB800]' : 'text-zinc-400 group-hover:text-white'}`}>
                {faq.question}
              </span>
              <span className={`text-2xl transition-transform duration-300 ${openIndex === i ? 'text-[#FFB800] rotate-180' : 'text-zinc-600'}`}>
                {openIndex === i ? '−' : '+'}
              </span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === i ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
              <div className="p-8 bg-zinc-900/50 rounded-[2rem] text-zinc-400 text-base md:text-lg font-medium leading-relaxed border border-white/5">
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const App: React.FC = () => (
  <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#FFB800] selection:text-black overflow-x-hidden antialiased">
    <UrgencyBar />
    <Hero />
    
    <section className="py-20 px-6 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
       {[
         { icon: "🌍", label: "10k+ ALUNOS", sub: "Comunidade Ativa" },
         { icon: "⭐", label: "NOTA 4.9/5", sub: "Satisfação Total" },
         { icon: "🔥", label: "1M+ VIEWS", sub: "Média por Aluno" },
         { icon: "💰", label: "ROI 10X", sub: "Retorno Garantido" }
       ].map((stat, i) => (
         <div key={i} className="bg-zinc-900/20 border border-zinc-800 rounded-3xl p-6 text-center hover:border-[#FFB800]/30 transition-colors group">
            <span className="text-3xl mb-4 block group-hover:scale-110 transition-transform">{stat.icon}</span>
            <p className="text-lg md:text-xl font-black text-[#FFB800] uppercase tracking-tighter mb-1">{stat.label}</p>
            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em]">{stat.sub}</p>
         </div>
       ))}
    </section>

    <ProsAndCons />

    <section id="packs" className="py-32 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-8xl font-black text-white uppercase tracking-tighter mb-6">CATÁLOGO <span className="text-zinc-800">VIP</span></h2>
        <div className="h-2 w-24 bg-[#FFB800] mx-auto mb-8 rounded-full shadow-[0_0_15px_rgba(255,184,0,0.5)]"></div>
        <p className="text-zinc-500 font-black uppercase tracking-[0.4em] text-xs">A Máquina Pronta Para Uso</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10">
        {PACKS.map(p => <PackCard key={p.id} pack={p} />)}
      </div>
    </section>

    <SpecialOffer />
    <FAQ />

    <footer className="py-32 px-6 bg-black border-t border-zinc-900 text-center relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#FFB800]/50 to-transparent"></div>
      <h2 className="text-4xl md:text-6xl font-black text-[#FFB800] mb-12 uppercase tracking-[0.6em] opacity-30">VIRALPACK</h2>
      <div className="flex justify-center gap-12 mb-12 text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em]">
         <a href="#" className="hover:text-white transition-colors">Termos</a>
         <a href="#" className="hover:text-white transition-colors">Privacidade</a>
         <a href="#" className="hover:text-white transition-colors">Afiliados</a>
      </div>
      <p className="text-[10px] text-zinc-800 uppercase tracking-widest font-black max-w-2xl mx-auto leading-loose">
        ESTE SITE NÃO TEM VÍNCULO COM O FACEBOOK, TIKTOK OU GOOGLE. TODOS OS RESULTADOS DEPENDEM EXCLUSIVAMENTE DA APLICAÇÃO DO MÉTODO PELO ALUNO. © 2019-2025 VIRALPACK.
      </p>
    </footer>
  </div>
);

export default App;