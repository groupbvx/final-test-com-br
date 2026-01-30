import { Metadata } from 'next'
import Link from 'next/link'
import { Cookie, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Política de Cookies | Saúde Vital',
  description: 'Política de cookies do portal Saúde Vital. Saiba como utilizamos cookies.',
}

export default function CookiesPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Início</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-400">Política de Cookies</span>
          </nav>
        </div>
      </div>

      {/* Content */}
      <section className="py-12">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <Cookie className="w-12 h-12 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold text-text">
                Política de Cookies
              </h1>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="lead text-gray-600">
                Última atualização: Janeiro de 2025
              </p>

              <h2>1. O que são Cookies?</h2>
              <p>
                Cookies são pequenos arquivos de texto armazenados no seu dispositivo quando 
                você visita um site. Eles permitem que o site lembre suas ações e preferências 
                ao longo do tempo.
              </p>

              <h2>2. Como Utilizamos Cookies</h2>
              <p>O Saúde Vital utiliza cookies para:</p>
              <ul>
                <li><strong>Funcionamento essencial:</strong> Garantir que o site funcione corretamente</li>
                <li><strong>Preferências:</strong> Lembrar suas configurações e preferências</li>
                <li><strong>Análise:</strong> Entender como os visitantes utilizam nosso site</li>
                <li><strong>Marketing:</strong> Fornecer conteúdo relevante (quando autorizado)</li>
              </ul>

              <h2>3. Tipos de Cookies</h2>
              
              <h3>3.1 Cookies Essenciais</h3>
              <p>
                Necessários para o funcionamento básico do site. Não podem ser desabilitados.
              </p>
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th>Cookie</th>
                    <th>Finalidade</th>
                    <th>Duração</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>session_id</td>
                    <td>Gerenciamento de sessão</td>
                    <td>Sessão</td>
                  </tr>
                  <tr>
                    <td>consent</td>
                    <td>Armazena preferência de cookies</td>
                    <td>1 ano</td>
                  </tr>
                </tbody>
              </table>

              <h3>3.2 Cookies de Análise</h3>
              <p>
                Nos ajudam a entender como você interage com o site.
              </p>
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th>Cookie</th>
                    <th>Finalidade</th>
                    <th>Duração</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>_ga</td>
                    <td>Google Analytics - identificação</td>
                    <td>2 anos</td>
                  </tr>
                  <tr>
                    <td>_ph</td>
                    <td>PostHog - análise de uso</td>
                    <td>1 ano</td>
                  </tr>
                </tbody>
              </table>

              <h2>4. Gerenciamento de Cookies</h2>
              <p>
                Você pode controlar e/ou excluir cookies conforme desejar. A maioria dos 
                navegadores permite:
              </p>
              <ul>
                <li>Ver quais cookies estão armazenados</li>
                <li>Excluir cookies individualmente ou todos</li>
                <li>Bloquear cookies de terceiros</li>
                <li>Bloquear todos os cookies</li>
              </ul>

              <h3>Como gerenciar nos principais navegadores:</h3>
              <ul>
                <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-primary">Google Chrome</a></li>
                <li><a href="https://support.mozilla.org/pt-BR/kb/cookies-informacoes-sites-armazenam-em-seu-computador" target="_blank" rel="noopener noreferrer" className="text-primary">Firefox</a></li>
                <li><a href="https://support.apple.com/pt-br/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-primary">Safari</a></li>
                <li><a href="https://support.microsoft.com/pt-br/microsoft-edge/excluir-cookies-no-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-primary">Microsoft Edge</a></li>
              </ul>

              <h2>5. Cookies de Terceiros</h2>
              <p>
                Alguns serviços de terceiros que utilizamos podem instalar seus próprios cookies:
              </p>
              <ul>
                <li>Google Analytics (análise de tráfego)</li>
                <li>PostHog (análise de comportamento)</li>
                <li>Redes sociais (botões de compartilhamento)</li>
              </ul>

              <h2>6. Atualizações</h2>
              <p>
                Esta política pode ser atualizada periodicamente. A data de atualização 
                estará sempre indicada no início do documento.
              </p>

              <h2>7. Contato</h2>
              <p>
                Para dúvidas sobre cookies, entre em contato: privacidade@saudevital.com.br
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
