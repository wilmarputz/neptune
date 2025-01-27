import { useTranslation } from 'react-i18next';
import { Check } from "lucide-react";

const OurVision = () => {
  const { t } = useTranslation();

  const values = [
    {
      key: 'living',
      icon: Check,
    },
    {
      key: 'sustainable',
      icon: Check,
    },
    {
      key: 'expert',
      icon: Check,
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <h2 className="text-4xl font-display text-primary mb-4">{t('vision.title')}</h2>
        <p className="text-estate-500 mb-12 mx-auto max-w-2xl">
          {t('vision.subtitle')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {values.map((value) => (
            <div key={value.key} className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-estate-100 flex items-center justify-center">
                <value.icon className="w-6 h-6 text-estate-800" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-secondary mb-2">
                  {t(`vision.values.${value.key}.title`)}
                </h3>
                <p className="text-estate-500">
                  {t(`vision.values.${value.key}.description`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurVision;