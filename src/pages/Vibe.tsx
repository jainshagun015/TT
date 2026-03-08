import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "../components/Layout";
import { clsx } from "clsx";

const VIBES = [
  { id: "adventure", label: "Adventure", icon: "hiking", image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800&auto=format&fit=crop" },
  { id: "relaxation", label: "Relaxation", icon: "spa", image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&auto=format&fit=crop" },
  { id: "culture", label: "Culture", icon: "museum", image: "https://images.unsplash.com/photo-1518398046578-8cca57782e17?w=800&auto=format&fit=crop" },
  { id: "food", label: "Food & Drink", icon: "restaurant", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop" },
  { id: "nature", label: "Nature", icon: "forest", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop" },
  { id: "city", label: "City Life", icon: "location_city", image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&auto=format&fit=crop" },
];

export default function Vibe() {
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);
  const navigate = useNavigate();

  const toggleVibe = (id: string) => {
    setSelectedVibes((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selectedVibes.length > 0) {
      navigate("/recommendations");
    }
  };

  return (
    <Layout>
      <div className="flex flex-col flex-1 px-6 lg:px-40 py-12 max-w-7xl mx-auto w-full">
        <div className="space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
            What's your travel vibe?
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            Select one or more vibes to help us tailor the perfect destination
            recommendations for your next trip.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {VIBES.map((vibe) => {
            const isSelected = selectedVibes.includes(vibe.id);
            return (
              <button
                key={vibe.id}
                onClick={() => toggleVibe(vibe.id)}
                className={clsx(
                  "group relative h-64 rounded-2xl overflow-hidden text-left transition-all duration-300",
                  isSelected ? "ring-4 ring-primary ring-offset-4 dark:ring-offset-slate-900" : "hover:shadow-xl hover:-translate-y-1"
                )}
              >
                <img
                  src={vibe.image}
                  alt={vibe.label}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={clsx(
                  "absolute inset-0 transition-colors duration-300",
                  isSelected ? "bg-primary/40" : "bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:bg-black/40"
                )} />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="flex items-center gap-3 text-white">
                    <span className="material-symbols-outlined text-3xl">
                      {vibe.icon}
                    </span>
                    <h3 className="text-2xl font-bold">{vibe.label}</h3>
                  </div>
                </div>
                {isSelected && (
                  <div className="absolute top-4 right-4 bg-white text-primary rounded-full p-1 shadow-lg">
                    <span className="material-symbols-outlined text-xl block">
                      check_circle
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex justify-end sticky bottom-6 z-10">
          <button
            onClick={handleContinue}
            disabled={selectedVibes.length === 0}
            className={clsx(
              "px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg flex items-center gap-2",
              selectedVibes.length > 0
                ? "bg-primary text-white hover:bg-primary/90 hover:scale-105 active:scale-95 shadow-primary/30"
                : "bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed"
            )}
          >
            Show Recommendations
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
    </Layout>
  );
}
