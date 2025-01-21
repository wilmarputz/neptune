const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-32 max-w-6xl">
        <h1 className="text-6xl font-display text-center mb-24 text-primary">MARLIM INVESTIMENTOS</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
          <div>
            <p className="text-estate-600 leading-relaxed">
              Na vanguarda da arquitetura e construção, destacamos-nos como uma força motriz na
              transformação de espaços urbanos, combinando inovação contemporânea com um profundo
              respeito pela herança histórica.
            </p>
          </div>
          <div>
            <p className="text-estate-600 leading-relaxed">
              A arquitetura como uma forma de expressão artística que pode harmonizar o antigo com o novo.
              Em cada projeto, nossa equipe procura criar espaços que não só atendam às
              necessidades práticas dos utilizadores, mas que também contem uma história.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-32">
          <h2 className="text-5xl font-display mb-16 text-secondary">BEM-VINDOS</h2>
          <p className="text-estate-600 leading-relaxed max-w-3xl">
            A busca pela excelência na construção é uma pedra angular da nossa filosofia. 
            Nossa equipe é composta por profissionais altamente qualificados que se dedicam 
            à execução precisa dos projetos, garantindo que cada detalhe seja tratado com o 
            máximo cuidado.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;