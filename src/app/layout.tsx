import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Saúde Vital - Seu Portal de Saúde e Bem-Estar',
  description: 'Portal completo de saúde com dicas, artigos, calculadora IMC e muito mais. Cuide da sua saúde com informações confiáveis e atualizadas.',
  keywords: 'saúde, bem-estar, dicas de saúde, sintomas, doenças, tratamentos, prevenção, calculadora IMC',
  authors: [{ name: 'Saúde Vital' }],
  openGraph: {
    title: 'Saúde Vital - Seu Portal de Saúde e Bem-Estar',
    description: 'Portal completo de saúde com dicas, artigos, calculadora IMC e muito mais.',
    url: 'https://final-test.com.br',
    siteName: 'Saúde Vital',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saúde Vital - Seu Portal de Saúde e Bem-Estar',
    description: 'Portal completo de saúde com dicas, artigos, calculadora IMC e muito mais.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#2ECC71" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
