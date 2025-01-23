const Contact = () => {
  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-display text-center mb-16 text-primary">FALE CONOSCO</h1>
          
          <div className="mb-16">
            <h2 className="text-3xl font-display mb-8 text-secondary">Quer conhecer<br />Melhor os nossos<br />Imóveis?</h2>
          </div>

          <form className="space-y-8">
            <div>
              <input
                type="text"
                placeholder="NOME"
                className="w-full border-b border-estate-200 py-3 focus:outline-none focus:border-estate-400"
              />
            </div>
            <div>
              <input
                type="tel"
                placeholder="TELEFONE"
                className="w-full border-b border-estate-200 py-3 focus:outline-none focus:border-estate-400"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="EMAIL"
                className="w-full border-b border-estate-200 py-3 focus:outline-none focus:border-estate-400"
              />
            </div>
            <div>
              <textarea
                placeholder="MENSAGEM"
                rows={4}
                className="w-full border-b border-estate-200 py-3 focus:outline-none focus:border-estate-400"
              />
            </div>
            <div className="flex items-center gap-2 mt-8">
              <input type="checkbox" id="privacy" className="rounded border-estate-200" />
              <label htmlFor="privacy" className="text-sm text-estate-600">
                Eu concordo com a Política de Privacidade.
              </label>
            </div>
            <button
              type="submit"
              className="px-8 py-2 rounded bg-[#517fbc] text-white hover:bg-[#2e4369] transition-colors duration-300"
            >
              Enviar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;