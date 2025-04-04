import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { Button } from "./ui/button";
import avSintra408Upcoming from "../imagens/avdesintra/avdesintra408.png"

const UpcomingProjects = () => {
  const { t } = useTranslation();

  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="relative group">
        <div className="absolute -top-4 -left-4 bg-secondary text-white px-4 py-2 rounded-lg z-10 font-semibold tracking-wider">
          {t('upcoming.label')}
        </div>
        <div className="overflow-hidden rounded-2xl">
          <img
            src={avSintra408Upcoming}
            alt="Modern construction project"
            className="w-full h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </div>
      
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-display text-primary">
            AV DE SINTRA 408
          </h2>
          <div className="w-24 h-1 bg-secondary" />
        </div>
        
        <div className="bg-estate-100 p-6 rounded-lg border-l-4 border-secondary">
          <p className="text-lg text-estate-600 leading-relaxed">
            {t('upcoming.description')}
          </p>
        </div>

        <div className="bg-estate-100 p-6 rounded-lg border-l-4 border-secondary">
          <p className="text-lg text-estate-600 leading-relaxed">
            {t('upcoming.details')}
          </p>
        </div>
        
        <Link to="/projects">
          <Button className="group bg-secondary hover:bg-primary text-white mt-8">
            {t('upcoming.viewAll')}
            <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default UpcomingProjects;