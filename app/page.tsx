// @ts-nocheck
"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Droplet, ShieldCheck, Sun, ThermometerSun, PlayCircle, ArrowRight, Layers, Maximize, Zap, Crosshair, Menu, X, ChevronDown, CheckCircle2, Check, Phone } from "lucide-react";
import { useEffect, useState } from "react";

// --- VALÓDI VÍZCSEPP IKON ---
const DropIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 21.5c-3.3 0-6-2.7-6-6 0-3.3 6-11.5 6-11.5s6 8.2 6 11.5c0 3.3-2.7 6-6 6z" />
  </svg>
);

// --- 1. EGYEDI ELVÁLASZTÓ ---
const WaterDivider1 = () => (
  <div className="relative w-full h-24 md:h-32 flex justify-center items-center overflow-hidden bg-transparent z-10">
    <div className="absolute w-[1px] h-full bg-[#00D4FF]/20" />
    <motion.div animate={{ top: ["-10%", "110%"], opacity: [0, 1, 1, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeIn" }} className="absolute">
       <DropIcon className="w-3 h-4 text-[#00D4FF] drop-shadow-[0_0_10px_rgba(0,212,255,0.8)]" />
    </motion.div>
  </div>
);

// --- 2. EGYEDI ELVÁLASZTÓ ---
const WaterDivider2 = () => (
  <div className="relative w-full h-24 md:h-32 flex justify-center items-center overflow-hidden bg-transparent z-10">
    <div className="absolute w-[1px] h-full bg-[#00D4FF]/10" />
    <motion.div animate={{ top: ["-10%", "110%"], opacity: [0, 1, 1, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeIn" }} className="absolute">
       <DropIcon className="w-4 h-5 text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
    </motion.div>
    <motion.div animate={{ top: ["-10%", "110%"], opacity: [0, 0.8, 0.8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeIn", delay: 0.5 }} className="absolute ml-6">
       <DropIcon className="w-2 h-3 text-[#00D4FF] drop-shadow-[0_0_5px_rgba(0,212,255,0.8)]" />
    </motion.div>
  </div>
);

// --- 3. EGYEDI ELVÁLASZTÓ ---
const WaterDivider3 = () => (
  <div className="relative w-full h-24 md:h-32 flex justify-center items-center overflow-hidden bg-transparent z-10">
    <div className="absolute w-[1px] h-full bg-[#00D4FF]/10" />
    {[0, 0.6, 1.2].map((delay, i) => (
      <motion.div key={i} animate={{ top: ["-10%", "110%"], opacity: [0, 1, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "linear", delay }} className="absolute">
         <DropIcon className="w-2 h-3 text-[#00D4FF]/60" />
      </motion.div>
    ))}
  </div>
);

export default function AquastopPremiumPage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [gdprAgreed, setGdprAgreed] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const { scrollYProgress } = useScroll();
  
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "200%"]);
  
  useEffect(() => {
    const updateMouse = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    const updateTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) setMousePos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    };

    window.addEventListener("mousemove", updateMouse);
    window.addEventListener("touchmove", updateTouch);
    return () => {
      window.removeEventListener("mousemove", updateMouse);
      window.removeEventListener("touchmove", updateTouch);
    };
  }, []);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // --- FORMSPREE ASZINKRON BEKÜLDÉS ---
  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");
    const form = e.currentTarget;
    const data = new FormData(form);
    
    try {
      const response = await fetch("https://formspree.io/f/mgobbzrl", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });
      if (response.ok) {
        setFormStatus("success");
        form.reset();
        setGdprAgreed(false);
        setTimeout(() => setFormStatus("idle"), 5000); // Visszaállás 5 mp után
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      setFormStatus("error");
    }
  };

  return (
    <div className="bg-[#050A15] text-white min-h-screen font-sans selection:bg-[#00D4FF] selection:text-[#050A15] overflow-x-hidden max-w-[100vw] w-full md:cursor-none">
      
      {/* EGYEDI PRÉMIUM KURZOR */}
      <motion.div 
        className="hidden md:flex fixed top-0 left-0 w-8 h-8 bg-[#00D4FF] rounded-full pointer-events-none z-[100] mix-blend-screen items-center justify-center"
        animate={{ x: mousePos.x - 16, y: mousePos.y - 16 }}
        transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
      >
        <div className="w-full h-full bg-white rounded-full blur-[4px]" />
      </motion.div>

      {/* FIX ÜVEGHATÁSÚ NAVIGÁCIÓ (HEADER) */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#050A15]/70 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-black text-2xl tracking-tighter uppercase flex items-center gap-2">
            <span className="text-white">CIN</span>
            <span className="text-[#00D4FF]">AQUASTOP</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 font-bold text-sm uppercase tracking-widest text-[#8C9EAC]">
            <a href="#hero" className="hover:text-white transition-colors md:cursor-none">Kezdőlap</a>
            <a href="#problem" className="hover:text-white transition-colors md:cursor-none">A Probléma</a>
            <a href="#products" className="hover:text-white transition-colors md:cursor-none">Rendszer</a>
            <a href="#tech" className="hover:text-white transition-colors md:cursor-none">Technológia</a>
            <a href="#contact" className="bg-white/10 hover:bg-[#00D4FF] hover:text-[#050A15] px-5 py-2 rounded-full transition-all md:cursor-none text-white border border-white/10">Árajánlat</a>
          </nav>

          <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav 
              initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 w-full bg-[#050A15] border-b border-white/10 flex flex-col p-6 gap-6 font-bold text-lg uppercase tracking-widest md:hidden"
            >
              <a href="#hero" onClick={() => setIsMobileMenuOpen(false)}>Kezdőlap</a>
              <a href="#problem" onClick={() => setIsMobileMenuOpen(false)}>A Probléma</a>
              <a href="#products" onClick={() => setIsMobileMenuOpen(false)}>Rendszer</a>
              <a href="#tech" onClick={() => setIsMobileMenuOpen(false)}>Technológia</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-[#00D4FF]">Árajánlat</a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* 1. SZEKCIÓ: HERO */}
      <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black pt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=2500')] bg-cover bg-center opacity-60" style={{ transform: "scale(1.05)" }} />
        <motion.div 
          className="absolute inset-0 z-10 bg-[#050A15]/80 backdrop-blur-2xl"
          style={{ maskImage: `radial-gradient(circle 250px at ${mousePos.x}px ${mousePos.y}px, transparent 0%, black 100%)`, WebkitMaskImage: `radial-gradient(circle 250px at ${mousePos.x}px ${mousePos.y}px, transparent 0%, black 100%)` }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>

        <motion.div style={{ y: textY }} className="relative z-20 w-full px-4 flex flex-col items-center text-center pointer-events-none">
          <h1 className="text-[9vw] md:text-[8vw] font-black uppercase leading-[0.85] tracking-tighter mix-blend-overlay text-white/90">Áthatolhatatlan</h1>
          <h1 className="text-[12vw] md:text-[8vw] font-black uppercase leading-[0.8] tracking-tighter text-[#00D4FF] mt-2 md:mt-[-2vw]">Pajzs.</h1>
          <div className="mt-8 md:mt-12 flex flex-col items-center">
            <p className="text-lg md:text-3xl font-light text-white/70 max-w-3xl tracking-wide px-4">
              A CIN AQUASTOP™ rendszer. <br/> 100% rugalmas, lélegző vízszigetelés. Szüntesse meg a beázást és a penészt egy életre, kompromisszumok nélkül.
            </p>
          </div>
        </motion.div>

        <div className="absolute bottom-12 md:bottom-16 z-30 flex flex-col items-center w-full px-6">
          <a href="#contact" className="group relative w-full md:w-auto px-8 md:px-12 py-5 md:py-6 bg-transparent overflow-hidden rounded-full border border-white/20 hover:border-[#00D4FF] transition-colors duration-500 pointer-events-auto md:cursor-none text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00D4FF] to-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10 font-black tracking-widest uppercase text-xs md:text-sm flex items-center justify-center gap-4">Szakmai Konzultáció <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" /></span>
          </a>
        </div>
      </section>

      <WaterDivider1 />

      {/* 2. SZEKCIÓ: AGGRESSZÍV FÁJDALOMPONT */}
      <section id="problem" className="relative py-24 md:py-40 bg-[#050A15]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 md:gap-20 items-center">
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8 md:space-y-10">
              <h2 className="text-4xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter">
                Egy hajszálrepedés.<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-900">Milliós kár.</span>
              </h2>
              <div className="w-16 md:w-20 h-1 bg-[#00D4FF]" />
              <div className="space-y-6 text-[#8C9EAC] font-light leading-relaxed">
                <p className="text-lg md:text-2xl">A hagyományos homlokzatfestékek rigid (merev) felületet képeznek. Amikor az épület dilatál a hőingadozástól, a bevonat megreped.</p>
                <p className="text-base md:text-xl">A víz kapilláris úton utat tör magának, átáztatja a hőszigetelést, és beindítja a belső penészedést. A javítás komoly bontással és állványozással jár.</p>
              </div>
              <p className="text-base md:text-xl text-white font-bold border-l-4 border-[#00D4FF] pl-4 md:pl-6 py-2">
                A probléma sosem a kivitelezésben, hanem az elavult anyagválasztásban gyökerezik.
              </p>
            </motion.div>

            <div className="relative h-[400px] md:h-[600px] w-full mt-10 md:mt-0">
              <motion.div initial={{ rotate: -5, opacity: 0 }} whileInView={{ rotate: -2, opacity: 1 }} viewport={{ once: true }} className="absolute top-0 right-0 w-[75%] h-[75%] bg-[url('https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=1000')] bg-cover bg-center grayscale z-10 border-2 md:border-4 border-[#050A15] shadow-2xl">
                <div className="absolute inset-0 bg-red-900/40 mix-blend-multiply" />
                <div className="absolute bottom-2 md:bottom-4 left-2 md:left-4 bg-black text-white px-2 md:px-4 py-1 md:py-2 font-black uppercase text-[10px] md:text-sm tracking-widest">Hagyományos Festék</div>
              </motion.div>
              <motion.div initial={{ rotate: 5, opacity: 0 }} whileInView={{ rotate: 2, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="absolute bottom-0 left-0 w-[75%] h-[75%] bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000')] bg-cover bg-center z-20 border-2 md:border-4 border-[#050A15] shadow-[0_0_30px_rgba(0,212,255,0.2)]">
                <div className="absolute inset-0 bg-[#00D4FF]/10 mix-blend-overlay" />
                <div className="absolute top-2 md:top-4 right-2 md:right-4 bg-[#00D4FF] text-[#050A15] px-2 md:px-4 py-1 md:py-2 font-black uppercase text-[10px] md:text-sm tracking-widest shadow-[0_0_15px_rgba(0,212,255,0.6)]">AQUASTOP Membrán</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <WaterDivider2 />

      {/* 3. SZEKCIÓ: BŐVÍTETT TERMÉKBEMUTATÓ (Rendszer) */}
      <section id="products" className="py-24 md:py-40 bg-[#02050A] border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-20 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between gap-10">
            <div>
              <h2 className="text-[#00D4FF] font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-4">A Termékcsalád</h2>
              <h3 className="text-4xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter">Műszaki <br/> Fölény.</h3>
            </div>
            <p className="text-[#8C9EAC] max-w-xl text-lg md:text-xl font-light">
              A CIN kültéri vízszigetelő rendszere nem csupán egy festék. Ez egy többrétegű, mérnöki pontossággal megtervezett <strong className="text-white">aktív védelmi vonal</strong> homlokzatok, lábazatok és tetők felújításához.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 space-y-6 relative z-10">
          <div className="w-full bg-gradient-to-br from-[#00D4FF]/20 to-blue-900/40 rounded-3xl p-8 md:p-16 border border-[#00D4FF]/30 relative overflow-hidden backdrop-blur-md">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00D4FF]/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <ShieldCheck className="w-16 h-16 text-[#00D4FF] mb-8" />
                <h4 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4 text-white">AQUASTOP™ Membrán</h4>
                <p className="text-xl text-[#00D4FF] font-bold mb-6">100% akrilgyanta, repedésáthidaló pajzs.</p>
                <p className="text-[#8C9EAC] text-lg leading-relaxed mb-8">
                  Kiváló minőségű, rugalmas bevonat, amely áthidalja az épület dilatációs mikrokrakkjait (repedéseit). Ellenáll a CO2 behatolásnak, gátolva a beton karbonátosodását, miközben engedi a falat lélegezni.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-wider text-white/80"><CheckCircle2 className="text-[#00D4FF] w-5 h-5"/> Gomba- és algaölő adalék</div>
                  <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-wider text-white/80"><CheckCircle2 className="text-[#00D4FF] w-5 h-5"/> Lótusz-effektus (Öntisztuló)</div>
                  <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-wider text-white/80"><CheckCircle2 className="text-[#00D4FF] w-5 h-5"/> UV-stabil, színét nem veszti</div>
                </div>
              </div>
              <div className="bg-black/40 rounded-2xl p-8 border border-white/10">
                <h5 className="font-bold text-white uppercase tracking-widest text-sm mb-6 border-b border-white/10 pb-4">Felhasználási Adatok</h5>
                <ul className="space-y-4 text-[#8C9EAC]">
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>Kiadósság:</span> <span className="text-white font-bold">1.5 - 2.5 kg / m²</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>Száradási idő (érintésre):</span> <span className="text-white font-bold">4 óra</span></li>
                  <li className="flex justify-between border-b border-white/5 pb-2"><span>Átfesthetőség:</span> <span className="text-white font-bold">24 óra</span></li>
                  <li className="flex justify-between pb-2"><span>Kiszerelés:</span> <span className="text-white font-bold">15 Liters</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#0A1128] rounded-3xl p-8 md:p-12 border border-white/5">
              <Layers className="w-10 h-10 text-gray-500 mb-6" />
              <h4 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4 text-white">CIN Cinolite® Alapozó</h4>
              <p className="text-[#8C9EAC] leading-relaxed mb-6">
                Minden tartós bevonat titka az alapozás. A Cinolite egy extrém behatoló képességű kötőhíd, amely stabilizálja a porózus, málló vakolatot és blokkolja a kapilláris nedvességet.
              </p>
              <span className="text-xs font-bold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-4 py-2 rounded-full">Alapozó Réteg</span>
            </div>

            <div className="bg-[#0A1128] rounded-3xl p-8 md:p-12 border border-white/5">
              <Maximize className="w-10 h-10 text-gray-500 mb-6" />
              <h4 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4 text-white">Armadura Üvegszövet</h4>
              <p className="text-[#8C9EAC] leading-relaxed mb-6">
                Extrém mechanikai igénybevétel vagy már meglévő, kiterjedt repedéshálózat esetén az alapozó rétegbe ágyazott lúgálló üvegszövet adja meg a rendszer szakíthatatlan gerincét.
              </p>
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400 bg-gray-800 px-4 py-2 rounded-full border border-gray-700">Megerősítő Réteg</span>
            </div>
          </div>
        </div>
      </section>

      <WaterDivider3 />

      {/* 4. SZEKCIÓ: A BIZONYÍTÉK (Videók) */}
      <section className="py-24 md:py-40 relative bg-[#0A1128] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center whitespace-nowrap opacity-[0.02] pointer-events-none">
          <h2 className="text-[25vw] md:text-[20vw] font-black uppercase leading-none">AQUASTOP</h2>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-6">
            <h2 className="text-4xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter">A Kémia.<br/><span className="text-[#00D4FF]">A Varázslat.</span></h2>
            <p className="text-lg md:text-xl text-[#8C9EAC] max-w-sm md:text-right">Három bizonyíték a membrán fölényére élőben.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-10">
            {[
              { 
                title: "Gumiszerű Elasztikusság", 
                desc: "Követi a fal mozgását, áthidalva a dilatációs repedéseket.",
                videoSrc: "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fwatch%2F%3Fv%3D1218234506097979&show_text=false&width=350"
              },
              { 
                title: "Nincs Gépigény", 
                desc: "Hengerrel vagy ecsettel is homogén, vastag réteget képez.",
                videoSrc: "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FTintasCINMocambique%2Fvideos%2F3110021232721573%2F&show_text=false&width=350"
              },
              { 
                title: "Azonnali Vízlepergetés", 
                desc: "Lótusz-effektus. A víz lepattan a felületről. 100% védelem.",
                videoSrc: "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fwatch%2F%3Fv%3D843576740435858&show_text=false&width=350"
              }
            ].map((video, idx) => (
              <motion.div key={idx} whileHover={{ y: -10 }} className="group relative rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-8 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#00D4FF]/0 to-[#00D4FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="aspect-[4/5] md:aspect-video lg:aspect-[4/5] bg-black/50 rounded-2xl mb-6 md:mb-8 relative flex items-center justify-center border border-white/5 shadow-inner overflow-hidden cursor-auto">
                  <iframe src={video.videoSrc} className="w-full h-full absolute inset-0 border-none" style={{ border: "none", overflow: "hidden" }} scrolling="no" allowFullScreen={true} allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" />
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-3 md:mb-4 text-white uppercase tracking-tight">{video.title}</h3>
                <p className="text-[#8C9EAC] leading-relaxed text-base md:text-lg">{video.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WaterDivider1 />

      {/* 5. SZEKCIÓ: STICKY RÉTEGREND */}
      <section id="tech" className="bg-[#050A15]">
        <div className="sticky top-0 h-screen w-full bg-[#050A15] flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute top-24 md:top-32 text-center z-50 px-4 max-w-3xl mx-auto">
            <h2 className="text-[#00D4FF] font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-xs md:text-sm mb-2 md:mb-4">Kivitelezés</h2>
            <h3 className="text-3xl md:text-6xl font-black uppercase tracking-tighter text-white mb-6">A Tökéletes Rétegrend</h3>
            <p className="text-[#8C9EAC] text-lg md:text-xl font-light leading-relaxed">
              A végleges védelem titka nem egyetlen csodaszerben, hanem a rétegek szinergiájában rejlik. Minden fázisnak megvan a maga precíz feladata a pórusok mélylezárásától a fizikai áthatolhatatlanságig.
            </p>
          </div>

          <div className="relative w-full h-full flex items-end justify-center perspective-[1000px] md:perspective-[2000px]">
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-0 w-[95%] md:w-[80%] h-[40vh] bg-gray-900 border-t border-gray-700 flex flex-col items-center justify-start pt-6 md:pt-10 transform-style-3d translate-z-[-100px] md:translate-z-[-200px] opacity-50">
              <h4 className="text-lg md:text-3xl font-black text-gray-500 uppercase tracking-widest text-center">01. Cinolite Alapozás</h4>
            </motion.div>
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-0 w-[100%] md:w-[90%] h-[30vh] bg-[#1A233A] border-t border-blue-900/50 flex flex-col items-center justify-start pt-6 md:pt-10 transform-style-3d translate-z-[-50px] md:translate-z-[-100px] shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTAgMGgyMHYyMEgwem0xMCAxMGgxMHYxMEgxMHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg==')] opacity-50" />
              <h4 className="text-xl md:text-3xl font-black text-white uppercase tracking-widest z-10 text-center">02. Üvegszövet Háló (Opcionális)</h4>
            </motion.div>
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute bottom-0 w-full h-[20vh] bg-gradient-to-r from-[#00D4FF] to-blue-700 border-t border-white/30 flex flex-col items-center justify-start pt-6 md:pt-10 shadow-[0_-20px_50px_rgba(0,212,255,0.3)]">
              <h4 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tighter drop-shadow-2xl text-center px-4">03. AQUASTOP Membrán</h4>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. SZEKCIÓ: GYIK / MŰSZAKI KÉRDÉSEK */}
      <section className="py-24 md:py-32 bg-[#02050A] relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white mb-4">Gyakori Szakmai Kérdések</h2>
            <p className="text-[#8C9EAC] text-lg">Minden, amit a beépítés előtt tudni érdemes.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "Milyen felületeken alkalmazható az AQUASTOP?", a: "A rendszer kiválóan tapad betonon, vakolaton, téglán, régebbi festett felületeken, és speciális alapozóval akár fém vagy kerámia burkolatokon is. Lényeges a laza, málló részek előzetes eltávolítása." },
              { q: "Mennyi ideig tart a kivitelezés?", a: "A Cinolite alapozó száradása után (kb. 4-6 óra), az AQUASTOP membrán első rétege felvihető. Az átfesthetőségi idő 24 óra, így egy átlagos családi ház komplett vízszigetelése 2-3 nap alatt, bontás nélkül elvégezhető." },
              { q: "Valóban megszünteti a belső penészedést?", a: "Igen. A penész fő oka a kapillárisokon keresztül felszívódó, majd a falba ragadó nedvesség. Az AQUASTOP mikroporózus (lélegző) szerkezete meggátolja a külső víz bejutását, de hagyja elpárologni a belső párát." },
              { q: "Milyen színekben érhető el?", a: "A membrán a CIN exkluzív kültéri színkártyája alapján több száz ellenálló árnyalatban keverhető, megőrizve az épület eredeti vagy kívánt esztétikáját." }
            ].map((faq, index) => (
              <div key={index} className="bg-[#0A1128] border border-white/10 rounded-2xl overflow-hidden md:cursor-none">
                <button onClick={() => toggleFaq(index)} className="w-full px-6 py-5 flex items-center justify-between font-bold text-lg md:text-xl text-left text-white md:cursor-none">
                  {faq.q}
                  <ChevronDown className={`w-6 h-6 text-[#00D4FF] transition-transform duration-300 ${activeFaq === index ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="px-6 pb-6 text-[#8C9EAC] leading-relaxed border-t border-white/5 pt-4 mt-2">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SZEKCIÓ: ŰRLAP ÉS VÍZCSEPP EFFEKT */}
      <section id="contact" className="py-24 md:py-40 bg-black relative flex items-center justify-center min-h-screen border-t border-white/5 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-[#00D4FF]/20 rounded-full blur-[100px] md:blur-[150px] pointer-events-none max-w-[100vw]" />

        <div className="relative z-10 w-full max-w-5xl mx-4 md:mx-6">
          <div className="text-center mb-10 md:mb-16 px-4">
            <h2 className="text-4xl md:text-8xl font-black uppercase leading-[0.9] tracking-tighter mb-4 md:mb-8">A Beázásnak <br/><span className="text-[#00D4FF]">Vége.</span></h2>
            <p className="text-lg md:text-2xl text-[#8C9EAC] font-light">Kérje a műszaki adatlapot, és védje meg a projektet egy életre.</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-6 md:p-16 rounded-none shadow-2xl relative overflow-hidden">
            
            {/* Valósághű, "üvegen lecsorgó" vízcsepp az űrlap szélén */}
            <motion.div 
              animate={{ top: ["-5%", "95%"], x: [0, 3, -2, 4, 0] }} 
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="absolute left-2 md:left-4 z-20 pointer-events-none"
            >
              <DropIcon className="w-5 h-6 text-[#00D4FF]/40 drop-shadow-[0_5px_10px_rgba(0,212,255,0.5)]" />
            </motion.div>
            
            <div className="absolute top-0 left-0 w-1 md:w-[2px] h-full bg-white/10" />
            <div className="absolute top-0 right-0 w-8 md:w-16 h-8 md:h-16 border-t border-r border-[#00D4FF] opacity-50" />
            <div className="absolute bottom-0 left-0 w-8 md:w-16 h-8 md:h-16 border-b border-l border-[#00D4FF] opacity-50" />

            <form onSubmit={handleFormSubmit} className="space-y-8 md:space-y-10 relative z-10 pl-4 md:pl-0">
              <div className="grid md:grid-cols-2 gap-8 md:gap-10">
                <div className="relative">
                  <input type="text" id="name" name="Név" required className="peer w-full bg-transparent border-b border-white/20 py-3 md:py-4 text-xl md:text-2xl text-white focus:outline-none focus:border-[#00D4FF] transition-colors placeholder-transparent md:cursor-none" placeholder="Név" />
                  <label htmlFor="name" className="absolute left-0 top-3 md:top-4 text-[#8C9EAC] text-base md:text-lg transition-all peer-focus:-top-5 md:peer-focus:-top-6 peer-focus:text-xs md:peer-focus:text-sm peer-focus:text-[#00D4FF] peer-not-placeholder-shown:-top-5 md:peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs md:peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-white uppercase font-bold tracking-widest">Név / Cégnév</label>
                </div>
                <div className="relative">
                  <input type="tel" id="phone" name="Telefon" required className="peer w-full bg-transparent border-b border-white/20 py-3 md:py-4 text-xl md:text-2xl text-white focus:outline-none focus:border-[#00D4FF] transition-colors placeholder-transparent md:cursor-none" placeholder="+36 20 264 0868" />
                  <label htmlFor="phone" className="absolute left-0 top-3 md:top-4 text-[#8C9EAC] text-base md:text-lg transition-all peer-focus:-top-5 md:peer-focus:-top-6 peer-focus:text-xs md:peer-focus:text-sm peer-focus:text-[#00D4FF] peer-not-placeholder-shown:-top-5 md:peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs md:peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-white uppercase font-bold tracking-widest">Telefonszám</label>
                </div>
              </div>
              
              <div className="relative">
                <input type="email" id="email" name="Email" required className="peer w-full bg-transparent border-b border-white/20 py-3 md:py-4 text-xl md:text-2xl text-white focus:outline-none focus:border-[#00D4FF] transition-colors placeholder-transparent md:cursor-none" placeholder="Email" />
                <label htmlFor="email" className="absolute left-0 top-3 md:top-4 text-[#8C9EAC] text-base md:text-lg transition-all peer-focus:-top-5 md:peer-focus:-top-6 peer-focus:text-xs md:peer-focus:text-sm peer-focus:text-[#00D4FF] peer-not-placeholder-shown:-top-5 md:peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-xs md:peer-not-placeholder-shown:text-sm peer-not-placeholder-shown:text-white uppercase font-bold tracking-widest">E-mail Cím</label>
              </div>
              
              {/* GDPR Checkbox */}
              <div className="flex items-start gap-4 pt-4">
                <div className="relative flex items-center justify-center mt-1">
                  <input 
                    type="checkbox" 
                    id="privacy" 
                    required
                    checked={gdprAgreed} 
                    onChange={(e) => setGdprAgreed(e.target.checked)} 
                    className="peer sr-only" 
                  />
                  <div className="w-6 h-6 border-2 border-white/30 rounded md:cursor-none peer-checked:bg-[#00D4FF] peer-checked:border-[#00D4FF] transition-colors flex items-center justify-center">
                    {gdprAgreed && <Check className="w-4 h-4 text-[#050A15] stroke-[4]" />}
                  </div>
                </div>
                <label htmlFor="privacy" className="text-[#8C9EAC] text-sm md:text-base leading-relaxed md:cursor-none">
                  Kijelentem, hogy elolvastam és elfogadom az <a href="#" className="text-[#00D4FF] hover:text-white transition-colors underline underline-offset-4">Adatkezelési Tájékoztatót</a>, és hozzájárulok a megadott adataim kezeléséhez a kapcsolatfelvétel céljából.
                </label>
              </div>
              
              {/* Dinamikus Submit Gomb */}
              <button 
                type="submit" 
                disabled={!gdprAgreed || formStatus === "submitting" || formStatus === "success"}
                className={`w-full py-5 md:py-8 mt-8 md:mt-12 font-black text-xl md:text-3xl uppercase tracking-widest transition-all duration-300 md:cursor-none ${
                  formStatus === "success" 
                  ? "bg-green-500 text-[#050A15] shadow-[0_0_40px_rgba(34,197,94,0.8)]"
                  : formStatus === "submitting"
                  ? "bg-[#00D4FF]/50 text-[#050A15] cursor-wait"
                  : gdprAgreed 
                  ? "bg-[#00D4FF] text-[#050A15] hover:bg-white hover:shadow-[0_0_40px_rgba(0,212,255,0.8)]" 
                  : "bg-white/10 text-white/30 cursor-not-allowed"
                }`}
              >
                {formStatus === "submitting" ? "Küldés folyamatban..." : 
                 formStatus === "success" ? "Sikeresen Elküldve! ✓" : 
                 formStatus === "error" ? "Hiba történt. Próbálja újra!" : 
                 "Szakmai Konzultáció Kérése"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 8. SZEKCIÓ: LÁBLÉC (FOOTER) */}
      <footer className="bg-[#02050A] border-t border-white/10 pt-20 pb-10 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="font-black text-3xl tracking-tighter uppercase mb-6 flex items-center gap-2">
                <span className="text-white">CIN</span>
                <span className="text-[#00D4FF]">AQUASTOP</span>
              </div>
              <p className="text-[#8C9EAC] max-w-sm mb-8 leading-relaxed">
                Professzionális, végleges vízszigetelési megoldások ipari és lakossági épületek bontás nélküli felújításához.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#00D4FF] hover:text-black transition-colors md:cursor-none">FB</a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#00D4FF] hover:text-black transition-colors md:cursor-none">IG</a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#00D4FF] hover:text-black transition-colors md:cursor-none">LI</a>
              </div>
            </div>
            
            <div>
              <h5 className="font-bold uppercase tracking-widest text-white mb-6">Navigáció</h5>
              <ul className="space-y-4 text-[#8C9EAC] font-light">
                <li><a href="#problem" className="hover:text-[#00D4FF] transition-colors md:cursor-none">A Probléma</a></li>
                <li><a href="#products" className="hover:text-[#00D4FF] transition-colors md:cursor-none">A Termékcsalád</a></li>
                <li><a href="#tech" className="hover:text-[#00D4FF] transition-colors md:cursor-none">Kivitelezési Rétegrend</a></li>
                <li><a href="#contact" className="hover:text-[#00D4FF] transition-colors md:cursor-none">Árajánlat Kérése</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold uppercase tracking-widest text-white mb-6">Kapcsolat</h5>
              <ul className="space-y-4 text-[#8C9EAC] font-light">
                <li>Forgalmazza: PSC Hungary Kft.</li>
                <li>Email: info@pschungary.hu</li>
                <li>Tel: +36 20 264 0868</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-[#8C9EAC] font-light">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-center md:text-left mb-4 md:mb-0">
              <p>&copy; {new Date().getFullYear()} PSC Hungary. Minden jog fenntartva.</p>
              <p className="hidden md:block">|</p>
              <p>Develop and manage <a href="https://thegbr.eu" target="_blank" rel="noopener noreferrer" className="text-[#CCFF00] font-black tracking-widest hover:underline md:cursor-none">GBR</a></p>
            </div>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors md:cursor-none">Adatkezelési Tájékoztató</a>
              <a href="#" className="hover:text-white transition-colors md:cursor-none">Impresszum</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBIL LEBEGŐ HÍVÁSGOMB (Vízcsepp alakú) */}
      <div className="md:hidden fixed bottom-6 right-6 z-[100] flex items-center justify-center">
        <div className="absolute w-16 h-16 bg-[#00D4FF] rounded-full animate-ping opacity-40"></div>
        <a 
          href="tel:+36202640868"
          className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#00D4FF] to-blue-500 shadow-[0_0_20px_rgba(0,212,255,0.6)]"
          style={{ borderRadius: "0 50% 50% 50%", transform: "rotate(45deg)" }}
        >
          <Phone className="w-6 h-6 text-[#050A15] fill-[#050A15]" style={{ transform: "rotate(-45deg)" }} />
        </a>
      </div>

    </div>
  );
}