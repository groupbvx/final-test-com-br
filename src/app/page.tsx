import Hero from '@/components/Hero'
import ArticleCard from '@/components/ArticleCard'
import ServiceCard from '@/components/ServiceCard'
import NewsletterForm from '@/components/NewsletterForm'
import IMCCalculator from '@/components/IMCCalculator'
import { Stethoscope, Heart, Brain, Apple, Baby, Dumbbell } from 'lucide-react'

// Dados de serviços
const services = [
  {
    title: 'Clínica Geral',
    description: 'Atendimento completo para cuidar da sua saúde de forma integral.',
    icon: Stethoscope,
    href: '/servicos',
    color: 'primary' as const,
    features: ['Consultas presenciais', 'Telemedicina', 'Check-up completo'],
  },
  {
    title: 'Cardiologia',
    description: 'Cuidados especializados para a saúde do seu coração.',
    icon: Heart,
    href: '/servicos',
    color: 'accent' as const,
    features: ['Exames cardíacos', 'Prevenção', 'Acompanhamento'],
  },
  {
    title: 'Nutrição',
    description: 'Alimentação saudável e personalizada para seu bem-estar.',
    icon: Apple,
    href: '/servicos',
    color: 'secondary' as const,
    features: ['Plano alimentar', 'Reeducação', 'Suplementação'],
  },
]

// Dados de artigos em destaque (serão carregados da API em produção)
const featuredArticles = [
  {
    title: 'Como Fortalecer o Sistema Imunológico Naturalmente',
    excerpt: 'Descubra hábitos simples e alimentos que podem ajudar a fortalecer suas defesas naturais e manter a saúde em dia.',
    slug: 'como-fortalecer-sistema-imunologico',
    category: 'Prevenção',
    categorySlug: 'prevencao',
    date: '15/01/2025',
    readTime: '8 min',
    featured: true,
  },
  {
    title: 'Dicas para Melhorar a Qualidade do Sono',
    excerpt: 'O sono é essencial para a saúde. Conheça técnicas e mudanças de hábitos para dormir melhor.',
    slug: 'dicas-melhorar-qualidade-sono',
    category: 'Bem-estar',
    categorySlug: 'bem-estar',
    date: '12/01/2025',
    readTime: '6 min',
  },
  {
    title: 'Alimentação Saudável: Guia Completo para Iniciantes',
    excerpt: 'Um guia prático para começar a se alimentar de forma mais saudável sem complicação.',
    slug: 'alimentacao-saudavel-guia-iniciantes',
    category: 'Nutrição',
    categorySlug: 'nutricao',
    date: '10/01/2025',
    readTime: '10 min',
  },
  {
    title: 'Exercícios em Casa: Rotina de 15 Minutos',
    excerpt: 'Não tem tempo para academia? Veja uma rotina eficiente de exercícios que você pode fazer em casa.',
    slug: 'exercicios-casa-rotina-15-minutos',
    category: 'Fitness',
    categorySlug: 'fitness',
    date: '08/01/2025',
    readTime: '5 min',
  },
]

// Categorias de saúde
const categories = [
  { name: 'Saúde Mental', icon: Brain, count: 45 },
  { name: 'Nutrição', icon: Apple, count: 62 },
  { name: 'Cardiologia', icon: Heart, count: 38 },
  { name: 'Pediatria', icon: Baby, count: 27 },
  { name: 'Fitness', icon: Dumbbell, count: 51 },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Nossos Serviços</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Oferecemos uma gama completa de serviços de saúde para cuidar de você e sua família.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={service.icon}
                href={service.href}
                color={service.color}
                features={service.features}
              />
            ))}
          </div>
        </div>
      </section>

      {/* IMC Calculator */}
      <IMCCalculator />

      {/* Articles Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <h2 className="section-title">Artigos em Destaque</h2>
              <p className="section-subtitle mb-0">
                Conteúdo atualizado sobre saúde e bem-estar.
              </p>
            </div>
            <a href="/artigos" className="btn-outline mt-4 md:mt-0">
              Ver todos os artigos
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArticles.map((article, index) => (
              <ArticleCard
                key={article.slug}
                title={article.title}
                excerpt={article.excerpt}
                slug={article.slug}
                category={article.category}
                categorySlug={article.categorySlug}
                date={article.date}
                readTime={article.readTime}
                featured={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gradient-to-b from-primary-50 to-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Explore por Categoria</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Encontre informações específicas sobre diferentes áreas da saúde.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category) => (
              <a
                key={category.name}
                href={`/artigos/${category.name.toLowerCase().replace(' ', '-')}`}
                className="card p-6 text-center hover:border-primary border-2 border-transparent transition-all group"
              >
                <category.icon className="w-12 h-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-text mb-1">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} artigos</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <NewsletterForm />

      {/* Trust Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-text mb-8">
              Informações Confiáveis para sua Saúde
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="flex items-center gap-2">
                <Stethoscope className="w-8 h-8" />
                <span className="font-semibold">Revisado por Médicos</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-8 h-8" />
                <span className="font-semibold">Conteúdo Atualizado</span>
              </div>
              <div className="flex items-center gap-2">
                <Brain className="w-8 h-8" />
                <span className="font-semibold">Base Científica</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
