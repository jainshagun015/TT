import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "../components/Layout";
import { clsx } from "clsx";

const DESTINATIONS = [
  {
    id: "kyoto",
    name: "Kyoto, Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop",
    vibe: "Culture & History",
    rating: 4.9,
    price: "$$$",
    description: "Experience the timeless beauty of ancient temples, traditional tea houses, and stunning gardens.",
  },
  {
    id: "bali",
    name: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
    vibe: "Relaxation & Nature",
    rating: 4.8,
    price: "$$",
    description: "Unwind on pristine beaches, explore lush rice terraces, and discover vibrant local culture.",
  },
  {
    id: "rome",
    name: "Rome, Italy",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&auto=format&fit=crop",
    vibe: "History & Food",
    rating: 4.7,
    price: "$$$",
    description: "Walk through centuries of history and indulge in world-class culinary delights.",
  },
  {
    id: "banff",
    name: "Banff, Canada",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&auto=format&fit=crop",
    vibe: "Adventure & Nature",
    rating: 4.9,
    price: "$$$",
    description: "Immerse yourself in breathtaking mountain scenery and thrilling outdoor activities.",
  },
];

export default function Recommendations() {
  const [shortlist, setShortlist] = useState<string[]>([]);

  const toggleShortlist = (id: string) => {
    setShortlist((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  return (
    <Layout>
      <div className="flex flex-col flex-1 px-6 lg:px-40 py-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Top Picks for You
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Based on your selected vibes, here are some incredible destinations.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors font-medium">
              <span className="material-symbols-outlined text-xl">tune</span>
              Filters
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest) => {
            const isShortlisted = shortlist.includes(dest.id);
            return (
              <div
                key={dest.id}
                className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-800"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 z-10">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleShortlist(dest.id);
                      }}
                      className={clsx(
                        "p-2 rounded-full backdrop-blur-md transition-colors",
                        isShortlisted
                          ? "bg-red-500/90 text-white"
                          : "bg-black/20 text-white hover:bg-black/40"
                      )}
                    >
                      <span className={clsx("material-symbols-outlined block", isShortlisted && "font-variation-settings-'FILL'1")}>
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-sm font-medium">
                      {dest.vibe}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                      {dest.name}
                    </h3>
                    <div className="flex items-center gap-1 text-amber-500 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-md">
                      <span className="material-symbols-outlined text-sm font-variation-settings-'FILL'1">star</span>
                      <span className="text-sm font-bold">{dest.rating}</span>
                    </div>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-1 line-clamp-2">
                    {dest.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                    <span className="font-medium text-slate-500">{dest.price}</span>
                    <Link
                      to={`/destination/${dest.id}`}
                      className="text-primary font-semibold hover:text-primary/80 transition-colors flex items-center gap-1"
                    >
                      View Details
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
