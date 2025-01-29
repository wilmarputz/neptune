import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-32 max-w-6xl">
        <h1 className="text-6xl font-display text-center mb-24 text-primary">{t('about.title')}</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
          <div>
            <p className="text-estate-600 leading-relaxed">
              {t('about.description1')}
            </p>
          </div>
          <div>
            <p className="text-estate-600 leading-relaxed">
              {t('about.description2')}
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-32">
          <h2 className="text-5xl font-display mb-16 text-secondary">{t('about.welcome.title')}</h2>
          <p className="text-estate-600 leading-relaxed max-w-3xl">
            {t('about.welcome.description')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;