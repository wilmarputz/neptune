import { useParams } from "react-router-dom";

const ProjectDetail = () => {
  const { projectId } = useParams();

  return (
    <div className="min-h-screen bg-white pt-32">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-6xl font-display text-primary mb-8">{projectId?.toUpperCase()}</h1>
        
        <div className="max-w-3xl mb-16">
          <p className="text-estate-600 leading-relaxed">
            O Edifício Restauração, localizado no Porto, na rua com o mesmo nome, 
            caracteriza-se pela reabilitação de uma casa burguesa do século XIX, 
            transformando-a num charmoso edifício de 7 apartamentos de diferentes tipologias.
          </p>
        </div>

        <button className="px-8 py-3 bg-estate-800 text-white hover:bg-estate-700 transition-colors font-display">
          Ver Projeto
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-32">
          <div>
            <p className="text-lg text-secondary leading-relaxed">
              A qualidade e a personalidade do edificado revelou, desde logo, 
              o potencial na sua reabilitação e reutilização.
            </p>
          </div>
          <div>
            <p className="text-lg text-primary leading-relaxed">
              O projeto foi desenvolvido com grande respeito pelo existente, 
              salvaguardando o seu carácter, personalidade e memória.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;