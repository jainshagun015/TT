import { Link } from "react-router-dom";
import { Layout } from "../components/Layout";

export default function Landing() {
  return (
    <Layout hideFooter transparentHeader>
      <div className="relative flex-1 flex flex-col justify-center items-center px-6 lg:px-40 min-h-screen">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"
            alt="Travel background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="max-w-3xl text-center space-y-8 mt-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Your next adventure, <br />
            <span className="text-primary-light">tailored</span> for you.
          </h1>
          <p className="text-lg md:text-xl text-slate-200 font-medium max-w-2xl mx-auto">
            Discover destinations that match your vibe, optimize your itinerary,
            and create unforgettable memories with AI-powered travel planning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link
              to="/vibe"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-bold text-lg transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/30"
            >
              Start Planning
            </Link>
            <Link
              to="/recommendations"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-colors"
            >
              Explore Destinations
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
