import { useParams } from "react-router-dom";

const ProjectDetail = () => {
  const { projectId } = useParams();

  return (
    <div className="min-h-screen bg-white pt-32">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-6xl font-display text-[#2e4369] mb-8">{projectId?.toUpperCase()}</h1>
        <div className="aspect-video bg-gray-100 mb-16">
          {/* Project hero image will go here */}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <p className="text-lg text-[#517fbc] leading-relaxed">
              Detailed description of the project will go here. This section will contain
              information about the project's concept, design approach, and unique features.
            </p>
          </div>
          <div>
            <p className="text-lg text-[#2e4369] leading-relaxed">
              Additional project details including specifications, timeline, and other
              relevant information will be displayed in this section.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;