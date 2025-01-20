import PropertyCard from "./PropertyCard";

const PropertyGrid = () => {
  const properties = [
    {
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
      title: "Modern Villa",
      location: "Beverly Hills, CA",
      price: "$5,900,000",
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      title: "Luxury Penthouse",
      location: "Manhattan, NY",
      price: "$3,750,000",
    },
    {
      image: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4",
      title: "Waterfront Estate",
      location: "Miami Beach, FL",
      price: "$8,200,000",
    },
    {
      image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b",
      title: "Mountain Retreat",
      location: "Aspen, CO",
      price: "$4,500,000",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {properties.map((property, index) => (
        <PropertyCard key={index} {...property} />
      ))}
    </div>
  );
};

export default PropertyGrid;