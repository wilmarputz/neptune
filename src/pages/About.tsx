import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-32 max-w-6xl">
        <h1 className="text-6xl font-display text-center mb-24 text-primary">
          {t('about.title')}
        </h1>
        
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-3xl md:text-4xl font-display text-secondary text-center">
            {t('about.subtitle')}
          </h2>
          
          <p className="text-estate-600 leading-relaxed text-lg text-center">
            {t('about.description')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;