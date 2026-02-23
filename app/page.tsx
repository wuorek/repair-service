"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Wrench, 
  Droplets, 
  Clock, 
  CheckCircle2, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Activity,
  AlertCircle,
  Settings,
  ArrowRight
} from "lucide-react";
import clsx from "clsx";

const PHONE_NUMBER = "534 939 336";
const PHONE_HREF = "tel:534939336";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-cyan-100 selection:text-cyan-900 font-sans overflow-x-hidden">
      {/* Sticky Header */}
      <header 
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "bg-white/90 backdrop-blur-md border-slate-200 py-3 shadow-sm" 
            : "bg-transparent border-transparent py-6"
        )}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cyan-500 text-white flex items-center justify-center rounded-sm font-bold font-mono text-lg">
              S
            </div>
            <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
              SERWIS SPŁUCZEK <span className="text-cyan-600">24/7</span>
            </span>
          </div>
          <a 
            href={PHONE_HREF}
            className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-sm font-mono text-sm hover:bg-cyan-600 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="font-bold tracking-wider">{PHONE_NUMBER}</span>
          </a>
        </div>
      </header>

      {/* Hero Section - Clinical / Urgent */}
      <section className="relative pt-32 pb-20 px-4 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-100/50 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2 mix-blend-multiply" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-slate-200/50 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2 mix-blend-multiply" />
        
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest border border-red-100 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                Pogotowie Hydrauliczne Białystok
              </div>
              
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight text-slate-900 mb-6">
                AWARIA <br />
                <span className="text-cyan-500">SPŁUCZKI?</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-md leading-relaxed">
                Diagnoza i naprawa w dniu zgłoszenia. Specjalizacja w systemach podtynkowych (Geberit, Grohe, Cersanit) i kompaktach.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-sm font-bold transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:-translate-y-1 group"
                >
                  <Phone className="w-5 h-5 group-hover:animate-pulse" />
                  WEZWIJ SERWIS
                </a>
                <div className="flex items-center gap-4 px-6 py-4 bg-white border border-slate-100 rounded-sm shadow-sm">
                  <Clock className="w-5 h-5 text-cyan-500" />
                  <span className="text-sm font-medium text-slate-700">Dojazd DZIŚ</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden md:block"
            >
              <div className="relative aspect-square max-w-md mx-auto bg-white rounded-lg border border-slate-200 shadow-2xl overflow-hidden p-8">
                {/* Abstract "Blueprint" Visualization */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:24px_24px] opacity-50" />
                
                {/* Scanning Line Animation */}
                <motion.div 
                  className="absolute top-0 left-0 right-0 h-1 bg-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.5)] z-0"
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 8, ease: "linear", repeat: Infinity }}
                />

                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="font-mono text-xs text-slate-400">
                      SYS. DIAGNOSTIC<br/>ID: #WC-RPR-24
                    </div>
                    <Activity className="w-6 h-6 text-cyan-500" />
                  </div>
                  
                  <div className="space-y-4 my-auto">
                    {[
                      { label: "Cieknąca woda", status: "CRITICAL", color: "text-red-500", bg: "bg-red-50 border-red-100" },
                      { label: "Wolne napełnianie", status: "WARNING", color: "text-amber-500", bg: "bg-amber-50 border-amber-100" },
                      { label: "Zacinający przycisk", status: "ERROR", color: "text-orange-500", bg: "bg-orange-50 border-orange-100" },
                    ].map((item, i) => (
                      <motion.div 
                        key={i}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 + (i * 0.1) }}
                        className={clsx("flex items-center justify-between p-4 border-l-4 shadow-sm", item.bg, item.color.replace("text", "border"))}
                      >
                        <span className="font-medium text-slate-900">{item.label}</span>
                        <span className={clsx("font-mono text-xs font-bold", item.color)}>{item.status}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-sm text-slate-500 font-mono">STATUS: ONLINE</span>
                    <div className="flex gap-1">
                      {[1,2,3].map(i => (
                        <div key={i} className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid - Technical Spec Sheet Style */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                ZAKRES <span className="text-cyan-500">PROCEDUR</span>
              </h2>
              <p className="text-slate-500 max-w-lg text-lg">
                Kompleksowa obsługa systemów sanitarnych wszystkich wiodących producentów.
              </p>
            </div>
            <div className="font-mono text-xs text-slate-400 text-right hidden md:block">
              PROTOCOL V.2.0<br/>EST. 2013
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200 shadow-sm">
            {[
              { 
                title: "Naprawa Geberit / Grohe", 
                desc: "Specjalizacja w systemach podtynkowych. Wymiana zaworów napełniających i spustowych bez kucia płytek.",
                icon: Wrench 
              },
              { 
                title: "Eliminacja Wycieków", 
                desc: "Natychmiastowe zatrzymanie przecieków powodujących wysokie rachunki za wodę.",
                icon: Droplets 
              },
              { 
                title: "Wymiana Mechanizmów", 
                desc: "Instalacja nowych, oryginalnych części zamiennych lub wysokiej klasy zamienników.",
                icon: Activity 
              },
              { 
                title: "Spłuczki Kompaktowe", 
                desc: "Serwis tradycyjnych spłuczek ceramicznych (Cersanit, Koło, Roca).",
                icon: CheckCircle2 
              },
              { 
                title: "Regulacja Przycisków", 
                desc: "Naprawa zacinających się, luźnych lub niedziałających przycisków spłukujących.",
                icon: Settings 
              },
              { 
                title: "Konserwacja", 
                desc: "Czyszczenie z kamienia i osadów przywracające sprawność działania.",
                icon: ShieldCheck 
              },
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-10 group hover:bg-slate-50 transition-colors relative">
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-100 group-hover:text-cyan-500 transition-all duration-300 transform group-hover:scale-110">
                  <service.icon size={32} />
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-4 group-hover:text-cyan-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-base">
                  {service.desc}
                </p>
                <div className="mt-8 flex items-center text-cyan-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300">
                  WIĘCEJ <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / Stats - Brutalist Layout */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#334155_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />
         
         <div className="container mx-auto px-4 relative z-10">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
             {[
               { val: "24/7", label: "DOSTĘPNOŚĆ" },
               { val: "60m", label: "ŚR. CZAS DOJAZDU" },
               { val: "100%", label: "GWARANCJA" },
               { val: "10+", label: "LAT DOŚWIADCZENIA" },
             ].map((stat, i) => (
               <div key={i} className="flex flex-col border-l-2 border-cyan-500/30 pl-6">
                 <span className="font-display text-5xl md:text-7xl font-bold text-cyan-400">{stat.val}</span>
                 <span className="font-mono text-sm tracking-widest text-slate-400 mt-2 uppercase">{stat.label}</span>
               </div>
             ))}
           </div>
         </div>
      </section>

      {/* Process / Steps */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="font-display text-3xl font-bold text-center mb-20 text-slate-900">JAK DZIAŁA SERWIS?</h2>
          
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2 hidden md:block" />
            
            {[
              { step: "01", title: "Zgłoszenie", text: "Dzwonisz pod numer 534 939 336. Opisujesz problem." },
              { step: "02", title: "Diagnoza", text: "Ustalamy wstępną przyczynę i szacunkowy koszt." },
              { step: "03", title: "Dojazd", text: "Przyjeżdżam w ustalonym terminie (często tego samego dnia)." },
              { step: "04", title: "Naprawa", text: "Szybka realizacja, czystość po pracy, płatność po efekcie." },
            ].map((item, i) => (
              <div key={i} className={clsx(
                "flex flex-col md:flex-row items-start md:items-center gap-8 mb-16 relative group",
                i % 2 === 0 ? "md:flex-row-reverse" : ""
              )}>
                <div className="flex-1 w-full md:text-right">
                  {i % 2 !== 0 && (
                    <div className="hidden md:block pr-8">
                      <h3 className="font-display text-2xl font-bold text-slate-900">{item.title}</h3>
                      <p className="text-slate-600 text-base mt-2">{item.text}</p>
                    </div>
                  )}
                  <div className="md:hidden pl-16 relative">
                    <h3 className="font-display text-2xl font-bold text-slate-900">{item.title}</h3>
                    <p className="text-slate-600 text-base mt-2">{item.text}</p>
                  </div>
                </div>
                
                <div className="absolute left-0 top-0 md:static shrink-0 w-12 h-12 md:w-16 md:h-16 bg-white border-4 border-slate-100 group-hover:border-cyan-500 rounded-full flex items-center justify-center font-bold text-slate-300 group-hover:text-cyan-600 z-10 shadow-sm transition-all duration-300 font-mono text-xl">
                  {item.step}
                </div>
                
                <div className="flex-1 w-full">
                  {i % 2 === 0 && (
                    <div className="hidden md:block pl-8">
                      <h3 className="font-display text-2xl font-bold text-slate-900">{item.title}</h3>
                      <p className="text-slate-600 text-base mt-2">{item.text}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white border-t border-slate-100 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="inline-block p-4 rounded-full bg-red-50 text-red-500 mb-6">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Nie czekaj aż zalejesz sąsiada.
          </h2>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed">
            Cieknąca spłuczka to nawet <span className="font-bold text-slate-900 bg-red-50 px-1">300 zł miesięcznie</span> więcej na rachunku za wodę. Zadzwoń i rozwiąż problem w 15 minut.
          </p>
          <a 
            href={PHONE_HREF}
            className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white text-xl font-bold px-10 py-5 rounded-sm shadow-xl shadow-red-600/20 transition-all hover:scale-105 hover:shadow-red-600/40"
          >
            <Phone className="w-6 h-6" />
            ZADZWOŃ TERAZ: {PHONE_NUMBER}
          </a>
          <p className="mt-8 text-sm text-slate-400 font-mono">
            OBSZAR DZIAŁANIA: BIAŁYSTOK I OKOLICE • DOJAZD W CENIE USŁUGI
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-cyan-500 text-white flex items-center justify-center rounded-sm font-bold font-mono text-xs">
                S
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                SERWIS SPŁUCZEK
              </span>
            </div>
            <p className="leading-relaxed mb-6">Profesjonalne pogotowie hydrauliczne specjalizujące się w naprawie spłuczek podtynkowych i natynkowych. Szybka diagnoza i skuteczne usunięcie usterki.</p>
            <div className="text-xs text-slate-600 font-mono">
              &copy; {new Date().getFullYear()} Serwis Spłuczek Białystok
            </div>
          </div>
          
          <div>
            <h4 className="font-display text-white font-bold text-lg mb-6">OBSZAR DZIAŁANIA</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3"><MapPin size={16} className="text-cyan-500"/> Białystok Centrum</li>
              <li className="flex items-center gap-3"><MapPin size={16} className="text-cyan-500"/> Nowe Miasto</li>
              <li className="flex items-center gap-3"><MapPin size={16} className="text-cyan-500"/> Antoniuk</li>
              <li className="flex items-center gap-3"><MapPin size={16} className="text-cyan-500"/> Wysoki Stoczek</li>
              <li className="flex items-center gap-3"><MapPin size={16} className="text-cyan-500"/> Wszystkie osiedla + do 20km</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-white font-bold text-lg mb-6">KONTAKT</h4>
            <a href={PHONE_HREF} className="block text-3xl font-display font-bold text-white hover:text-cyan-400 transition-colors mb-4">
              {PHONE_NUMBER}
            </a>
            <p className="mb-2">Dostępność: Poniedziałek - Niedziela</p>
            <p className="text-slate-500">Również w święta (dyżur telefoniczny)</p>
            
            <div className="mt-8 pt-8 border-t border-slate-800 flex gap-4">
              <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-500">Geberit</span>
              <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-500">Cersanit</span>
              <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-500">Grohe</span>
              <span className="px-2 py-1 bg-slate-800 text-xs rounded text-slate-500">Roca</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}