export default function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-10">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center py-4">
        <h1 className="text-2xl font-bold text-blue-600">DreamHomes</h1>
        <ul className="hidden md:flex space-x-8 text-lg">
          <li><a href="#home" className="hover:text-blue-600">Home</a></li>
          <li><a href="#properties" className="hover:text-blue-600">Properties</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
