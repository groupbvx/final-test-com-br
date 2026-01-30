import { Metadata } from 'next'
import Link from 'next/link'
import NewsletterForm from '@/components/NewsletterForm'
import { Heart, Target, Eye, Users, Award, Shield, Clock, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Sobre Nós | Saúde Vital - Seu Portal de Saúde',
  description: 'Conheça a história, missão e valores da Saúde Vital. Somos apaixonados por saúde e bem-estar.',
}

const values = [
  {
    icon: Heart,
    title: 'Cuidado',
    description: 'Tratamos cada pessoa com o carinho e atenção que ela merece.',
  },
  {
    icon: Shield,
    title: 'Confiança',
    description: 'Informações verificadas e revisadas por profissionais de saúde.',
  },
  {
    icon: Sparkles,
    title: 'Inovação',
    description: 'Buscamos sempre as melhores e mais atuais informações e tecnologias.',
  },
  {
    icon: Users,
    title: 'Comunidade',
    description: 'Construímos uma comunidade engajada em busca de qualidade de vida.',
  },
]

const team = [
  {
    name: 'Dra. Ana Silva',
    role: 'Diretora Médica',
    specialty: 'Clínica Geral',
    description: 'Mais de 20 anos de experiência em medicina preventiva.',
  },
  {
    name: 'Dr. Carlos Santos',
    role: 'Coordenador de Conteúdo',
    specialty: 'Cardiologia',
    description: 'Especialista em comunicação médica e educação em saúde.',
  },
  {
    name: 'Dra. Marina Costa',
    role: 'Nutricionista Chefe',
    specialty: 'Nutrição Clínica',
    description: 'Expert em alimentação saudável e funcional.',
  },
  {
    name: 'Dr. Pedro Oliveira',
    role: 'Psicólogo',
    specialty: 'Saúde Mental',
    description: 'Focado em bem-estar emocional e qualidade de vida.',
  },
]

const stats = [
  { number: '10+', label: 'Anos de experiência' },
  { number: '500+', label: 'Artigos publicados' },
  { number: '50k+', label: 'Leitores mensais' },
  { number: '20+', label: 'Especialistas' },
]

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-50 to-secondary-50 py-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
              Sobre o Saúde Vital
            </h1>
            <p className="text-xl text-gray-600">
              Somos apaixonados por saúde e acreditamos que informação de qualidade 
              pode transformar vidas.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title">Nossa História</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  O Saúde Vital nasceu em 2015 com uma missão clara: democratizar o acesso 
                  a informações de saúde confiáveis e de qualidade para todos os brasileiros.
                </p>
                <p>
                  Começamos como um pequeno blog e hoje somos referência em conteúdo de saúde, 
                  com uma equipe multidisciplinar de profissionais comprometidos em trazer 
                  as informações mais atuais e relevantes.
                </p>
                <p>
                  Acreditamos que conhecimento é poder, e quando se trata de saúde, estar 
                  bem informado pode fazer toda a diferença na prevenção de doenças e na 
                  manutenção do bem-estar.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 h-80 rounded-2xl flex items-center justify-center">
              <Heart className="w-32 h-32 text-primary" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card p-8">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-text mb-4">Nossa Missão</h3>
              <p className="text-gray-600">
                Promover saúde e bem-estar através de informações confiáveis, acessíveis 
                e de fácil compreensão, capacitando as pessoas a tomarem melhores decisões 
                sobre sua saúde.
              </p>
            </div>
            <div className="card p-8">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-text mb-4">Nossa Visão</h3>
              <p className="text-gray-600">
                Ser o portal de saúde mais confiável e completo do Brasil, contribuindo 
                para uma população mais saudável e consciente da importância da prevenção.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Nossos Valores</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Princípios que guiam cada decisão e cada conteúdo que produzimos.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-text mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</p>
                <p className="text-lg opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Nossa Equipe</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Profissionais qualificados e apaixonados por saúde.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="card p-6 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-text">{member.name}</h3>
                <p className="text-primary font-medium text-sm mb-1">{member.role}</p>
                <p className="text-gray-500 text-sm mb-3">{member.specialty}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <Award className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="section-title">Compromisso com a Qualidade</h2>
            <p className="text-gray-600 mb-8">
              Todo o conteúdo do Saúde Vital passa por rigoroso processo de revisão 
              por profissionais de saúde qualificados. Nosso compromisso é fornecer 
              informações precisas, atualizadas e embasadas em evidências científicas.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">Conteúdo Verificado</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">Atualizado Regularmente</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow">
                <Award className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">Revisão Médica</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container-custom text-center">
          <h2 className="section-title">Quer fazer parte da nossa comunidade?</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Junte-se a milhares de pessoas que cuidam da saúde com a gente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/artigos" className="btn-primary">
              Explorar Artigos
            </Link>
            <Link href="/contato" className="btn-outline">
              Entre em Contato
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterForm />
    </>
  )
}
