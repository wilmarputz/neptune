import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ImageGalleryProps {
  images: string[];
}

export const ImageGallery = ({ images }: ImageGalleryProps) => {
  const { t } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  console.log("Rendering ImageGallery with images:", images);

  const handlePrevious = () => {
    if (selectedImage === null) return;
    setSelectedImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1);
  };

  const handleNext = () => {
    if (selectedImage === null) return;
    setSelectedImage(selectedImage === images.length - 1 ? 0 : selectedImage + 1);
  };

  if (!images || images.length === 0) {
    console.warn("No images provided to ImageGallery");
    return null;
  }

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-display text-primary text-center mb-8">
        {t('projects.details.gallery')}
      </h2>
      <div className="grid grid-cols-1 gap-4">
        {images.map((image, index) => (
          <div 
            key={index}
            className="relative h-[60vh] w-full cursor-pointer overflow-hidden rounded-lg"
            onClick={() => setSelectedImage(index)}
          >
            <img 
              src={image} 
              alt={`Project image ${index + 1}`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              onError={(e) => console.error(`Error loading image at index ${index}:`, image)}
            />
          </div>
        ))}
      </div>

      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 overflow-hidden">
          <div className="relative w-full h-full flex items-center justify-center bg-black/95">
            {selectedImage !== null && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrevious();
                  }}
                  className="absolute left-4 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label="Previous image"
                >
                  <ArrowLeft className="w-6 h-6 text-white" />
                </button>
                <div className="w-full h-full flex items-center justify-center p-4">
                  <img
                    src={images[selectedImage]}
                    alt={`Full size project image ${selectedImage + 1}`}
                    className="max-w-full max-h-[85vh] object-contain rounded-lg"
                    onError={(e) => console.error(`Error loading full size image at index ${selectedImage}:`, images[selectedImage])}
                  />
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  className="absolute right-4 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label="Next image"
                >
                  <ArrowRight className="w-6 h-6 text-white" />
                </button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}