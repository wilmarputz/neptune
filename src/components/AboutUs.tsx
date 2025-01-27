import { useTranslation } from 'react-i18next';
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

const AboutUs = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-20 bg-estate-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-display text-estate-800 mb-6">
              {t('about.title')}
            </h2>
            <p className="text-estate-600 mb-8 text-lg leading-relaxed">
              {t('about.description')}
            </p>
            <Button className="bg-estate-800 hover:bg-estate-700">
              {t('about.cta')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-lg">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
              alt="Modern luxury home"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;