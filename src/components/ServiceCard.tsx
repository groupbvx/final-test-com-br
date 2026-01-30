import Link from 'next/link'
import { ArrowRight, LucideIcon } from 'lucide-react'

interface ServiceCardProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
  color?: 'primary' | 'secondary' | 'accent'
  features?: string[]
}

export default function ServiceCard({
  title,
  description,
  icon: Icon,
  href,
  color = 'primary',
  features = [],
}: ServiceCardProps) {
  const colorClasses = {
    primary: {
      bg: 'bg-primary/10',
      icon: 'text-primary',
      hover: 'group-hover:bg-primary',
    },
    secondary: {
      bg: 'bg-secondary/10',
      icon: 'text-secondary',
      hover: 'group-hover:bg-secondary',
    },
    accent: {
      bg: 'bg-accent/10',
      icon: 'text-accent',
      hover: 'group-hover:bg-accent',
    },
  }

  const colors = colorClasses[color]

  return (
    <div className="card p-6 group hover:border-primary border-2 border-transparent transition-all">
      {/* Icon */}
      <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center mb-6 ${colors.hover} transition-colors`}>
        <Icon className={`w-8 h-8 ${colors.icon} group-hover:text-white transition-colors`} />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-text mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>

      {/* Features */}
      {features.length > 0 && (
        <ul className="space-y-2 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
              <span className={`w-1.5 h-1.5 rounded-full ${colors.bg.replace('/10', '')}`} />
              {feature}
            </li>
          ))}
        </ul>
      )}

      {/* Link */}
      <Link
        href={href}
        className={`inline-flex items-center gap-2 ${colors.icon} font-semibold hover:gap-3 transition-all`}
      >
        Saiba mais
        <ArrowRight className="w-5 h-5" />
      </Link>
    </div>
  )
}
