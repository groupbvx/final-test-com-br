import Link from 'next/link'
import { Heart, Shield, Clock, Award } from 'lucide-react'

const features = [
  {
    icon: Heart,
    title: 'Saúde Integral',
    description: 'Cuidamos de você por completo',
  },
  {
    icon: Shield,
    title: 'Informação Confiável',
    description: 'Conteúdo revisado por profissionais',
  },
  {
    icon: Clock,
    title: '24/7 Disponível',
    description: 'Acesso a qualquer momento',
  },
  {
    icon: Award,
    title: 'Qualidade Garantida',
    description: 'Comprometidos com excelência',
  },
]

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-background to-secondary-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full filter blur-3xl" />
      </div>

      <div className="container-custom relative py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-fade-in">
            <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Seu Portal de Saúde e Bem-Estar
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text mb-6 leading-tight">
              Cuide da Sua{' '}
              <span className="text-gradient">Saúde</span>{' '}
              com Quem Entende
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl lg:max-w-none">
              Encontre informações confiáveis, dicas de especialistas e ferramentas 
              práticas para uma vida mais saudável. Sua saúde merece atenção especial.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/artigos" className="btn-primary text-lg px-8 py-4">
                Cuide da Sua Saúde Agora
              </Link>
              <Link href="/servicos" className="btn-outline text-lg px-8 py-4">
                Nossos Serviços
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold text-primary">500+</p>
                <p className="text-sm text-gray-600">Artigos Publicados</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold text-primary">50k+</p>
                <p className="text-sm text-gray-600">Leitores Mensais</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold text-primary">20+</p>
                <p className="text-sm text-gray-600">Especialistas</p>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="hidden lg:block relative">
            <div className="relative w-full h-[500px] bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Heart className="w-32 h-32 text-primary mx-auto mb-4" strokeWidth={1.5} />
                  <p className="text-2xl font-bold text-text">Saúde em Primeiro Lugar</p>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-10 left-10 bg-white p-4 rounded-xl shadow-lg animate-bounce">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <div className="absolute bottom-10 right-10 bg-white p-4 rounded-xl shadow-lg animate-pulse">
                <Award className="w-8 h-8 text-secondary" />
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <feature.icon className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-semibold text-text mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
