import { useTranslation } from "react-i18next";

interface ProjectDescriptionProps {
  description: string;
  details: string[];
}

export const ProjectDescription = ({ description, details }: ProjectDescriptionProps) => {
  const { t } = useTranslation();
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-2xl font-display text-primary">{t('projects.details.about')}</h2>
      <p className="text-estate-600 leading-relaxed">
        {description}
      </p>
      <div className="space-y-2">
        {details.map((detail, index) => (
          <div 
            key={index}
            className="flex items-center space-x-2 text-estate-600"
          >
            <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
            <span>{detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
};