import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Layout } from "../components/Layout";
import { clsx } from "clsx";

const DESTINATIONS = {
  kyoto: {
    name: "Kyoto, Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1600&auto=format&fit=crop",
    vibe: "Culture & History",
    rating: 4.9,
    price: "$$$",
    description: "Experience the timeless beauty of ancient temples, traditional tea houses, and stunning gardens.",
    highlights: ["Fushimi Inari Shrine", "Kinkaku-ji (Golden Pavilion)", "Arashiyama Bamboo Grove"],
    bestTime: "Spring (March-May) or Autumn (September-November)",
  },
  bali: {
    name: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&auto=format&fit=crop",
    vibe: "Relaxation & Nature",
    rating: 4.8,
    price: "$$",
    description: "Unwind on pristine beaches, explore lush rice terraces, and discover vibrant local culture.",
    highlights: ["Ubud Monkey Forest", "Tegallalang Rice Terrace", "Uluwatu Temple"],
    bestTime: "Dry Season (April-October)",
  },
  rome: {
    name: "Rome, Italy",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1600&auto=format&fit=crop",
    vibe: "History & Food",
    rating: 4.7,
    price: "$$$",
    description: "Walk through centuries of history and indulge in world-class culinary delights.",
    highlights: ["Colosseum", "Vatican Museums", "Trevi Fountain"],
    bestTime: "Spring (April-June) or Autumn (September-October)",
  },
  banff: {
    name: "Banff, Canada",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1600&auto=format&fit=crop",
    vibe: "Adventure & Nature",
    rating: 4.9,
    price: "$$$",
    description: "Immerse yourself in breathtaking mountain scenery and thrilling outdoor activities.",
    highlights: ["Lake Louise", "Moraine Lake", "Banff Gondola"],
    bestTime: "Summer (June-August) or Winter (December-March)",
  },
};

export default function Destination() {
  const { id } = useParams<{ id: string }>();
  const [isShortlisted, setIsShortlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "itinerary" | "tips">("overview");

  const dest = DESTINATIONS[id as keyof typeof DESTINATIONS];

  if (!dest) {
    return (
      <Layout>
        <div className="flex-1 flex items-center justify-center">
          <h1 className="text-2xl font-bold">Destination not found</h1>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col flex-1 px-6 lg:px-40 py-12 max-w-7xl mx-auto w-full">
        <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden mb-12 shadow-2xl">
          <img
            src={dest.image}
            alt={dest.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-4">
              <span className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-white text-sm font-medium border border-white/30">
                {dest.vibe}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                {dest.name}
              </h1>
              <div className="flex items-center gap-4 text-white/90">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-amber-400 font-variation-settings-'FILL'1">star</span>
                  <span className="font-bold">{dest.rating}</span>
                </div>
                <span className="w-1 h-1 rounded-full bg-white/50" />
                <span>{dest.price}</span>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setIsShortlisted(!isShortlisted)}
                className={clsx(
                  "flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all backdrop-blur-md border",
                  isShortlisted
                    ? "bg-red-500/90 text-white border-red-500/50 hover:bg-red-500"
                    : "bg-white/10 text-white border-white/30 hover:bg-white/20"
                )}
              >
                <span className={clsx("material-symbols-outlined", isShortlisted && "font-variation-settings-'FILL'1")}>
                  favorite
                </span>
                {isShortlisted ? "Saved" : "Save"}
              </button>
              <button className="flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-primary text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/30">
                <span className="material-symbols-outlined">map</span>
                Plan Trip
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div className="flex gap-8 border-b border-slate-200 dark:border-slate-800">
              {["overview", "itinerary", "tips"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={clsx(
                    "pb-4 text-lg font-bold capitalize transition-colors relative",
                    activeTab === tab
                      ? "text-primary"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
                  )}
                >
                  {tab}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />
                  )}
                </button>
              ))}
            </div>

            {activeTab === "overview" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div>
                  <h2 className="text-2xl font-bold mb-4">About {dest.name}</h2>
                  <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                    {dest.description}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3 mb-4 text-primary">
                      <span className="material-symbols-outlined text-2xl">calendar_month</span>
                      <h3 className="font-bold text-lg text-slate-900 dark:text-white">Best Time to Visit</h3>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400">{dest.bestTime}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3 mb-4 text-primary">
                      <span className="material-symbols-outlined text-2xl">wb_sunny</span>
                      <h3 className="font-bold text-lg text-slate-900 dark:text-white">Weather</h3>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400">Mild winters, hot summers. Check forecast before packing.</p>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-6">Top Highlights</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {dest.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-colors">
                        <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                          {i + 1}
                        </div>
                        <span className="font-medium">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === "itinerary" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between bg-primary/5 border border-primary/20 p-6 rounded-2xl">
                  <div>
                    <h3 className="font-bold text-lg text-primary mb-1">AI Itinerary Optimizer</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Let AI create a personalized day-by-day plan based on your preferences.</p>
                  </div>
                  <button className="px-6 py-2 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition-colors">
                    Generate
                  </button>
                </div>
                
                <div className="space-y-6">
                  {[1, 2, 3].map((day) => (
                    <div key={day} className="relative pl-8 pb-8 border-l-2 border-slate-200 dark:border-slate-800 last:border-0 last:pb-0">
                      <div className="absolute top-0 left-[-9px] size-4 rounded-full bg-primary ring-4 ring-white dark:ring-slate-900" />
                      <h3 className="font-bold text-xl mb-4">Day {day}</h3>
                      <div className="space-y-4">
                        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="material-symbols-outlined text-slate-400 text-sm">schedule</span>
                            <span className="text-sm font-medium text-slate-500">Morning</span>
                          </div>
                          <p className="font-medium">{dest.highlights[0]}</p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="material-symbols-outlined text-slate-400 text-sm">schedule</span>
                            <span className="text-sm font-medium text-slate-500">Afternoon</span>
                          </div>
                          <p className="font-medium">{dest.highlights[1]}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === "tips" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/50 p-6 rounded-2xl flex gap-4">
                  <span className="material-symbols-outlined text-amber-500 text-3xl">lightbulb</span>
                  <div>
                    <h3 className="font-bold text-amber-900 dark:text-amber-500 mb-2">Local Custom</h3>
                    <p className="text-amber-800/80 dark:text-amber-500/80">Always carry some cash, as smaller vendors might not accept credit cards.</p>
                  </div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-900/50 p-6 rounded-2xl flex gap-4">
                  <span className="material-symbols-outlined text-blue-500 text-3xl">directions_bus</span>
                  <div>
                    <h3 className="font-bold text-blue-900 dark:text-blue-500 mb-2">Transportation</h3>
                    <p className="text-blue-800/80 dark:text-blue-500/80">The public transit system is highly efficient. Consider getting a multi-day pass.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl sticky top-24">
              <h3 className="text-2xl font-bold mb-6">Trip Summary</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">flight_takeoff</span>
                    Flights
                  </span>
                  <span className="font-medium">From $450</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">hotel</span>
                    Hotels
                  </span>
                  <span className="font-medium">From $120/night</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">local_activity</span>
                    Activities
                  </span>
                  <span className="font-medium">Est. $50/day</span>
                </div>
              </div>
              <button className="w-full py-4 rounded-xl font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors">
                Check Availability
              </button>
              <p className="text-center text-sm text-slate-500 mt-4">
                Prices are estimates and subject to change.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
