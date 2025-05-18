import { useTranslation } from 'react-i18next';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <video 
        className="absolute w-full h-full object-cover"
        autoPlay 
        muted 
        loop 
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
      >
        <source src="/HeroVideo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 container mx-auto px-8 text-center">
        <h1 className="text-6xl md:text-7xl font-display text-white mb-8 leading-tight max-w-4xl mx-auto">
          {t('hero.title')}
        </h1>
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          {t('hero.subtitle')}
        </p>
      </div>
    </div>
  );
};

export default Hero;