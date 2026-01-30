import { Metadata } from 'next'
import ArticleCard from '@/components/ArticleCard'
import NewsletterForm from '@/components/NewsletterForm'
import { Search, Filter, TrendingUp } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Artigos de Saúde | Saúde Vital - Seu Portal de Saúde',
  description: 'Artigos e dicas sobre saúde, bem-estar, nutrição, fitness e prevenção. Conteúdo revisado por profissionais de saúde.',
}

// Dados de artigos (serão carregados da API em produção)
const articles = [
  {
    title: 'Como Fortalecer o Sistema Imunológico Naturalmente',
    excerpt: 'Descubra hábitos simples e alimentos que podem ajudar a fortalecer suas defesas naturais e manter a saúde em dia.',
    slug: 'como-fortalecer-sistema-imunologico',
    category: 'Prevenção',
    categorySlug: 'prevencao',
    date: '15/01/2025',
    readTime: '8 min',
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
  {
    title: 'Sintomas de Ansiedade: Como Identificar e Tratar',
    excerpt: 'Aprenda a reconhecer os sinais de ansiedade e conheça opções de tratamento eficazes.',
    slug: 'sintomas-ansiedade-identificar-tratar',
    category: 'Saúde Mental',
    categorySlug: 'saude-mental',
    date: '05/01/2025',
    readTime: '7 min',
  },
  {
    title: 'Hipertensão: Causas, Sintomas e Prevenção',
    excerpt: 'Tudo o que você precisa saber sobre pressão alta e como manter seus níveis controlados.',
    slug: 'hipertensao-causas-sintomas-prevencao',
    category: 'Cardiologia',
    categorySlug: 'cardiologia',
    date: '03/01/2025',
    readTime: '9 min',
  },
  {
    title: 'Diabetes Tipo 2: Guia de Prevenção',
    excerpt: 'Mudanças no estilo de vida podem prevenir ou retardar o desenvolvimento do diabetes tipo 2.',
    slug: 'diabetes-tipo-2-guia-prevencao',
    category: 'Prevenção',
    categorySlug: 'prevencao',
    date: '01/01/2025',
    readTime: '8 min',
  },
  {
    title: 'Importância da Hidratação para a Saúde',
    excerpt: 'A água é essencial para o funcionamento do corpo. Saiba quanto beber e os benefícios.',
    slug: 'importancia-hidratacao-saude',
    category: 'Bem-estar',
    categorySlug: 'bem-estar',
    date: '28/12/2024',
    readTime: '5 min',
  },
]

const categories = [
  'Todas',
  'Prevenção',
  'Bem-estar',
  'Nutrição',
  'Fitness',
  'Saúde Mental',
  'Cardiologia',
]

const popularTags = [
  'imunidade',
  'sono',
  'alimentação',
  'exercícios',
  'ansiedade',
  'coração',
  'diabetes',
  'hidratação',
]

export default function ArticlesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-50 to-secondary-50 py-16">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
              Artigos de Saúde
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Conteúdo atualizado e revisado por profissionais para ajudar você 
              a cuidar da sua saúde.
            </p>
            
            {/* Search */}
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar artigos..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              {/* Categories */}
              <div className="card p-6 mb-6">
                <h3 className="font-semibold text-text mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5 text-primary" />
                  Categorias
                </h3>
                <ul className="space-y-2">
                  {categories.map((category) => (
                    <li key={category}>
                      <a
                        href={category === 'Todas' ? '/artigos' : `/artigos/${category.toLowerCase().replace(' ', '-')}`}
                        className="block py-2 px-3 rounded-lg text-gray-600 hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        {category}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Popular Tags */}
              <div className="card p-6 mb-6">
                <h3 className="font-semibold text-text mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Tags Populares
                </h3>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag) => (
                    <a
                      key={tag}
                      href={`/artigos?tag=${tag}`}
                      className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm hover:bg-primary hover:text-white transition-colors"
                    >
                      #{tag}
                    </a>
                  ))}
                </div>
              </div>

              {/* Newsletter CTA */}
              <div className="bg-primary text-white p-6 rounded-xl">
                <h3 className="font-semibold mb-2">Receba novidades</h3>
                <p className="text-sm opacity-90 mb-4">
                  Inscreva-se para receber os melhores artigos no seu email.
                </p>
                <a href="#newsletter" className="bg-white text-primary px-4 py-2 rounded-lg font-medium inline-block hover:bg-gray-100 transition-colors">
                  Inscrever-se
                </a>
              </div>
            </aside>

            {/* Articles Grid */}
            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-6">
                <p className="text-gray-600">
                  <strong>{articles.length}</strong> artigos encontrados
                </p>
                <select className="input-field w-auto">
                  <option>Mais recentes</option>
                  <option>Mais populares</option>
                  <option>A-Z</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {articles.map((article) => (
                  <ArticleCard
                    key={article.slug}
                    title={article.title}
                    excerpt={article.excerpt}
                    slug={article.slug}
                    category={article.category}
                    categorySlug={article.categorySlug}
                    date={article.date}
                    readTime={article.readTime}
                  />
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-12 flex justify-center gap-2">
                <button className="px-4 py-2 rounded-lg bg-primary text-white font-medium">1</button>
                <button className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">2</button>
                <button className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">3</button>
                <span className="px-4 py-2 text-gray-400">...</span>
                <button className="px-4 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">10</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterForm />
    </>
  )
}
