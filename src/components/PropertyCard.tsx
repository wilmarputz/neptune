import { MapPin } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { useTranslation } from "react-i18next";

interface PropertyCardProps {
  image: string;
  title: string;
  location: string;
  price: string;
  mapImage?: string;
}

const PropertyCard = ({ image, title, location, mapImage }: PropertyCardProps) => {
  const { t } = useTranslation();

  return (
    <Card className="overflow-hidden group cursor-pointer border-none">
      <CardContent className="p-0">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={image}
            alt={title}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="pt-4">
          <h3 className="text-lg font-medium text-estate-800">{t(title)}</h3>
          <div className="flex items-center mt-2 text-estate-500">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="text-sm">{t(location)}</span>
          </div>
          {mapImage && (
            <div className="mt-4 w-full h-[200px] rounded-lg overflow-hidden">
              <img
                src={mapImage}
                alt={`Mapa de localização de ${location}`}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;