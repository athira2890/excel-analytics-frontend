import { Upload, BarChart3, User } from "lucide-react";

export default function Features() {
  const items = [
    { icon: <Upload size={40} />, title: "Upload Excel", desc: "Upload Excel files and parse data easily." },
    { icon: <BarChart3 size={40} />, title: "Interactive Charts", desc: "Generate 2D & 3D charts instantly." },
    { icon: <User size={40} />, title: "User Dashboard", desc: "Track history, downloads & AI insights." },
  ];

  return (
    <section className="py-16 bg-white">
      <h3 className="text-2xl font-bold text-center mb-12">Powerful Features</h3>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {items.map((f, i) => (
          <div key={i} className="flex flex-col items-center p-6 bg-gray-50 rounded-2xl shadow hover:shadow-lg">
            <div className="text-blue-600 mb-4">{f.icon}</div>
            <h4 className="text-lg font-semibold">{f.title}</h4>
            <p className="text-gray-500 text-center mt-2">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
