import { Building2, Leaf, Users } from "lucide-react";
import { useTranslation } from 'react-i18next';

const OurVision = () => {
  const { t } = useTranslation();
  
  const values = [
    {
      icon: Building2,
      titleKey: 'vision.values.elevatedLiving.title',
      descriptionKey: 'vision.values.elevatedLiving.description',
    },
    {
      icon: Leaf,
      titleKey: 'vision.values.sustainable.title',
      descriptionKey: 'vision.values.sustainable.description',
    },
    {
      icon: Users,
      titleKey: 'vision.values.expert.title',
      descriptionKey: 'vision.values.expert.description',
    },
  ];

  return (
    <section>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl font-display font-semibold text-primary animate-fadeIn">
            {t('vision.title')}
          </h2>
          <p className="text-lg text-estate-600 max-w-2xl mx-auto animate-fadeIn opacity-0 [animation-delay:200ms]">
            {t('vision.subtitle')}
          </p>
          <div className="w-24 h-0.5 bg-secondary mx-auto mt-6 animate-fadeIn opacity-0 [animation-delay:400ms]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center space-y-6 p-8 rounded-xl bg-estate-50 hover:bg-estate-100 transition-colors duration-300 animate-fadeIn opacity-0"
              style={{ animationDelay: `${(index + 3) * 200}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <value.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-primary">
                  {t(value.titleKey)}
                </h3>
                <p className="text-estate-600 leading-relaxed">
                  {t(value.descriptionKey)}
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