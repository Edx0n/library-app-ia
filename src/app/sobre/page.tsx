export default function SobrePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-amber-900 mb-6">Sobre a Livraria Virtual</h1>

        <div className="space-y-6 text-gray-700">
          <p className="text-lg leading-relaxed">
            A <strong className="text-amber-800">Livraria Virtual</strong> é sua loja online de livros,
            criada para conectar leitores aos melhores títulos da literatura mundial.
          </p>

          <div>
            <h2 className="text-xl font-semibold text-amber-800 mb-2">Nossa Missão</h2>
            <p>
              Democratizar o acesso à leitura, oferecendo um catálogo diversificado com preços
              acessíveis e uma experiência de compra simples e intuitiva.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-amber-800 mb-2">O que oferecemos</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Catálogo com clássicos e best-sellers</li>
              <li>Busca por título e autor</li>
              <li>Filtros por categoria e preço</li>
              <li>Carrinho de compras integrado</li>
            </ul>
          </div>

          <p className="text-sm text-gray-500 italic">
            Desenvolvido com Next.js e muito café ☕
          </p>
        </div>
      </div>
    </div>
  );
}
