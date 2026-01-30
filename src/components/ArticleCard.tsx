import Link from 'next/link'
import { Calendar, Clock, ArrowRight, User } from 'lucide-react'

interface ArticleCardProps {
  title: string
  excerpt: string
  slug: string
  category: string
  categorySlug: string
  author?: string
  date: string
  readTime?: string
  imageUrl?: string
  featured?: boolean
}

export default function ArticleCard({
  title,
  excerpt,
  slug,
  category,
  categorySlug,
  author = 'Equipe Saúde Vital',
  date,
  readTime = '5 min',
  imageUrl,
  featured = false,
}: ArticleCardProps) {
  return (
    <article className={`card overflow-hidden group ${featured ? 'lg:col-span-2' : ''}`}>
      {/* Image */}
      <div className={`relative overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 ${featured ? 'h-64' : 'h-48'}`}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl">🏥</span>
          </div>
        )}
        
        {/* Category Badge */}
        <Link
          href={`/artigos/${categorySlug}`}
          className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium hover:bg-primary-600 transition-colors"
        >
          {category}
        </Link>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Meta */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {readTime} de leitura
          </span>
        </div>

        {/* Title */}
        <h3 className={`font-bold text-text mb-2 group-hover:text-primary transition-colors line-clamp-2 ${featured ? 'text-2xl' : 'text-lg'}`}>
          <Link href={`/artigo/${categorySlug}/${slug}`}>
            {title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className={`text-gray-600 mb-4 line-clamp-2 ${featured ? 'text-base' : 'text-sm'}`}>
          {excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm text-gray-500">
            <User className="w-4 h-4" />
            {author}
          </span>
          
          <Link
            href={`/artigo/${categorySlug}/${slug}`}
            className="flex items-center gap-1 text-primary font-medium text-sm hover:gap-2 transition-all"
          >
            Ler mais
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  )
}
