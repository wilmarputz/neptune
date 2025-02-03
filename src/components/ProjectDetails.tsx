import { useParams } from "react-router-dom";
import { ImageGallery } from "@/components/ImageGallery";
import { projectsData } from "@/data/projects";
import { useTranslation } from "react-i18next";
import { ProjectHero } from "./project/ProjectHero";
import { ProjectDescription } from "./project/ProjectDescription";
import { ProjectInfo } from "./project/ProjectInfo";

const ProjectDetail = () => {
  const { t } = useTranslation();
  const { projectId } = useParams();
  const project = projectId ? projectsData[projectId as keyof typeof projectsData] : null;

  if (!project) {
    return <div className="min-h-screen pt-32">{t('projects.notFound')}</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      <ProjectHero 
        title={project.title}
        subtitle={project.subtitle}
        heroImage={project.images[0]}
      />

      <div className="container mx-auto px-4 max-w-6xl -mt-20 relative z-10">
        <div className="bg-white shadow-xl p-8 md:p-12 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <ProjectDescription 
              description={project.description}
              details={project.details}
            />
            <ProjectInfo 
              location={project.location}
              year={project.year}
              mapUrl={project.mapUrl}
            />
          </div>
          
          {project.websiteUrl && (
            <div className="mt-8">
              <a 
                href={project.websiteUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block px-8 py-2 rounded bg-[#517fbc] text-white hover:bg-[#2e4369] transition-colors duration-300"
              >
                {t('projects.details.visitWebsite')}
              </a>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl my-24">
        <ImageGallery images={project.images} />
      </div>
    </div>
  );
};

export default ProjectDetail;