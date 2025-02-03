import { useTranslation } from "react-i18next";

interface ProjectHeroProps {
  title: string;
  subtitle: string;
  heroImage: string;
}

export const ProjectHero = ({ title, subtitle, heroImage }: ProjectHeroProps) => {
  const { t } = useTranslation();
  
  return (
    <div className="h-[70vh] relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white space-y-4 animate-fadeIn">
          <h1 className="text-6xl md:text-8xl font-display tracking-tight">{title}</h1>
          <p className="text-xl md:text-2xl opacity-90 font-light">{subtitle}</p>
        </div>
      </div>
    </div>
  );
};