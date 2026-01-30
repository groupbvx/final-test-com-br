import { Metadata } from 'next'
import Link from 'next/link'
import { FileText, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Termos de Uso | Saúde Vital',
  description: 'Termos de uso do portal Saúde Vital. Leia antes de utilizar nossos serviços.',
}

export default function TermsPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Início</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-400">Termos de Uso</span>
          </nav>
        </div>
      </div>

      {/* Content */}
      <section className="py-12">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <FileText className="w-12 h-12 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold text-text">
                Termos de Uso
              </h1>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="lead text-gray-600">
                Última atualização: Janeiro de 2025
              </p>

              <h2>1. Aceitação dos Termos</h2>
              <p>
                Ao acessar e utilizar o portal Saúde Vital, você concorda com estes Termos de Uso. 
                Se não concordar com qualquer parte destes termos, não utilize nossos serviços.
              </p>

              <h2>2. Natureza do Conteúdo</h2>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-4">
                <p className="font-semibold text-yellow-800">Importante:</p>
                <p className="text-yellow-700">
                  O conteúdo deste site é exclusivamente informativo e educacional. 
                  Não substitui consulta, diagnóstico ou tratamento médico profissional.
                </p>
              </div>
              <p>
                Sempre consulte um profissional de saúde qualificado para questões médicas.
              </p>

              <h2>3. Uso Permitido</h2>
              <p>Você pode:</p>
              <ul>
                <li>Acessar e ler nosso conteúdo para uso pessoal</li>
                <li>Compartilhar links de nossos artigos</li>
                <li>Utilizar nossas ferramentas interativas</li>
                <li>Assinar nossa newsletter</li>
              </ul>

              <h2>4. Uso Proibido</h2>
              <p>Você não pode:</p>
              <ul>
                <li>Reproduzir conteúdo sem autorização expressa</li>
                <li>Usar nosso conteúdo para fins comerciais sem permissão</li>
                <li>Tentar acessar áreas restritas do sistema</li>
                <li>Enviar spam ou conteúdo malicioso</li>
              </ul>

              <h2>5. Propriedade Intelectual</h2>
              <p>
                Todo o conteúdo do Saúde Vital, incluindo textos, imagens, logotipos e 
                ferramentas, é protegido por direitos autorais e pertence ao Saúde Vital 
                ou a seus licenciadores.
              </p>

              <h2>6. Ferramentas de Saúde</h2>
              <p>
                Nossas ferramentas (como a calculadora de IMC) fornecem estimativas baseadas 
                em fórmulas padrão. Os resultados são informativos e não constituem diagnóstico médico.
              </p>

              <h2>7. Links Externos</h2>
              <p>
                Podemos incluir links para sites externos. Não nos responsabilizamos pelo 
                conteúdo ou práticas de privacidade desses sites.
              </p>

              <h2>8. Limitação de Responsabilidade</h2>
              <p>
                O Saúde Vital não se responsabiliza por danos decorrentes do uso ou 
                impossibilidade de uso de nossos serviços, dentro dos limites legais aplicáveis.
              </p>

              <h2>9. Modificações</h2>
              <p>
                Reservamo-nos o direito de modificar estes termos a qualquer momento. 
                Alterações significativas serão comunicadas através do site.
              </p>

              <h2>10. Lei Aplicável</h2>
              <p>
                Estes termos são regidos pelas leis da República Federativa do Brasil.
              </p>

              <h2>11. Contato</h2>
              <p>
                Para dúvidas sobre estes termos, entre em contato através do e-mail: 
                contato@saudevital.com.br
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
