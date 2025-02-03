import { useTranslation } from "react-i18next";
import { MapPin } from "lucide-react";
import { useState } from "react";

interface ProjectInfoProps {
  location: string;
  year: string;
  mapUrl: string;
}

export const ProjectInfo = ({ location, year, mapUrl }: ProjectInfoProps) => {
  const { t } = useTranslation();
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <div className="space-y-6 animate-fadeIn delay-200">
      <h2 className="text-2xl font-display text-primary">{t('projects.details.projectDetails')}</h2>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <p className="text-estate-400">{t('projects.details.location')}</p>
          <p className="text-estate-800 font-medium">{location}</p>
        </div>
        <div>
          <p className="text-estate-400">{t('projects.details.year')}</p>
          <p className="text-estate-800 font-medium">{year}</p>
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
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            onLoad={() => setMapLoaded(true)}
          ></iframe>
        </div>
      </div>
    </div>
  );
};