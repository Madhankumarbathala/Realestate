const properties = [
  {
    title: "Modern Apartment",
    image: "https://images.unsplash.com/photo-1600585154207-1fe9e6d166b9?auto=format&fit=crop&w=800&q=80",
    price: "$250,000",
    location: "Downtown, NY"
  },
  {
    title: "Luxury Villa",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
    price: "$750,000",
    location: "Beverly Hills, CA"
  },
  {
    title: "Cozy Cottage",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
    price: "RS.180,000",
    location: "Asheville, NC"
  }
];

export default function FeaturedProperties() {
  return (
    <section id="properties" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10 text-blue-600">Featured Properties</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {properties.map((p, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img src={p.image} alt={p.title} className="h-56 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-gray-600">{p.location}</p>
                <p className="text-blue-600 font-bold mt-2">{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
