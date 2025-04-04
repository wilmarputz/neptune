import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { projectsList } from "@/data/projects";
import { useTranslation } from "react-i18next";

const ProjectList = () => {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      {projectsList.map((project, index) => (
        <div key={index} className="border-gray-200 py-8 group">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <h3 className="text-3xl font-display text-[#2e4369] group-hover:text-[#517fbc] transition-colors duration-300">
                {t(project.title)}
              </h3>
              {project.title === "BELLAMARY" && (
                <span className="text-sm text-[#517fbc] font-medium">
                  Lançamento
                </span>
              )}
              {project.title === "AV DE SINTRA 408" && (
                <span className="text-sm text-[#517fbc] font-medium">
                  Upcoming
                </span>
              )}
            </div>
            <Plus className="h-6 w-6 transform group-hover:rotate-45 transition-transform duration-300" />
          </div>
          <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-300">
            <p className="text-gray-600 mt-4 mb-4">{t(project.description)}</p>
            <Link to={project.link}>
              <Button className="mt-2 bg-[#517fbc] text-white hover:bg-[#2e4369]">
                {t('featured.viewProject')}
              </Button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;