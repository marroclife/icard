/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Phone,
  MapPin,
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

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (modalInfo.isOpen) dialogRef.current?.showModal();
  }, [modalInfo.isOpen]);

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
    dialogRef.current?.close();
    setModalInfo({ isOpen: false, title: '', message: '' });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-surface text-zinc-100 font-sans selection:bg-brand/30 selection:text-pink-200 antialiased">
      {/* Demo Notification Modal */}
      {modalInfo.isOpen && (
        <dialog ref={dialogRef} onCancel={closeModal} aria-labelledby="demo-title" className="demo-dialog rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-100">
          <div className="p-6">

            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand">
                  <Info className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="demo-title" className="text-lg font-semibold text-white">{modalInfo.title}</h3>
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
                className="action action-primary"
              >
                Entendido
              </button>
            </div>
          </div>
        </dialog>
      )}

      {/* Top Banner Disclaimer */}
      <aside aria-label="Aviso sobre o protótipo" className="bg-zinc-900 border-b border-zinc-800 text-xs py-2 px-4 text-center text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          Protótipo de apresentação comercial - Desenvolvido para demonstração em Rio Azul, PR
        </span>
      </aside>

      {/* Header */}
      <header className={`sticky top-0 z-40 transition-colors duration-300 ${
        isScrolled ? 'bg-surface/90 border-b border-zinc-800/80 shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Brand */}
          <a href="#inicio" className="group flex items-center space-x-3 cursor-pointer">
            <div className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-inner relative overflow-hidden group-hover:border-brand/50 transition-colors">
              <span className="font-extrabold text-2xl tracking-tighter text-brand font-sans ">
                iCard
              </span>
            </div>
            <div>
              <span className="text-sm text-zinc-400 font-semibold block">
                Gráfica e Comunicação Visual
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav aria-label="Navegação principal" className="hidden md:flex items-center space-x-8 text-sm font-semibold text-zinc-300">
            <button onClick={() => scrollToSection('inicio')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Início</button>
            <button onClick={() => scrollToSection('solucoes')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Soluções</button>
            <button onClick={() => scrollToSection('projetos')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Projetos</button>
            <button onClick={() => scrollToSection('contato')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Contato</button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => openDemoModal(
                'Solicitar Orçamento',
                'Demonstração: este botão simula a solicitação de orçamento. O fluxo completo será habilitado após a confirmação dos dados e serviços oficiais com a iCard.'
              )}
              className="action action-secondary group"
            >
              <span className="relative flex items-center gap-2">
                Solicitar orçamento
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden min-h-11 min-w-11 p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-surface border-b border-zinc-800 py-6 px-6 shadow-2xl">
            <nav aria-label="Navegação móvel" className="flex flex-col space-y-4 text-base font-semibold">
              <button
                onClick={() => scrollToSection('inicio')}
                className="text-left min-h-11 py-2 text-zinc-300 hover:text-brand transition-colors"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('solucoes')}
                className="text-left min-h-11 py-2 text-zinc-300 hover:text-brand transition-colors"
              >
                Soluções
              </button>
              <button
                onClick={() => scrollToSection('projetos')}
                className="text-left min-h-11 py-2 text-zinc-300 hover:text-brand transition-colors"
              >
                Projetos
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="text-left min-h-11 py-2 text-zinc-300 hover:text-brand transition-colors"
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
                  className="action action-primary w-full"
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
        <section className="hero">
          <div className="max-w-7xl mx-auto px-6 hero-layout">
            <div className="hero-copy">
              <h1>Pensou? A gente resolve.</h1>
              <p>Gráfica e comunicação visual para transformar suas ideias em materiais que ganham presença.</p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => scrollToSection('contato')} className="action action-primary">
                  Solicitar orçamento
                </button>
                <button onClick={() => scrollToSection('solucoes')} className="action action-secondary">
                  Conhecer soluções
                </button>
              </div>
            </div>
            <figure className="hero-brand">
              <img src="/assets/aistudio/iCard_7eaa4f9e.png" alt="Recriação da marca iCard" />
              <figcaption>Recriação provisória da marca, baseada na fotografia da fachada.</figcaption>
            </figure>
          </div>
        </section>

        {/* 3. Seção de Soluções */}
        <section id="solucoes" className="py-24 bg-zinc-950/60 border-t border-zinc-900 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4">
                Soluções estruturadas para a sua marca
              </h2>
              <p className="text-zinc-400 text-base">
                Conheça as principais frentes onde transformamos projetos em realidade física com acabamento profissional.
              </p>
            </div>

            <div className="service-list">
              {/* Card 1 */}
              <div className="service-row">
                <div>
                  <h3 className="service-title"><Layers aria-hidden="true" />Comunicação visual</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Placas, letras e letreiros para dar presença à sua marca. Possibilidades para destacar marcas e ambientes.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-sm text-zinc-400">
                  <span>Placas & Letreiros</span>
                  <span className="text-brand">iCard</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="service-row">
                <div>
                  <h3 className="service-title"><Printer aria-hidden="true" />Soluções gráficas</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Materiais impressos para comunicar ideias, produtos e negócios. Formatos e aplicações sujeitos à confirmação.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-sm text-zinc-400">
                  <span>Impressão & Papel</span>
                  <span className="text-yellow-400">iCard</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="service-row">
                <div>
                  <h3 className="service-title"><SlidersHorizontal aria-hidden="true" />Personalização e acabamento</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Possibilidades para adaptar materiais às necessidades do seu projeto conforme as possibilidades a confirmar.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-sm text-zinc-400">
                  <span>Acabamentos</span>
                  <span className="text-pink-400">iCard</span>
                </div>
              </div>
            </div>

            {/* Disclaimer note */}
            <div className="mt-8 p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 flex items-center gap-3 text-xs text-zinc-400">
              <Info className="w-4 h-4 text-brand shrink-0" />
              <span>Áreas apresentadas para demonstração. Serviços específicos sujeitos à confirmação.</span>
            </div>
          </div>
        </section>

        {/* 4. Galeria Visual */}
        <section id="projetos" className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-2">
                  Uma ideia, muitas possibilidades.
                </h2>
                <p className="text-zinc-400 text-sm">
                  Imagens ilustrativas para apresentação do conceito.
                </p>
              </div>
              <div className="text-sm text-zinc-400 border border-zinc-800 px-4 py-2 rounded-xl bg-zinc-900/50">
                iCard em Rio Azul, Paraná
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <figure className="gallery-card">
                <img src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1200&auto=format&fit=crop" alt="Comunicação Visual e Letreiros" />
                <figcaption><h3 className="text-xl font-semibold">Letreiros e Sinalização de Impacto</h3></figcaption>
              </figure>
              <figure className="gallery-card">
                <img src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=800&auto=format&fit=crop" alt="Impressão Gráfica" />
                <figcaption><h3 className="text-xl font-semibold">Impressos e Papelaria</h3></figcaption>
              </figure>
              <figure className="gallery-card">
                <img src="https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=800&auto=format&fit=crop" alt="Detalhes e Acabamentos" />
                <figcaption><h3 className="text-xl font-semibold">Precisão em Detalhes</h3></figcaption>
              </figure>
              <figure className="gallery-card">
                <img src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop" alt="Criação e Design" />
                <figcaption><h3 className="text-xl font-semibold">Do Conceito à Execução</h3></figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 5. Caminho para o Orçamento */}
        <section className="py-24 bg-zinc-950/80 border-t border-zinc-900 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4">
                Caminho para o orçamento
              </h2>
              <p className="text-zinc-400 text-base">
                Um fluxo simples e direto pensado para facilitar o primeiro contato com novos clientes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-8 relative">
                <div className="text-4xl font-sans font-semibold text-brand mb-6">01</div>
                <h3 className="text-xl font-semibold text-white mb-2">Conte sua ideia</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Compartilhe o que sua marca precisa comunicar, seja em placas, fachadas ou materiais gráficos.
                </p>
              </div>

              {/* Step 2 */}
              <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-8 relative">
                <div className="text-4xl font-sans font-semibold text-yellow-400 mb-6">02</div>
                <h3 className="text-xl font-semibold text-white mb-2">Converse sobre as possibilidades</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Discuta formatos, materiais e acabamentos adequados para o seu projeto e orçamento.
                </p>
              </div>

              {/* Step 3 */}
              <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-8 relative">
                <div className="text-4xl font-sans font-semibold text-pink-400 mb-6">03</div>
                <h3 className="text-xl font-semibold text-white mb-2">Receba uma proposta</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Avalie a proposta comercial personalizada para dar início à produção com total clareza.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Contato */}
        <section id="contato" className="py-28 relative overflow-hidden bg-gradient-to-b from-zinc-950 to-zinc-900">

          <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-brand mb-6 shadow-sm">
              <span>Contato Demonstrativo</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
              Vamos tirar sua ideia do papel?
            </h2>

            <p className="text-lg text-zinc-300 max-w-xl mx-auto mb-12 leading-relaxed">
              Converse com a equipe da iCard sobre o que você precisa criar.
            </p>

            <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-6 rounded-3xl bg-zinc-900 border border-zinc-800 mb-10">
              <div className="flex items-center gap-3 text-zinc-300 text-sm">
                <MapPin className="w-5 h-5 text-brand" />
                <span>Rio Azul, Paraná</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-zinc-800" />
              <div className="flex items-center gap-3 text-zinc-300 text-sm">
                <Phone className="w-5 h-5 text-yellow-400" />
                <span className="font-sans">(42) 99929-0985</span>
              </div>
            </div>

            <div>
              <button
                onClick={() => openDemoModal(
                  'Contato via WhatsApp',
                  'Demonstração: o contato será ativado após a confirmação dos dados com a empresa.'
                )}
                className="action action-primary"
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
                <div className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-sans font-semibold text-brand text-sm">
                  iCard
                </div>
                <div>
                  <span className="text-sm text-zinc-400 font-semibold block">
                    Gráfica e Comunicação Visual
                  </span>
                </div>
              </div>
              <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
                Rio Azul, Paraná. Soluções criativas em comunicação visual e impressos de alta qualidade.
              </p>
            </div>

            {/* Links column */}
            <div className="md:col-span-4 space-y-3">
              <h2 className="text-sm text-zinc-300">Navegação</h2>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => scrollToSection('inicio')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Início</button></li>
                <li><button onClick={() => scrollToSection('solucoes')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Soluções</button></li>
                <li><button onClick={() => scrollToSection('projetos')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Projetos</button></li>
                <li><button onClick={() => scrollToSection('contato')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Contato</button></li>
              </ul>
            </div>

            {/* Location & Notice column */}
            <div className="md:col-span-3 space-y-3">
              <h2 className="text-sm text-zinc-300">Localização</h2>
              <p className="text-xs text-zinc-400">Rio Azul, Paraná</p>
              <div className="pt-2">
                <span className="inline-block px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-sans text-brand">
                  Protótipo Comercial
                </span>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-4">
            <div>
              c {new Date().getFullYear()} iCard. Todos os direitos reservados.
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

