import { useTranslation } from "react-i18next";

interface ProjectDescriptionProps {
  projectKey: string;
}

export const ProjectDescription = ({ projectKey }: ProjectDescriptionProps) => {
  const { t } = useTranslation();
  
  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-2xl font-display text-primary">{t('projects.details.about')}</h2>
      <p className="text-estate-600 leading-relaxed">
        {t(`projects.${projectKey}.description`)}
      </p>
      <div className="space-y-2">
        {t(`projects.${projectKey}.details`, { returnObjects: true }).map((detail: string, index: number) => (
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