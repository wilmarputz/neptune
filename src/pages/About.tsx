const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-32 max-w-6xl">
        <h1 className="text-6xl font-display text-center mb-24 text-primary">NEPTUNE</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
          <div>
            <p className="text-estate-600 leading-relaxed">
              At the forefront of architecture and construction, we stand out as a driving force in
              transforming urban spaces, combining contemporary innovation with a deep
              respect for historical heritage.
            </p>
          </div>
          <div>
            <p className="text-estate-600 leading-relaxed">
              Architecture as a form of artistic expression that can harmonize the old with the new.
              In each project, our team seeks to create spaces that not only meet the
              practical needs of users but also tell a story.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-32">
          <h2 className="text-5xl font-display mb-16 text-secondary">WELCOME</h2>
          <p className="text-estate-600 leading-relaxed max-w-3xl">
            The pursuit of excellence in construction is a cornerstone of our philosophy.
            Our team consists of highly qualified professionals who are dedicated to
            the precise execution of projects, ensuring that every detail is treated with
            the utmost care.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;