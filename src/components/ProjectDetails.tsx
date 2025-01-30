import { useParams } from "react-router-dom";
import { ImageGallery } from "@/components/ImageGallery";
import { MapPin } from "lucide-react";
import { useState } from "react";
import { projectsData } from "@/data/projects";
import { useTranslation } from "react-i18next";

const ProjectDetail = () => {
  const { t } = useTranslation();
  const { projectId } = useParams();
  const project = projectId ? projectsData[projectId as keyof typeof projectsData] : null;
  const [mapLoaded, setMapLoaded] = useState(false);

  const handleMapLoad = () => {
    setMapLoaded(true);
  };

  if (!project) {
    return <div className="min-h-screen pt-32">{t('projects.notFound')}</div>;
  }

  const projectKey = projectId as 'bella-mary' | 'sao-jose' | 'douro44' | 'riviera-cascais';

  return (
    <div className="min-h-screen bg-white">
      <div className="h-[70vh] relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: `url(${project.images[0]})` }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white space-y-4 animate-fadeIn">
            <h1 className="text-6xl md:text-8xl font-display tracking-tight">
              {t(`projects.${projectKey}.title`)}
            </h1>
            <p className="text-xl md:text-2xl opacity-90 font-light">
              {t(`projects.${projectKey}.subtitle`)}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl -mt-20 relative z-10">
        <div className="bg-white shadow-xl p-8 md:p-12 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-2xl font-display text-primary">{t('projects.details.about')}</h2>
              <p className="text-estate-600 leading-relaxed">
                {t(`projects.${projectKey}.description`)}
              </p>
              <div className="space-y-2">
                {project.details.map((detail, index) => (
                  <div 
                    key={index}
                    className="flex items-center space-x-2 text-estate-600"
                  >
                    <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                    <span>{t(`projects.${projectKey}.details.${index}`)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6 animate-fadeIn delay-200">
              <h2 className="text-2xl font-display text-primary">{t('projects.details.projectDetails')}</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-estate-400">{t('projects.details.location')}</p>
                  <p className="text-estate-800 font-medium">{project.location}</p>
                </div>
                <div>
                  <p className="text-estate-400">{t('projects.details.year')}</p>
                  <p className="text-estate-800 font-medium">{project.year}</p>
                </div>
              </div>
              
              <div className="mt-8">
                <p className="text-estate-400 mb-2">{t('projects.details.locationMap')}</p>
                <div className="w-full h-[200px] rounded-lg overflow-hidden relative">
                  {!mapLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-estate-100">
                      <MapPin className="w-12 h-12 text-estate-400" />
                    </div>
                  )}
                  <iframe 
                    src={project.mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    onLoad={handleMapLoad}
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8">
            {project.websiteUrl && (
              <a 
                href={project.websiteUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block px-8 py-2 rounded bg-[#517fbc] text-white hover:bg-[#2e4369] transition-colors duration-300"
              >
                {t('projects.details.visitWebsite')}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl my-24">
        <ImageGallery images={project.images} />
      </div>
    </div>
  );
};

export default ProjectDetail;