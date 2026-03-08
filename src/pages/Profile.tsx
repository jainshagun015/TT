import { Layout } from "../components/Layout";
import { Link } from "react-router-dom";

export default function Profile() {
  return (
    <Layout>
      <div className="flex flex-col flex-1 px-6 lg:px-40 py-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <div className="w-full md:w-80 space-y-8">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm text-center">
              <div className="size-32 rounded-full mx-auto mb-6 bg-primary/20 border-4 border-white dark:border-slate-800 shadow-xl overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDAUcfQujPjKW_EwA5KgjRbOx7ObY5C7xzI_FylA8bJgC8rT7-9Ao5ecKj82fPTpd0veskPNUs2AbgmiRj-FBMDwzcu0bboIj7DS4q2VRhkcWysosMGs9Akubmg2DhJBAqq4gefsN5zEkbGG262aSNhOrRpjYRK6V1XlyUCZssOz5WTZqgdKBq_CNHVdH-0bTT6LMk-KY6pzVvIsKwMUl6T1eI8DlAYiyzVbuIFJzdg1222XkptTtS9ivdMQHPShWgn0AdAI6COOU"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-2xl font-bold mb-1">Alex Traveler</h2>
              <p className="text-slate-500 mb-6">alex@example.com</p>
              <button className="w-full py-3 rounded-xl font-bold bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                Edit Profile
              </button>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
              <nav className="space-y-2">
                <Link to="/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-medium">
                  <span className="material-symbols-outlined">person</span>
                  Personal Info
                </Link>
                <Link to="/shortlist" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 font-medium transition-colors">
                  <span className="material-symbols-outlined">favorite</span>
                  Saved Destinations
                </Link>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 font-medium transition-colors">
                  <span className="material-symbols-outlined">settings</span>
                  Preferences
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 font-medium transition-colors">
                  <span className="material-symbols-outlined">logout</span>
                  Sign Out
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-8">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-2xl font-bold mb-6">Travel Preferences</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-slate-900 dark:text-white mb-3">Favorite Vibes</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm">Culture & History</span>
                    <span className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm">Nature</span>
                    <span className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm">Food & Drink</span>
                    <button className="px-4 py-2 rounded-full border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 hover:border-primary hover:text-primary transition-colors font-medium text-sm flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">add</span>
                      Add Vibe
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-white mb-3">Budget Preference</h4>
                    <select className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/50">
                      <option>Budget ($)</option>
                      <option selected>Moderate ($$)</option>
                      <option>Luxury ($$$)</option>
                    </select>
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-white mb-3">Travel Style</h4>
                    <select className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/50">
                      <option>Solo</option>
                      <option selected>Couple</option>
                      <option>Family</option>
                      <option>Group</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Past Trips</h3>
                <button className="text-primary font-medium hover:underline">View All</button>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                  <div className="size-16 rounded-xl overflow-hidden shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&auto=format&fit=crop"
                      alt="Paris"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg">Paris, France</h4>
                    <p className="text-slate-500 text-sm">Oct 12 - Oct 18, 2023</p>
                  </div>
                  <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                  <div className="size-16 rounded-xl overflow-hidden shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&auto=format&fit=crop"
                      alt="London"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg">London, UK</h4>
                    <p className="text-slate-500 text-sm">May 05 - May 10, 2023</p>
                  </div>
                  <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
