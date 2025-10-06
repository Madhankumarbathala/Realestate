export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0">
        <div>
          <h3 className="text-xl font-bold">DreamHomes Agency</h3>
          <p className="text-gray-400">123 Main St, New York, NY</p>
          <p className="text-gray-400">+1 (555) 987-6543</p>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-blue-500">Facebook</a>
          <a href="#" className="hover:text-blue-500">Instagram</a>
          <a href="#" className="hover:text-blue-500">Twitter</a>
        </div>
      </div>
      <p className="text-gray-500 text-center mt-6 text-sm">© 2025 DreamHomes. All rights reserved.</p>
    </footer>
  );
}
