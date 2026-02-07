# Livraria Virtual 📚

Loja virtual de livros construída com Next.js 16, TypeScript e Tailwind CSS.

## Funcionalidades

- **Catálogo de livros** – 8 livros com covers, títulos, autores e preços
- **Busca** – Pesquisa por título ou autor
- **Filtros** – Por categoria (Fantasia, Romance, Distopia, etc.) e preço máximo
- **Carrinho de compras** – Adicionar, remover e alterar quantidade
- **Design responsivo** – Tema âmbar/laranja profissional

## Como rodar

```bash
# Instalar dependências (se necessário)
npm install

# Iniciar servidor de desenvolvimento
npm run dev
# ou
npx next dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Estrutura do projeto

```
src/
├── app/
│   ├── page.tsx          # Página inicial (catálogo)
│   ├── cart/page.tsx     # Página do carrinho
│   └── layout.tsx        # Layout com Header e CartProvider
├── components/
│   ├── BookCard.tsx      # Card de livro com botão Comprar
│   ├── Header.tsx        # Navegação e link do carrinho
│   └── SearchAndFilters.tsx
├── context/
│   └── CartContext.tsx   # Estado global do carrinho
├── data/
│   └── books.ts          # Dados mockados dos livros
└── types/
    └── book.ts           # Interfaces Book e CartItem
```

## MCPs utilizados

- **Context7** – Documentação do Next.js
- **Puppeteer** – Testes automatizados da interface
- **Sequential Thinking** – Planejamento dos testes
- **Memory** – Registro do projeto na memória
