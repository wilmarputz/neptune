const Hero = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <video 
        className="absolute w-full h-full object-cover"
        autoPlay 
        muted 
        loop 
        playsInline
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-architecture-building-1166-large.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 container mx-auto px-8 text-center">
        <h1 className="text-6xl md:text-7xl font-display text-white mb-8 leading-tight max-w-4xl mx-auto">
          Creating Exceptional Spaces
        </h1>
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          We design and build innovative spaces that inspire and transform.
        </p>
      </div>
    </div>
  );
};

export default Hero;