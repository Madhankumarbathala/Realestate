export default function Hero() {
  return (
    <section id="home" className="h-screen flex flex-col justify-center items-center bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center text-white text-center">
      <div className="bg-black bg-opacity-50 p-8 rounded-xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Home</h2>
        <p className="text-lg mb-6">Discover luxury apartments and dream houses with us.</p>
        <a href="#properties" className="bg-blue-600 px-6 py-3 rounded-full text-lg hover:bg-blue-700 transition">Explore Now</a>
      </div>
    </section>
  );
}
