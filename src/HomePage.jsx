import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center p-6 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/47/07/4f/47074fdd96031e73def7ea6c00bb6210.jpg')",
      }}
    >
      {/* Dark overlay for better contrast */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Frosted glass card */}
      <div className="relative w-full max-w-4xl p-12 rounded-2xl shadow-lg backdrop-blur-lg bg-white/20 border border-white/30 text-white text-center">
        <h1 className="text-5xl font-bold mb-6 drop-shadow-lg">
          Pet Dog Breed Manager
        </h1>
        <p className="text-lg mb-8 max-w-xl mx-auto drop-shadow-md">
          Welcome to our Pet Care Startup!<br />
          Organize your favorite dog breeds with ease.
        </p>
        <Link
          to="/breeds"
          className="bg-white text-green-700 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-200 transition-shadow shadow-md"
        >
          Get Started →
        </Link>
      </div>
    </div>
  );
}
