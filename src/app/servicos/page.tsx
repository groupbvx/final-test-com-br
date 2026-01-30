import { Metadata } from 'next'
import Link from 'next/link'
import ServiceCard from '@/components/ServiceCard'
import NewsletterForm from '@/components/NewsletterForm'
import { 
  Stethoscope, 
  Heart, 
  Brain, 
  Apple, 
  Baby, 
  Dumbbell, 
  Eye, 
  Bone,
  Phone,
  Calendar,
  CheckCircle
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Serviços de Saúde | Saúde Vital - Seu Portal de Saúde',
  description: 'Conheça nossos serviços de saúde: consultas médicas, especialidades, telemedicina e muito mais. Agende sua consulta.',
}

const services = [
  {
    title: 'Clínica Geral',
    description: 'Atendimento completo para diagnóstico e tratamento de diversas condições de saúde.',
    icon: Stethoscope,
    color: 'primary' as const,
    features: ['Consultas presenciais', 'Telemedicina 24h', 'Check-up completo', 'Atestados médicos'],
  },
  {
    title: 'Cardiologia',
    description: 'Cuidados especializados para a saúde do seu coração com equipamentos modernos.',
    icon: Heart,
    color: 'accent' as const,
    features: ['Eletrocardiograma', 'Ecocardiograma', 'Holter 24h', 'Teste ergométrico'],
  },
  {
    title: 'Nutrição',
    description: 'Planos alimentares personalizados para atingir seus objetivos de saúde.',
    icon: Apple,
    color: 'secondary' as const,
    features: ['Avaliação nutricional', 'Dietas personalizadas', 'Reeducação alimentar', 'Acompanhamento mensal'],
  },
  {
    title: 'Psicologia',
    description: 'Cuidado com a saúde mental através de terapias e acompanhamento profissional.',
    icon: Brain,
    color: 'primary' as const,
    features: ['Terapia individual', 'Terapia de casal', 'Psicologia infantil', 'Sessões online'],
  },
  {
    title: 'Pediatria',
    description: 'Atendimento especializado para cuidar da saúde de bebês e crianças.',
    icon: Baby,
    color: 'accent' as const,
    features: ['Puericultura', 'Vacinação', 'Acompanhamento de crescimento', 'Orientação aos pais'],
  },
  {
    title: 'Educação Física',
    description: 'Programas de exercícios personalizados para todas as idades e condições.',
    icon: Dumbbell,
    color: 'secondary' as const,
    features: ['Avaliação física', 'Treinos personalizados', 'Reabilitação', 'Grupos especiais'],
  },
  {
    title: 'Oftalmologia',
    description: 'Cuidados completos para a saúde dos seus olhos e visão.',
    icon: Eye,
    color: 'primary' as const,
    features: ['Exame de vista', 'Fundo de olho', 'Pressão ocular', 'Receita de óculos'],
  },
  {
    title: 'Ortopedia',
    description: 'Tratamento de problemas musculoesqueléticos e reabilitação.',
    icon: Bone,
    color: 'accent' as const,
    features: ['Consultas', 'Fisioterapia', 'Raio-X', 'Cirurgias ortopédicas'],
  },
]

const benefits = [
  'Profissionais qualificados e experientes',
  'Equipamentos modernos e tecnologia de ponta',
  'Atendimento humanizado e personalizado',
  'Ambiente confortável e acolhedor',
  'Telemedicina disponível 24 horas',
  'Preços acessíveis e condições especiais',
]

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-50 to-secondary-50 py-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
              Nossos Serviços
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Oferecemos uma ampla gama de serviços de saúde para cuidar de você 
              e sua família com excelência e carinho.
            </p>
            <Link href="/contato" className="btn-primary">
              Agende uma Consulta
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={service.icon}
                href="/contato"
                color={service.color}
                features={service.features}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-b from-primary-50 to-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title">Por que escolher a Saúde Vital?</h2>
              <p className="section-subtitle">
                Somos referência em qualidade e cuidado com a saúde. Conheça nossos diferenciais:
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-text mb-6">Agende sua consulta</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-primary/10 rounded-lg">
                  <Phone className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-sm text-gray-600">Ligue agora</p>
                    <p className="text-xl font-bold text-text">0800-123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-secondary/10 rounded-lg">
                  <Calendar className="w-8 h-8 text-secondary" />
                  <div>
                    <p className="text-sm text-gray-600">Agende online</p>
                    <Link href="/contato" className="text-xl font-bold text-secondary hover:text-secondary-600">
                      Clique aqui
                    </Link>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Atendimento de segunda a sexta, das 8h às 18h.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="container-custom text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto para cuidar da sua saúde?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Nossa equipe está preparada para oferecer o melhor atendimento. 
            Agende sua consulta e comece sua jornada de bem-estar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contato" className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Agendar Consulta
            </Link>
            <a href="tel:0800-123-4567" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Ligar Agora
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterForm />
    </>
  )
}
