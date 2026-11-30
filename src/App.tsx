/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Phone, 
  MapPin, 
  Sparkles, 
  Layers, 
  Printer, 
  SlidersHorizontal, 
  MessageSquare, 
  ExternalLink,
  Info
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalInfo, setModalInfo] = useState<{ isOpen: boolean; title: string; message: string }>({
    isOpen: false,
    title: '',
    message: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openDemoModal = (title: string, message: string) => {
    setModalInfo({
      isOpen: true,
      title,
      message
    });
  };

  const closeModal = () => {
    setModalInfo({ isOpen: false, title: '', message: '' });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0f] text-zinc-100 font-sans selection:bg-[#ff007f]/30 selection:text-pink-200 antialiased">
      {/* Demo Notification Modal */}
      {modalInfo.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff007f] via-pink-400 to-yellow-400" />
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-[#ff007f]/10 border border-[#ff007f]/20 flex items-center justify-center text-[#ff007f]">
                  <Info className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{modalInfo.title}</h3>
                  <span className="text-xs text-zinc-400">iCard Mockup Comercial</span>
                </div>
              </div>
              <button 
                onClick={closeModal}
                className="text-zinc-400 hover:text-white transition-colors p-1"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-zinc-300 text-sm leading-relaxed mb-6 bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/80">
              {modalInfo.message}
            </p>
            <div className="flex justify-end">
              <button
                onClick={closeModal}
                className="px-5 py-2.5 bg-gradient-to-r from-[#ff007f] to-pink-600 hover:from-[#e00070] hover:to-pink-500 text-white font-medium text-sm rounded-xl transition-all shadow-lg shadow-[#ff007f]/20 cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Banner Disclaimer */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 border-b border-zinc-800 text-xs py-2 px-4 text-center text-zinc-400 tracking-wide">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#ff007f] animate-pulse" />
          Protótipo de apresentação comercial — Desenvolvido para demonstração em Rio Azul, PR
        </span>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-[#0d0d0f]/90 backdrop-blur-md border-b border-zinc-800/80 shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Brand */}
          <a href="#inicio" className="group flex items-center space-x-3 cursor-pointer">
            <div className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-inner relative overflow-hidden group-hover:border-[#ff007f]/50 transition-colors">
              <span className="font-black text-2xl tracking-tighter text-[#ff007f] font-mono drop-shadow-[0_2px_4px_rgba(255,0,127,0.3)]">
                iCard
              </span>
            </div>
            <div>
              <span className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium block">
                Gráfica e Comunicação Visual
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-zinc-300">
            <button onClick={() => scrollToSection('inicio')} className="hover:text-[#ff007f] transition-colors cursor-pointer">Início</button>
            <button onClick={() => scrollToSection('solucoes')} className="hover:text-[#ff007f] transition-colors cursor-pointer">Soluções</button>
            <button onClick={() => scrollToSection('projetos')} className="hover:text-[#ff007f] transition-colors cursor-pointer">Projetos</button>
            <button onClick={() => scrollToSection('contato')} className="hover:text-[#ff007f] transition-colors cursor-pointer">Contato</button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => openDemoModal(
                'Solicitar Orçamento',
                'Demonstração: este botão simula a solicitação de orçamento. O fluxo completo será habilitado após a confirmação dos dados e serviços oficiais com a iCard.'
              )}
              className="relative group px-5 py-2.5 rounded-xl font-medium text-sm overflow-hidden border border-zinc-700 bg-zinc-900/80 text-white hover:border-[#ff007f]/60 transition-all shadow-sm cursor-pointer"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#ff007f]/10 to-yellow-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2">
                Solicitar orçamento
                <ArrowRight className="w-4 h-4 text-[#ff007f] group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-[#0d0d0f] border-b border-zinc-800 py-6 px-6 shadow-2xl animate-fadeIn">
            <nav className="flex flex-col space-y-4 text-base font-medium">
              <button 
                onClick={() => scrollToSection('inicio')} 
                className="text-left py-2 text-zinc-300 hover:text-[#ff007f] transition-colors"
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('solucoes')} 
                className="text-left py-2 text-zinc-300 hover:text-[#ff007f] transition-colors"
              >
                Soluções
              </button>
              <button 
                onClick={() => scrollToSection('projetos')} 
                className="text-left py-2 text-zinc-300 hover:text-[#ff007f] transition-colors"
              >
                Projetos
              </button>
              <button 
                onClick={() => scrollToSection('contato')} 
                className="text-left py-2 text-zinc-300 hover:text-[#ff007f] transition-colors"
              >
                Contato
              </button>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openDemoModal(
                      'Solicitar Orçamento',
                      'Demonstração: este botão simula a solicitação de orçamento. O fluxo completo será habilitado após a confirmação dos dados e serviços oficiais com a iCard.'
                    );
                  }}
                  className="w-full py-3 rounded-xl bg-[#ff007f] hover:bg-[#e00070] text-white font-medium text-center shadow-lg shadow-[#ff007f]/20"
                >
                  Solicitar orçamento
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="inicio">
        {/* 2. Abertura Principal (Hero) */}
        <section className="relative pt-16 pb-24 md:pt-28 md:pb-36 overflow-hidden">
          {/* Background decorative gradients */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff007f]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Headline */}
              <div className="lg:col-span-7 space-y-8">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs font-medium text-zinc-300 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#ff007f] animate-ping" />
                  <span>Rio Azul, Paraná</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-[#ff007f] font-mono">Gráfica e Comunicação Visual</span>
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                  Pensou<span className="text-yellow-400">?</span> <br />
                  <span className="text-[#ff007f] drop-shadow-[0_4px_12px_rgba(255,0,127,0.25)]">
                    A gente resolve.
                  </span>
                </h1>

                <p className="text-lg sm:text-xl text-zinc-300 max-w-xl font-normal leading-relaxed">
                  Gráfica e comunicação visual para transformar suas ideias em materiais que ganham presença.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <button
                    onClick={() => scrollToSection('solucoes')}
                    className="px-8 py-4 rounded-xl bg-[#ff007f] hover:bg-[#e00070] text-white font-semibold transition-all shadow-lg shadow-[#ff007f]/25 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Conhecer soluções
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => scrollToSection('contato')}
                    className="px-8 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-white font-medium transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Solicitar orçamento
                  </button>
                </div>

                {/* Trust indicators */}
                <div className="pt-6 border-t border-zinc-800/80 flex items-center gap-8 text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#ff007f]" />
                    <span>Placas e Letreiros</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-yellow-400" />
                    <span>Impressão Gráfica</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-zinc-400" />
                    <span>Acabamentos</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Composition with uploaded reference image */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  {/* Brand Reference Card */}
                  <div className="relative rounded-3xl bg-zinc-900 border border-zinc-800 p-6 shadow-2xl overflow-hidden group">
                    <div className="absolute top-3 left-3 flex gap-1.5 z-20">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ff007f]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                    </div>

                    <div className="my-6 p-6 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center shadow-inner">
                      <img 
                        src="/public/assets/aistudio/iCard_7eaa4f9e.png" 
                        alt="iCard Logotipo Referência"
                        className="w-full max-h-[140px] object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800">
                      <div className="text-xs font-mono text-[#ff007f] mb-1">IDENTIDADE VISUAL</div>
                      <div className="text-white font-semibold text-sm">iCard — Rio Azul, PR</div>
                      <div className="text-zinc-400 text-xs mt-1">Referência oficial da marca e estilo visual.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Seção de Soluções */}
        <section id="solucoes" className="py-24 bg-zinc-950/60 border-t border-zinc-900 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-16">
              <span className="text-xs font-mono tracking-widest text-[#ff007f] uppercase block mb-3">
                01 — Áreas de Atuação
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                Soluções estruturadas para a sua marca
              </h2>
              <p className="text-zinc-400 text-base">
                Conheça as principais frentes onde transformamos projetos em realidade física com acabamento profissional.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="group relative rounded-2xl bg-zinc-900/80 border border-zinc-800 p-8 hover:border-[#ff007f]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff007f]/5 rounded-bl-full pointer-events-none group-hover:bg-[#ff007f]/10 transition-colors" />
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#ff007f]/10 border border-[#ff007f]/20 flex items-center justify-center text-[#ff007f] mb-6 group-hover:scale-110 transition-transform">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Comunicação visual</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Placas, letras e letreiros para dar presença à sua marca. Soluções duráveis e de alto impacto para fachadas e ambientes.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>Placas & Letreiros</span>
                  <span className="text-[#ff007f]">iCard</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="group relative rounded-2xl bg-zinc-900/80 border border-zinc-800 p-8 hover:border-yellow-400/50 transition-all duration-300 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-bl-full pointer-events-none group-hover:bg-yellow-400/10 transition-colors" />
                <div>
                  <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400 mb-6 group-hover:scale-110 transition-transform">
                    <Printer className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Soluções gráficas</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Materiais impressos para comunicar ideias, produtos e negócios. Papelaria corporativa, impressos promocionais e muito mais.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>Impressão & Papel</span>
                  <span className="text-yellow-400">iCard</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="group relative rounded-2xl bg-zinc-900/80 border border-zinc-800 p-8 hover:border-pink-400/50 transition-all duration-300 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-pink-400/5 rounded-bl-full pointer-events-none group-hover:bg-pink-400/10 transition-colors" />
                <div>
                  <div className="w-12 h-12 rounded-xl bg-pink-400/10 border border-pink-400/20 flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 transition-transform">
                    <SlidersHorizontal className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Personalização e acabamento</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Possibilidades para adaptar materiais às necessidades do seu projeto com cortes especiais, texturas e revestimentos.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>Acabamentos</span>
                  <span className="text-pink-400">iCard</span>
                </div>
              </div>
            </div>

            {/* Disclaimer note */}
            <div className="mt-8 p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 flex items-center gap-3 text-xs text-zinc-400">
              <Info className="w-4 h-4 text-[#ff007f] shrink-0" />
              <span>Áreas apresentadas para demonstração. Serviços específicos sujeitos à confirmação.</span>
            </div>
          </div>
        </section>

        {/* 4. Galeria Visual */}
        <section id="projetos" className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="text-xs font-mono tracking-widest text-[#ff007f] uppercase block mb-3">
                  02 — Vitrine Visual
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
                  Uma ideia, muitas possibilidades.
                </h2>
                <p className="text-zinc-400 text-sm">
                  Imagens ilustrativas para apresentação do conceito.
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-500 border border-zinc-800 px-4 py-2 rounded-xl bg-zinc-900/50">
                Rio Azul, Paraná • iCard
              </div>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Item 1 */}
              <div className="md:col-span-8 group relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 h-[320px] sm:h-[400px]">
                <img 
                  src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1200&auto=format&fit=crop" 
                  alt="Comunicação Visual e Letreiros" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div>
                    <span className="text-xs font-mono text-[#ff007f] uppercase tracking-wider block mb-1">Comunicação Visual</span>
                    <h3 className="text-xl font-bold text-white">Letreiros e Sinalização de Impacto</h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-zinc-900/80 backdrop-blur-md border border-zinc-700 flex items-center justify-center text-white group-hover:bg-[#ff007f] group-hover:text-white transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="md:col-span-4 group relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 h-[320px] sm:h-[400px]">
                <img 
                  src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=800&auto=format&fit=crop" 
                  alt="Impressão Gráfica" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-xs font-mono text-yellow-400 uppercase tracking-wider block mb-1">Gráfica</span>
                  <h3 className="text-lg font-bold text-white">Impressos e Papelaria</h3>
                </div>
              </div>

              {/* Item 3 */}
              <div className="md:col-span-4 group relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 h-[280px]">
                <img 
                  src="https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=800&auto=format&fit=crop" 
                  alt="Detalhes e Acabamentos" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-xs font-mono text-pink-400 uppercase tracking-wider block mb-1">Acabamento</span>
                  <h3 className="text-lg font-bold text-white">Precisão em Detalhes</h3>
                </div>
              </div>

              {/* Item 4 */}
              <div className="md:col-span-8 group relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 h-[280px]">
                <img 
                  src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop" 
                  alt="Criação e Design" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div>
                    <span className="text-xs font-mono text-[#ff007f] uppercase tracking-wider block mb-1">Planejamento</span>
                    <h3 className="text-xl font-bold text-white">Do Conceito à Execução</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Caminho para o Orçamento */}
        <section className="py-24 bg-zinc-950/80 border-t border-zinc-900 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-16">
              <span className="text-xs font-mono tracking-widest text-[#ff007f] uppercase block mb-3">
                03 — Como Funciona a Proposta
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
                Caminho para o orçamento
              </h2>
              <p className="text-zinc-400 text-base">
                Um fluxo simples e direto pensado para facilitar o primeiro contato com novos clientes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-8 relative">
                <div className="text-4xl font-mono font-bold text-[#ff007f]/40 mb-6">01</div>
                <h3 className="text-xl font-bold text-white mb-2">Conte sua ideia</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Compartilhe o que sua marca precisa comunicar, seja em placas, fachadas ou materiais gráficos.
                </p>
              </div>

              {/* Step 2 */}
              <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-8 relative">
                <div className="text-4xl font-mono font-bold text-yellow-400/40 mb-6">02</div>
                <h3 className="text-xl font-bold text-white mb-2">Converse sobre as possibilidades</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Discuta formatos, materiais e acabamentos adequados para o seu projeto e orçamento.
                </p>
              </div>

              {/* Step 3 */}
              <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-8 relative">
                <div className="text-4xl font-mono font-bold text-pink-400/40 mb-6">03</div>
                <h3 className="text-xl font-bold text-white mb-2">Receba uma proposta</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Avalie a proposta comercial personalizada para dar início à produção com total clareza.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Contato */}
        <section id="contato" className="py-28 relative overflow-hidden bg-gradient-to-b from-zinc-950 to-zinc-900">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ff007f]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-[#ff007f] mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Contato Demonstrativo</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
              Vamos tirar sua ideia do papel<span className="text-yellow-400">?</span>
            </h2>

            <p className="text-lg text-zinc-300 max-w-xl mx-auto mb-12 leading-relaxed">
              Converse com a equipe da iCard sobre o que você precisa criar.
            </p>

            <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-6 rounded-3xl bg-zinc-900/90 border border-zinc-800 shadow-2xl backdrop-blur-md mb-10">
              <div className="flex items-center gap-3 text-zinc-300 text-sm">
                <MapPin className="w-5 h-5 text-[#ff007f]" />
                <span>Rio Azul, Paraná</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-zinc-800" />
              <div className="flex items-center gap-3 text-zinc-300 text-sm">
                <Phone className="w-5 h-5 text-yellow-400" />
                <span className="font-mono">(42) 99929-0985</span>
              </div>
            </div>

            <div>
              <button
                onClick={() => openDemoModal(
                  'Contato via WhatsApp',
                  'Demonstração: o contato será ativado após a confirmação dos dados com a empresa.'
                )}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold text-base transition-all shadow-xl shadow-emerald-500/20 inline-flex items-center gap-3 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5" />
                Conversar pelo WhatsApp
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Rodapé */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-16 text-zinc-400 text-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-900">
            {/* Brand column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-mono font-bold text-[#ff007f] text-sm">
                  iCard
                </div>
                <div>
                  <span className="text-[10px] tracking-widest uppercase text-zinc-500 font-medium block">
                    Gráfica e Comunicação Visual
                  </span>
                </div>
              </div>
              <p className="text-xs text-zinc-500 max-w-sm leading-relaxed">
                Rio Azul, Paraná. Soluções criativas em comunicação visual e impressos de alta qualidade.
              </p>
            </div>

            {/* Links column */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-300">Navegação</h4>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => scrollToSection('inicio')} className="hover:text-[#ff007f] transition-colors cursor-pointer">Início</button></li>
                <li><button onClick={() => scrollToSection('solucoes')} className="hover:text-[#ff007f] transition-colors cursor-pointer">Soluções</button></li>
                <li><button onClick={() => scrollToSection('projetos')} className="hover:text-[#ff007f] transition-colors cursor-pointer">Projetos</button></li>
                <li><button onClick={() => scrollToSection('contato')} className="hover:text-[#ff007f] transition-colors cursor-pointer">Contato</button></li>
              </ul>
            </div>

            {/* Location & Notice column */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-300">Localização</h4>
              <p className="text-xs text-zinc-500">Rio Azul, Paraná</p>
              <div className="pt-2">
                <span className="inline-block px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-[#ff007f]">
                  Protótipo Comercial
                </span>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-600 gap-4">
            <div>
              © {new Date().getFullYear()} iCard. Todos os direitos reservados.
            </div>
            <div className="text-center sm:text-right">
              Protótipo de apresentação. Informações e imagens sujeitas à confirmação.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
