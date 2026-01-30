import { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin, ChevronRight, ArrowLeft } from 'lucide-react'
import NewsletterForm from '@/components/NewsletterForm'
import ArticleCard from '@/components/ArticleCard'

// Artigos relacionados (serão carregados da API em produção)
const relatedArticles = [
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

interface ArticlePageProps {
  params: {
    categoria: string
    slug: string
  }
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  // Em produção, buscar dados da API
  const title = params.slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return {
    title: `${title} | Saúde Vital - Seu Portal de Saúde`,
    description: `Leia o artigo completo sobre ${title}. Informações confiáveis e atualizadas sobre saúde e bem-estar.`,
  }
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const { categoria, slug } = params
  
  // Formatar título a partir do slug
  const title = slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  const categoryName = categoria
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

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
            <Link href={`/artigos/${categoria}`} className="hover:text-primary">{categoryName}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-400 truncate max-w-[200px]">{title}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <article className="py-8">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Back Link */}
            <Link 
              href="/artigos" 
              className="inline-flex items-center gap-2 text-primary hover:text-primary-600 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar aos artigos
            </Link>

            {/* Category Badge */}
            <Link
              href={`/artigos/${categoria}`}
              className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium hover:bg-primary/20 transition-colors mb-4"
            >
              {categoryName}
            </Link>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-6 leading-tight">
              {title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-gray-500 mb-8 pb-8 border-b">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Equipe Saúde Vital
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                15/01/2025
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                8 min de leitura
              </span>
            </div>

            {/* Featured Image Placeholder */}
            <div className="w-full h-64 md:h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl mb-8 flex items-center justify-center">
              <span className="text-6xl">🏥</span>
            </div>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none mb-12">
              <p className="lead text-xl text-gray-600">
                A saúde é o bem mais precioso que temos. Neste artigo, vamos explorar 
                informações importantes e dicas práticas para você cuidar melhor de si mesmo.
              </p>

              <h2>Introdução</h2>
              <p>
                Cuidar da saúde é um compromisso diário que exige atenção, disciplina e 
                informação de qualidade. Com o avanço da medicina e da tecnologia, temos 
                cada vez mais acesso a conhecimentos que podem transformar nossa qualidade 
                de vida.
              </p>

              <h2>Por que isso é importante?</h2>
              <p>
                Entender sobre saúde não é apenas para profissionais da área. Todos nós 
                podemos e devemos buscar informações confiáveis para tomar melhores 
                decisões sobre nosso corpo e mente.
              </p>

              <blockquote>
                "Prevenir é sempre melhor do que remediar. Pequenas mudanças de hábitos 
                podem trazer grandes resultados a longo prazo."
              </blockquote>

              <h2>Dicas Práticas</h2>
              <ol>
                <li><strong>Mantenha uma alimentação equilibrada</strong> - Inclua frutas, verduras e proteínas em suas refeições.</li>
                <li><strong>Pratique exercícios regularmente</strong> - Pelo menos 30 minutos de atividade física por dia.</li>
                <li><strong>Cuide da saúde mental</strong> - Reserve tempo para relaxar e praticar atividades prazerosas.</li>
                <li><strong>Durma bem</strong> - O sono de qualidade é essencial para a recuperação do corpo.</li>
                <li><strong>Faça check-ups regulares</strong> - Consulte seu médico periodicamente.</li>
              </ol>

              <h2>Conclusão</h2>
              <p>
                Investir em saúde é investir em qualidade de vida. Esperamos que as 
                informações deste artigo sejam úteis para você começar ou continuar 
                sua jornada de bem-estar.
              </p>

              <div className="bg-primary/10 p-6 rounded-xl not-prose">
                <h3 className="font-bold text-text mb-2">💡 Lembre-se</h3>
                <p className="text-gray-600">
                  Este artigo tem caráter informativo. Para diagnósticos e tratamentos, 
                  sempre consulte um profissional de saúde qualificado.
                </p>
              </div>
            </div>

            {/* Share */}
            <div className="flex items-center gap-4 py-6 border-t border-b mb-12">
              <span className="font-medium text-gray-700 flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Compartilhar:
              </span>
              <div className="flex gap-2">
                <a href="#" className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center hover:bg-sky-600 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-blue-700 text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Author Box */}
            <div className="bg-gray-50 p-6 rounded-xl mb-12">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-text mb-1">Equipe Saúde Vital</h3>
                  <p className="text-sm text-gray-500 mb-2">Equipe Editorial</p>
                  <p className="text-gray-600">
                    Nossa equipe é formada por profissionais de saúde e jornalistas especializados, 
                    comprometidos em trazer informações confiáveis e atualizadas para você.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-text mb-8">Artigos Relacionados</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedArticles.map((article) => (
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
          </div>
        </div>
      </article>

      {/* Newsletter */}
      <NewsletterForm />
    </>
  )
}
