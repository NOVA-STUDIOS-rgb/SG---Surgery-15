"use client"

import type React from "react"

import { useState } from "react"
import {
  PhoneCall,
  Calendar,
  MapPin,
  Menu,
  X,
  BadgeCheck,
  Instagram,
  Facebook,
  Youtube,
  Mail,
  Clock,
  MessageCircle,
  ChevronDown,
  Users,
  Award,
  Sparkles,
} from "lucide-react"

const CONFIG = {
  brand: {
    name: "Oral Surgery",
    tagline: "Excelência em Odontologia",
    logoText: "Oral Surgery",
    logoUrl: "/logo.png",
  },
  colors: { primary: "#61B8B0", secondary: "#000000", dark: "#61B8B0", light: "#fff" },
  contacts: {
    phone: "(00) 00000-0000",
    whatsapp: "5500000000000",
    email: "contato@contato.com.br",
    address: "Rua Exemplo, 123 - Bairro, Cidade/UF",
    mapsUrl: "https://maps.google.com/?q=Dentare",
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
  },
  hero: {
    headline: "Valorizando seu sorriso.",
    sub: "Tratamentos modernos, atendimento humano e resultados duradouros.",
    cta1: "Agendar consulta",
    cta2: "Falar no WhatsApp",
    image: "https://images.unsplash.com/photo-1629904853904-0e1d8d1d7d35?q=80&w=1600&auto=format&fit=crop",
  },
  services: [
    { title: "Endodontia", desc: "Cuidando da saúde do seu dente por dentro." },
    { title: "Ortodontia", desc: "Sorrisos alinhados, confiança renovada." },
    { title: "Implantodontia", desc: "Reconstrua seu sorriso com segurança." },
    { title: "Harmonização Facial", desc: "Beleza em equilíbrio." },
  ],
}

export default function DentareLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Este é um formulário demonstrativo. Em produção, os dados seriam enviados ao servidor.")
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="text-2xl md:text-3xl font-bold" style={{ color: CONFIG.colors.primary }}>
                {CONFIG.brand.logoText}
              </div>
              <div className="hidden sm:block text-xs text-gray-600 border-l pl-2 ml-2">{CONFIG.brand.tagline}</div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#servicos" className="text-gray-700 hover:text-green-700 transition-colors">
                Serviços
              </a>
              <a href="#sobre" className="text-gray-700 hover:text-green-700 transition-colors">
                Sobre
              </a>
              <a href="#contato" className="text-gray-700 hover:text-green-700 transition-colors">
                Contato
              </a>
              <a href="#localizacao" className="text-gray-700 hover:text-green-700 transition-colors">
                Localização
              </a>
              <a
                href={`tel:${CONFIG.contacts.phone}`}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-white transition-all hover:scale-105"
                style={{ backgroundColor: CONFIG.colors.primary }}
                aria-label="Ligar para a clínica"
              >
                <PhoneCall className="w-4 h-4" />
                <span className="font-medium">Ligar</span>
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 border-t">
              <div className="flex flex-col gap-4">
                <a
                  href="#servicos"
                  className="text-gray-700 hover:text-green-700 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Serviços
                </a>
                <a
                  href="#sobre"
                  className="text-gray-700 hover:text-green-700 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sobre
                </a>
                <a
                  href="#contato"
                  className="text-gray-700 hover:text-green-700 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contato
                </a>
                <a
                  href="#localizacao"
                  className="text-gray-700 hover:text-green-700 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Localização
                </a>
                <a
                  href={`tel:${CONFIG.contacts.phone}`}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-white transition-all"
                  style={{ backgroundColor: CONFIG.colors.primary }}
                  aria-label="Ligar para a clínica"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span className="font-medium">Ligar</span>
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 md:pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${CONFIG.hero.image})`,
            opacity: 0.25,
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img
                src={CONFIG.brand.logoUrl || "/placeholder.svg"}
                alt={`${CONFIG.brand.name} Logo`}
                className="w-64 h-64 object-contain md:w-96 md:h-96"
              />
            </div>

            {/* Text Content */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance" style={{ color: CONFIG.colors.dark }}>
                {CONFIG.hero.headline}
              </h1>
              <p className="text-lg md:text-xl text-gray-700 mb-8 text-pretty leading-relaxed">{CONFIG.hero.sub}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a
                  href="#contato"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-white font-medium transition-all hover:scale-105 shadow-lg"
                  style={{ backgroundColor: CONFIG.colors.primary }}
                >
                  <Calendar className="w-5 h-5" />
                  {CONFIG.hero.cta1}
                </a>
                <a
                  href={`https://wa.me/${CONFIG.contacts.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-medium transition-all hover:scale-105 border-2"
                  style={{
                    borderColor: CONFIG.colors.primary,
                    color: CONFIG.colors.primary,
                  }}
                >
                  <MessageCircle className="w-5 h-5" />
                  {CONFIG.hero.cta2}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-12 md:py-16" style={{ backgroundColor: CONFIG.colors.light }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm text-center">
              <Award className="w-12 h-12 mx-auto mb-4" style={{ color: CONFIG.colors.primary }} />
              <div className="text-3xl font-bold mb-2" style={{ color: CONFIG.colors.dark }}>
                +10 anos
              </div>
              <p className="text-gray-600">De experiência e dedicação</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm text-center">
              <Users className="w-12 h-12 mx-auto mb-4" style={{ color: CONFIG.colors.primary }} />
              <div className="text-3xl font-bold mb-2" style={{ color: CONFIG.colors.dark }}>
                +2k sorrisos
              </div>
              <p className="text-gray-600">Transformados com carinho</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm text-center">
              <Sparkles className="w-12 h-12 mx-auto mb-4" style={{ color: CONFIG.colors.primary }} />
              <div className="text-3xl font-bold mb-2" style={{ color: CONFIG.colors.dark }}>
                Tecnologia moderna
              </div>
              <p className="text-gray-600">Equipamentos de última geração</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicos" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance" style={{ color: CONFIG.colors.dark }}>
              Nossos Serviços
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
              Oferecemos uma gama completa de tratamentos odontológicos para cuidar do seu sorriso
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONFIG.services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <BadgeCheck className="w-10 h-10 mb-4" style={{ color: CONFIG.colors.primary }} />
                <h3 className="text-xl font-bold mb-3" style={{ color: CONFIG.colors.dark }}>
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="sobre" className="py-16 md:py-24" style={{ backgroundColor: CONFIG.colors.light }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/images/design-mode/WhatsApp%20Image%202025-10-14%20at%2022.21.25.jpeg"
                alt="Equipe Dentare"
                className="rounded-2xl shadow-lg w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance" style={{ color: CONFIG.colors.dark }}>
                Nosso trabalho
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed text-pretty">
                Na clínica Oral Surgery, acreditamos que cada sorriso conta uma história única.
                Nossa missão é oferecer cuidados especializados em Endodontia, Ortodontia, Implantodontia e Harmonização Facial, combinando técnicas modernas com um atendimento acolhedor e humanizado — para que você sorria com confiança, beleza e saúde.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <ChevronDown className="w-6 h-6 flex-shrink-0 rotate-180" style={{ color: CONFIG.colors.primary }} />
                  <span className="text-gray-700 leading-relaxed">
                    <strong>Equipe especializada</strong> com anos de experiência e formação continuada
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronDown className="w-6 h-6 flex-shrink-0 rotate-180" style={{ color: CONFIG.colors.primary }} />
                  <span className="text-gray-700 leading-relaxed">
                    <strong>Tecnologia moderna</strong> para diagnósticos precisos e tratamentos eficazes
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronDown className="w-6 h-6 flex-shrink-0 rotate-180" style={{ color: CONFIG.colors.primary }} />
                  <span className="text-gray-700 leading-relaxed">
                    <strong>Ambiente acolhedor</strong> pensado para seu conforto e tranquilidade
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronDown className="w-6 h-6 flex-shrink-0 rotate-180" style={{ color: CONFIG.colors.primary }} />
                  <span className="text-gray-700 leading-relaxed">
                    <strong>Atendimento personalizado</strong> focado nas suas necessidades individuais
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA/Contact */}
      <section id="contato" className="py-16 md:py-24 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${CONFIG.colors.primary}15, ${CONFIG.colors.secondary}10)`,
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance" style={{ color: CONFIG.colors.dark }}>
              Entre em Contato
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
              Estamos prontos para cuidar do seu sorriso. Agende sua consulta hoje mesmo!
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h3 className="text-2xl font-bold mb-6" style={{ color: CONFIG.colors.dark }}>
                  Fale Conosco
                </h3>
                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <PhoneCall className="w-6 h-6 flex-shrink-0" style={{ color: CONFIG.colors.primary }} />
                    <div>
                      <div className="font-medium text-gray-900">Telefone</div>
                      <a href={`tel:${CONFIG.contacts.phone}`} className="text-gray-600 hover:text-green-700">
                        {CONFIG.contacts.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 flex-shrink-0" style={{ color: CONFIG.colors.primary }} />
                    <div>
                      <div className="font-medium text-gray-900">E-mail</div>
                      <a href={`mailto:${CONFIG.contacts.email}`} className="text-gray-600 hover:text-green-700">
                        {CONFIG.contacts.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 flex-shrink-0" style={{ color: CONFIG.colors.primary }} />
                    <div>
                      <div className="font-medium text-gray-900">Horário de Atendimento</div>
                      <div className="text-gray-600">
                        Segunda a Sexta: 8h às 18h
                        <br />
                        Sábado: 8h às 12h
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={`https://wa.me/${CONFIG.contacts.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-white font-medium transition-all hover:scale-105 shadow-md"
                    style={{ backgroundColor: CONFIG.colors.primary }}
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                  <a
                    href={`tel:${CONFIG.contacts.phone}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all hover:scale-105 border-2"
                    style={{
                      borderColor: CONFIG.colors.primary,
                      color: CONFIG.colors.primary,
                    }}
                  >
                    <PhoneCall className="w-5 h-5" />
                    Ligar Agora
                  </a>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h3 className="text-2xl font-bold mb-6" style={{ color: CONFIG.colors.dark }}>
                  Envie uma Mensagem
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nome completo
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="Seu nome"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="(00) 00000-0000"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Mensagem
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                      placeholder="Como podemos ajudar?"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 rounded-2xl text-white font-medium transition-all hover:scale-105 shadow-md"
                    style={{ backgroundColor: CONFIG.colors.primary }}
                  >
                    Enviar Mensagem
                  </button>
                  <p className="text-xs text-gray-500 text-center">
                    * Este é um formulário demonstrativo. Em produção, os dados seriam enviados ao servidor.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="localizacao" className="py-16 md:py-24" style={{ backgroundColor: CONFIG.colors.light }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance" style={{ color: CONFIG.colors.dark }}>
              Nossa Localização
            </h2>
            <p className="text-lg text-gray-600 flex items-center justify-center gap-2">
              <MapPin className="w-5 h-5" style={{ color: CONFIG.colors.primary }} />
              {CONFIG.contacts.address}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.google.com/maps?q=${encodeURIComponent(CONFIG.contacts.address)}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da Dentare"
              />
            </div>
            <div className="p-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: CONFIG.colors.dark }}>
                    Siga-nos nas redes sociais
                  </h3>
                  <div className="flex gap-4">
                    <a
                      href={CONFIG.contacts.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-lg hover:bg-gray-100 transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-6 h-6" style={{ color: CONFIG.colors.primary }} />
                    </a>
                    <a
                      href={CONFIG.contacts.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-lg hover:bg-gray-100 transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-6 h-6" style={{ color: CONFIG.colors.primary }} />
                    </a>
                    <a
                      href={CONFIG.contacts.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-lg hover:bg-gray-100 transition-colors"
                      aria-label="YouTube"
                    >
                      <Youtube className="w-6 h-6" style={{ color: CONFIG.colors.primary }} />
                    </a>
                  </div>
                </div>
                <a
                  href={CONFIG.contacts.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-medium transition-all hover:scale-105 shadow-md"
                  style={{ backgroundColor: CONFIG.colors.primary }}
                >
                  <MapPin className="w-5 h-5" />
                  Abrir no Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              © {new Date().getFullYear()} {CONFIG.brand.name} - {CONFIG.brand.tagline}
            </p>
            <p className="text-sm text-gray-500">CNPJ: 00.000.000/0000-00</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${CONFIG.contacts.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 p-4 rounded-full text-white shadow-2xl transition-all hover:scale-105 z-40"
        style={{ backgroundColor: CONFIG.colors.primary }}
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  )
}
