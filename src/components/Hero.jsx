import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="text-center py-20 bg-gray-50">
      <h2 className="text-4xl font-extrabold text-gray-900">Excel Analytics Platform</h2>
      <p className="mt-4 text-gray-600">
        Upload Excel files, generate interactive 2D/3D charts, and get AI-powered insights – all in one place.
      </p>
      <Link to="/upload">
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700">
          GET STARTED
        </button>
      </Link>
    </section>
  );
}
