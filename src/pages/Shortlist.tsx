import { Link } from "react-router-dom";
import { Layout } from "../components/Layout";

const SHORTLISTED = [
  {
    id: "kyoto",
    name: "Kyoto, Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop",
    vibe: "Culture & History",
    rating: 4.9,
    price: "$$$",
    savedAt: "2 days ago",
  },
  {
    id: "bali",
    name: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
    vibe: "Relaxation & Nature",
    rating: 4.8,
    price: "$$",
    savedAt: "1 week ago",
  },
];

export default function Shortlist() {
  return (
    <Layout>
      <div className="flex flex-col flex-1 px-6 lg:px-40 py-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Your Shortlist
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Destinations you've saved for future trips.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
              {SHORTLISTED.length} Saved
            </span>
          </div>
        </div>

        {SHORTLISTED.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700">
            <div className="size-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-4xl">favorite_border</span>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Your shortlist is empty</h2>
              <p className="text-slate-500 max-w-md mx-auto">
                Explore destinations and tap the heart icon to save them here for later.
              </p>
            </div>
            <Link
              to="/recommendations"
              className="px-8 py-4 rounded-full font-bold bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30"
            >
              Explore Destinations
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SHORTLISTED.map((dest) => (
              <div
                key={dest.id}
                className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-800"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 z-10">
                    <button
                      className="p-2 rounded-full bg-red-500/90 text-white backdrop-blur-md transition-colors hover:bg-red-500"
                    >
                      <span className="material-symbols-outlined block font-variation-settings-'FILL'1">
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
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                      {dest.name}
                    </h3>
                    <div className="flex items-center gap-1 text-amber-500 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-md">
                      <span className="material-symbols-outlined text-sm font-variation-settings-'FILL'1">star</span>
                      <span className="text-sm font-bold">{dest.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900 dark:text-white">{dest.price}</span>
                      <span className="text-xs text-slate-500">Saved {dest.savedAt}</span>
                    </div>
                    <Link
                      to={`/destination/${dest.id}`}
                      className="text-primary font-semibold hover:text-primary/80 transition-colors flex items-center gap-1 bg-primary/10 px-4 py-2 rounded-lg"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
