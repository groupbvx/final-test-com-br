import { Metadata } from 'next'
import Link from 'next/link'
import { Shield, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Política de Privacidade | Saúde Vital',
  description: 'Política de privacidade do portal Saúde Vital. Saiba como tratamos seus dados pessoais.',
}

export default function PrivacyPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Início</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-400">Política de Privacidade</span>
          </nav>
        </div>
      </div>

      {/* Content */}
      <section className="py-12">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <Shield className="w-12 h-12 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold text-text">
                Política de Privacidade
              </h1>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="lead text-gray-600">
                Última atualização: Janeiro de 2025
              </p>

              <h2>1. Introdução</h2>
              <p>
                A Saúde Vital está comprometida em proteger a privacidade dos usuários do nosso portal. 
                Esta política explica como coletamos, usamos e protegemos suas informações pessoais.
              </p>

              <h2>2. Informações que Coletamos</h2>
              <p>Podemos coletar os seguintes tipos de informações:</p>
              <ul>
                <li><strong>Dados de identificação:</strong> Nome, e-mail, telefone quando você preenche formulários.</li>
                <li><strong>Dados de uso:</strong> Páginas visitadas, tempo de navegação, dispositivo utilizado.</li>
                <li><strong>Dados de saúde:</strong> Informações inseridas em nossas ferramentas (como a calculadora de IMC) são processadas localmente e não são armazenadas.</li>
              </ul>

              <h2>3. Como Usamos suas Informações</h2>
              <p>Utilizamos suas informações para:</p>
              <ul>
                <li>Enviar newsletters e comunicações solicitadas</li>
                <li>Responder a contatos e solicitações</li>
                <li>Melhorar nossos serviços e conteúdos</li>
                <li>Análise estatística de uso do site</li>
              </ul>

              <h2>4. Compartilhamento de Dados</h2>
              <p>
                Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros 
                para fins de marketing sem seu consentimento expresso.
              </p>

              <h2>5. Segurança</h2>
              <p>
                Implementamos medidas de segurança técnicas e organizacionais para proteger 
                suas informações contra acesso não autorizado, alteração, divulgação ou destruição.
              </p>

              <h2>6. Seus Direitos</h2>
              <p>Você tem o direito de:</p>
              <ul>
                <li>Acessar seus dados pessoais</li>
                <li>Corrigir dados incorretos</li>
                <li>Solicitar a exclusão de seus dados</li>
                <li>Retirar consentimento a qualquer momento</li>
              </ul>

              <h2>7. Cookies</h2>
              <p>
                Utilizamos cookies para melhorar sua experiência. Para mais informações, 
                consulte nossa <Link href="/cookies" className="text-primary">Política de Cookies</Link>.
              </p>

              <h2>8. Contato</h2>
              <p>
                Para questões sobre esta política ou seus dados pessoais, entre em contato:
              </p>
              <ul>
                <li>E-mail: privacidade@saudevital.com.br</li>
                <li>Telefone: 0800-123-4567</li>
              </ul>

              <h2>9. Alterações</h2>
              <p>
                Esta política pode ser atualizada periodicamente. Recomendamos que você 
                revise esta página regularmente para se manter informado.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
