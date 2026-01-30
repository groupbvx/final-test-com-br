import { Metadata } from 'next'
import Link from 'next/link'
import ArticleCard from '@/components/ArticleCard'
import NewsletterForm from '@/components/NewsletterForm'
import { ChevronRight, ArrowLeft } from 'lucide-react'

interface CategoryPageProps {
  params: {
    categoria: string
  }
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const categoryName = params.categoria
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return {
    title: `${categoryName} | Artigos - Saúde Vital`,
    description: `Artigos sobre ${categoryName}. Informações confiáveis e dicas práticas sobre saúde e bem-estar.`,
  }
}

// Artigos por categoria (serão carregados da API em produção)
const articlesByCategory: Record<string, any[]> = {
  'prevencao': [
    {
      title: 'Como Fortalecer o Sistema Imunológico Naturalmente',
      excerpt: 'Descubra hábitos simples e alimentos que podem ajudar a fortalecer suas defesas naturais.',
      slug: 'como-fortalecer-sistema-imunologico',
      category: 'Prevenção',
      categorySlug: 'prevencao',
      date: '15/01/2025',
      readTime: '8 min',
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
  ],
  'bem-estar': [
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
      title: 'Importância da Hidratação para a Saúde',
      excerpt: 'A água é essencial para o funcionamento do corpo. Saiba quanto beber e os benefícios.',
      slug: 'importancia-hidratacao-saude',
      category: 'Bem-estar',
      categorySlug: 'bem-estar',
      date: '28/12/2024',
      readTime: '5 min',
    },
  ],
  'nutricao': [
    {
      title: 'Alimentação Saudável: Guia Completo para Iniciantes',
      excerpt: 'Um guia prático para começar a se alimentar de forma mais saudável sem complicação.',
      slug: 'alimentacao-saudavel-guia-iniciantes',
      category: 'Nutrição',
      categorySlug: 'nutricao',
      date: '10/01/2025',
      readTime: '10 min',
    },
  ],
  'fitness': [
    {
      title: 'Exercícios em Casa: Rotina de 15 Minutos',
      excerpt: 'Não tem tempo para academia? Veja uma rotina eficiente de exercícios que você pode fazer em casa.',
      slug: 'exercicios-casa-rotina-15-minutos',
      category: 'Fitness',
      categorySlug: 'fitness',
      date: '08/01/2025',
      readTime: '5 min',
    },
  ],
  'saude-mental': [
    {
      title: 'Sintomas de Ansiedade: Como Identificar e Tratar',
      excerpt: 'Aprenda a reconhecer os sinais de ansiedade e conheça opções de tratamento eficazes.',
      slug: 'sintomas-ansiedade-identificar-tratar',
      category: 'Saúde Mental',
      categorySlug: 'saude-mental',
      date: '05/01/2025',
      readTime: '7 min',
    },
  ],
  'cardiologia': [
    {
      title: 'Hipertensão: Causas, Sintomas e Prevenção',
      excerpt: 'Tudo o que você precisa saber sobre pressão alta e como manter seus níveis controlados.',
      slug: 'hipertensao-causas-sintomas-prevencao',
      category: 'Cardiologia',
      categorySlug: 'cardiologia',
      date: '03/01/2025',
      readTime: '9 min',
    },
  ],
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { categoria } = params
  
  const categoryName = categoria
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  const articles = articlesByCategory[categoria] || []

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Início</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/artigos" className="hover:text-primary">Artigos</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-400">{categoryName}</span>
          </nav>
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-r from-primary-50 to-secondary-50 py-12">
        <div className="container-custom">
          <Link 
            href="/artigos" 
            className="inline-flex items-center gap-2 text-primary hover:text-primary-600 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar aos artigos
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-text mb-2">
            {categoryName}
          </h1>
          <p className="text-gray-600">
            {articles.length} {articles.length === 1 ? 'artigo' : 'artigos'} nesta categoria
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="py-12">
        <div className="container-custom">
          {articles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 mb-4">Nenhum artigo encontrado nesta categoria.</p>
              <Link href="/artigos" className="btn-primary">
                Ver todos os artigos
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterForm />
    </>
  )
}
