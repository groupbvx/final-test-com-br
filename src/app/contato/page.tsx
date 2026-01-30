import { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import NewsletterForm from '@/components/NewsletterForm'
import { Mail, Phone, MapPin, Clock, MessageSquare, Send } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contato | Saúde Vital - Seu Portal de Saúde',
  description: 'Entre em contato com a equipe Saúde Vital. Estamos prontos para ajudar você com dúvidas, sugestões ou agendamentos.',
}

const contactInfo = [
  {
    icon: Phone,
    title: 'Telefone',
    content: '0800-123-4567',
    description: 'Ligação gratuita de todo Brasil',
    action: 'tel:0800-123-4567',
  },
  {
    icon: Mail,
    title: 'E-mail',
    content: 'contato@saudevital.com.br',
    description: 'Respondemos em até 24 horas',
    action: 'mailto:contato@saudevital.com.br',
  },
  {
    icon: MapPin,
    title: 'Endereço',
    content: 'Av. Paulista, 1000',
    description: 'São Paulo, SP - Brasil',
    action: '#mapa',
  },
  {
    icon: Clock,
    title: 'Horário',
    content: 'Seg a Sex: 8h às 18h',
    description: 'Sábado: 8h às 12h',
    action: null,
  },
]

const faqItems = [
  {
    question: 'Como posso agendar uma consulta?',
    answer: 'Você pode agendar uma consulta através do nosso formulário de contato, pelo telefone 0800-123-4567 ou enviando um e-mail para agendamento@saudevital.com.br.',
  },
  {
    question: 'Vocês atendem por convênio?',
    answer: 'Sim, trabalhamos com os principais convênios do mercado. Entre em contato para verificar se aceitamos o seu plano de saúde.',
  },
  {
    question: 'Oferecem atendimento por telemedicina?',
    answer: 'Sim! Oferecemos consultas por telemedicina para diversas especialidades. É uma forma prática e segura de cuidar da sua saúde.',
  },
  {
    question: 'Como posso enviar sugestões de conteúdo?',
    answer: 'Adoramos receber sugestões! Use o formulário de contato selecionando "Sugestão" no assunto ou envie um e-mail para redacao@saudevital.com.br.',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-50 to-secondary-50 py-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
              Entre em Contato
            </h1>
            <p className="text-xl text-gray-600">
              Estamos aqui para ajudar! Envie sua mensagem e responderemos o mais 
              breve possível.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 -mt-8">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info) => (
              <div key={info.title} className="card p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-text mb-1">{info.title}</h3>
                {info.action ? (
                  <a 
                    href={info.action} 
                    className="text-primary font-medium hover:text-primary-600 transition-colors block"
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-primary font-medium">{info.content}</p>
                )}
                <p className="text-sm text-gray-500 mt-1">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-12">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-text">Envie sua mensagem</h2>
              </div>
              <div className="card p-8">
                <ContactForm />
              </div>
            </div>

            {/* Map & Info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-text">Nossa localização</h2>
              </div>
              
              {/* Map Placeholder */}
              <div id="mapa" className="card overflow-hidden mb-6">
                <div className="h-64 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
                    <p className="text-gray-600">Av. Paulista, 1000</p>
                    <p className="text-gray-500 text-sm">São Paulo, SP</p>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="card p-6 bg-primary text-white">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Send className="w-5 h-5" />
                  Contato Rápido
                </h3>
                <p className="opacity-90 mb-4">
                  Precisa de uma resposta urgente? Ligue para nossa central de atendimento.
                </p>
                <a 
                  href="tel:0800-123-4567" 
                  className="bg-white text-primary px-6 py-3 rounded-lg font-semibold inline-block hover:bg-gray-100 transition-colors"
                >
                  0800-123-4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Perguntas Frequentes</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Encontre respostas para as dúvidas mais comuns.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <details 
                  key={index} 
                  className="card p-6 group"
                >
                  <summary className="font-semibold text-text cursor-pointer list-none flex justify-between items-center">
                    {item.question}
                    <span className="text-primary text-2xl group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-gray-600 mt-4 pt-4 border-t">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterForm />
    </>
  )
}
