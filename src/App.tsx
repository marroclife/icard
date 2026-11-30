/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  MapPin,
  Layers,
  Printer,
  SlidersHorizontal
} from 'lucide-react';

const applicationExamples = [
  {
    title: 'Fachadas e sinalização',
    description: 'Placa externa e adesivo de vitrine para identificar um ponto comercial.',
    alt: 'Ilustração de uma fachada com placa e vitrine em preto e magenta.',
  },
  {
    title: 'Impressos comerciais',
    description: 'Folder e cartões com a mesma identidade visual.',
    alt: 'Ilustração de um folder aberto e pilhas de cartões impressos.',
  },
  {
    title: 'Personalização e acabamento',
    description: 'Aplicação de vinil recortado e combinação de superfícies.',
    alt: 'Ilustração de uma mão destacando a proteção de uma peça de vinil.',
  },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-surface text-zinc-100 font-sans selection:bg-brand/30 selection:text-pink-200 antialiased">
      {/* Top Banner Disclaimer */}
      <aside aria-label="Aviso sobre o protótipo" className="bg-zinc-900 border-b border-zinc-800 text-xs py-2 px-4 text-center text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          Proposta de site para a iCard. Serviços e canais de atendimento em validação.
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
            <button onClick={() => scrollToSection('projetos')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Aplicações</button>
            <button onClick={() => scrollToSection('contato')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Contato</button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => scrollToSection('contato')}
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
                Aplicações
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="text-left min-h-11 py-2 text-zinc-300 hover:text-brand transition-colors"
              >
                Contato
              </button>
              <div className="pt-2">
                <button
                  onClick={() => scrollToSection('contato')}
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
              <p>Gráfica e comunicação visual em Rio Azul, PR, da fachada aos impressos.</p>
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
            <div className="max-w-2xl mb-10">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4">
                Da fachada ao material impresso
              </h2>
              <p className="text-zinc-400 text-base">
                Veja possibilidades para apresentar sua marca na rua, no ponto de venda e nos materiais do dia a dia.
              </p>
            </div>

            <div className="service-list">
              {/* Card 1 */}
              <div className="service-row">
                <div>
                  <h3 className="service-title"><Layers aria-hidden="true" />Comunicação visual</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Placas, letras e elementos de sinalização para destacar fachadas e orientar visitantes.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-sm text-zinc-400">
                  <span>Exemplos: placas e letreiros</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="service-row">
                <div>
                  <h3 className="service-title"><Printer aria-hidden="true" />Soluções gráficas</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Materiais impressos para apresentar seu negócio, seus produtos ou uma campanha.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-sm text-zinc-400">
                  <span>Exemplos: cartões e folders</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="service-row">
                <div>
                  <h3 className="service-title"><SlidersHorizontal aria-hidden="true" />Personalização e acabamento</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Escolha de formatos e acabamentos de acordo com o uso da peça.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-sm text-zinc-400">
                  <span>Exemplos: recortes e texturas</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section id="projetos" className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-semibold text-white mb-3">Exemplos de aplicação</h2>
            <p className="text-zinc-300 mb-8">Ilustrações conceituais para a apresentação. O portfólio será incluído após a aprovação das fotos.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
              {applicationExamples.map(({ title, description, alt }, index) => (
                <figure key={title} className="gallery-card">
                  <div className="example-image">
                    <img
                      src="/assets/icard/exemplos-de-aplicacao.png"
                      alt={alt}
                      width={2172}
                      height={724}
                      loading="lazy"
                      decoding="async"
                      style={{ insetInlineStart: `-${index * 100}%` }}
                    />
                  </div>
                  <figcaption>
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <p className="mt-2 text-zinc-400">{description}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Caminho para o Orçamento */}
        <section className="py-24 bg-zinc-950/80 border-t border-zinc-900 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4">
                Como preparar seu orçamento
              </h2>
              <p className="text-zinc-400 text-base">
                Reúna as informações do seu projeto para orientar a primeira conversa.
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
        <section id="contato" className="py-16 sm:py-24 relative overflow-hidden bg-gradient-to-b from-zinc-950 to-zinc-900">

          <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
            <h2 className="font-extrabold text-white mb-5">Vamos tirar sua ideia do papel?</h2>
            <p className="text-lg text-zinc-300 max-w-xl mx-auto mb-6">
              Tenha em mãos o tipo de peça, as medidas aproximadas e o prazo desejado.
              O WhatsApp de orçamento será exibido aqui após a confirmação da empresa.
            </p>
            <p className="inline-flex items-center gap-2 text-zinc-300">
              <MapPin aria-hidden="true" className="w-5 h-5 text-brand" />
              Rio Azul, Paraná
            </p>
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
                Gráfica e comunicação visual em Rio Azul, Paraná.
              </p>
            </div>

            {/* Links column */}
            <div className="md:col-span-4 space-y-3">
              <h2 className="text-sm text-zinc-300">Navegação</h2>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => scrollToSection('inicio')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Início</button></li>
                <li><button onClick={() => scrollToSection('solucoes')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Soluções</button></li>
                <li><button onClick={() => scrollToSection('projetos')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Aplicações</button></li>
                <li><button onClick={() => scrollToSection('contato')} className="min-h-11 hover:text-brand transition-colors cursor-pointer">Contato</button></li>
              </ul>
            </div>

            {/* Location & Notice column */}
            <div className="md:col-span-3 space-y-3">
              <h2 className="text-sm text-zinc-300">Localização</h2>
              <p className="text-xs text-zinc-400">Rio Azul, Paraná</p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-4">
            <div>
              © {new Date().getFullYear()} iCard. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

