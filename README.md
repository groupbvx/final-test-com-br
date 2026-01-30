# Saúde Vital

Portal de saúde e bem-estar construído com Next.js 14 e Tailwind CSS.

## 🏥 Sobre

O Saúde Vital é um portal completo de saúde que oferece:

- Artigos informativos sobre saúde e bem-estar
- Calculadora de IMC
- Newsletter com dicas de saúde
- Serviços de atendimento médico
- Informações confiáveis revisadas por profissionais

## 🚀 Tecnologias

- **Framework:** Next.js 14 (App Router)
- **Estilização:** Tailwind CSS
- **Ícones:** Lucide React
- **Linguagem:** TypeScript

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/groupbvx/final-test-com-br.git

# Entre no diretório
cd final-test-com-br

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

## 🔧 Scripts

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter

## 📁 Estrutura

```
src/
├── app/                    # Páginas (App Router)
│   ├── page.tsx           # Home
│   ├── artigos/           # Listagem de artigos
│   ├── artigo/            # Página de artigo individual
│   ├── servicos/          # Página de serviços
│   ├── sobre/             # Página sobre
│   └── contato/           # Página de contato
├── components/            # Componentes reutilizáveis
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── ArticleCard.tsx
│   ├── ServiceCard.tsx
│   ├── NewsletterForm.tsx
│   ├── IMCCalculator.tsx
│   └── ContactForm.tsx
├── lib/                   # Utilitários e API
│   └── api.ts
└── types/                 # TypeScript types
    └── index.ts
```

## 🌐 Variáveis de Ambiente

Crie um arquivo `.env.local` com as seguintes variáveis:

```env
NEXT_PUBLIC_API_URL=https://painel.bvx.my.srv.br
NEXT_PUBLIC_SITE_ID=final-test-1769800524
```

## 🎨 Cores do Tema

- **Primary:** #2ECC71 (Verde)
- **Secondary:** #3498DB (Azul)
- **Accent:** #E74C3C (Vermelho)
- **Background:** #F8FFFE
- **Text:** #2C3E50

## 📄 Licença

Projeto proprietário - Todos os direitos reservados.

## 👥 Contato

- **Site:** https://final-test.com.br
- **Email:** contato@saudevital.com.br
- **Telefone:** 0800-123-4567
