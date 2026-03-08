import React from "react";
import { Link, useLocation } from "react-router-dom";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Header({ transparent = false }: { transparent?: boolean }) {
  const location = useLocation();

  return (
    <header
      className={cn(
        "flex items-center justify-between whitespace-nowrap px-6 py-3 md:px-10 lg:px-40 z-50",
        transparent
          ? "absolute top-0 left-0 right-0 bg-transparent"
          : "sticky top-0 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md"
      )}
    >
      <Link to="/" className="flex items-center gap-3 text-primary">
        <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg overflow-hidden">
          <img
            alt="TailorTrip Logo"
            className="h-full w-full object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBODTA89Ong8gRmxIogX8dTCmtMeIaWp0J3-PgnS7-nliG5XEbftZB5k2rbbQTDYd2IJG7ARedGWLXBUShL-yxmau2fMjVj8Oe8h5t9jufvDwE5UXtx6TROEc83u_GsAIrpNTTJmKcPAFfQcdL_7X1On3c1pbhQ-PxY2OMfYKGq3Pqvv0dtD3O6nOAI8TK-QFISrDMxQxb-cvghBYcB5J9ZDa8pVcdznRdBRIwPlY-ia9yjCOJ_KjcuJ2CvE3avR4ssHSNsUvLXnk0"
          />
        </div>
        <h2 className="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight tracking-tight">
          TailorTrip
        </h2>
      </Link>

      {!transparent && (
        <div className="flex flex-1 justify-end gap-4 items-center">
          {location.pathname === "/recommendations" && (
            <label className="hidden md:flex flex-col flex-1 h-10 max-w-xl">
              <div className="flex w-full flex-1 items-stretch rounded-lg bg-slate-100 dark:bg-slate-800">
                <div className="text-slate-500 flex items-center justify-center pl-4">
                  <span className="material-symbols-outlined text-xl">
                    search
                  </span>
                </div>
                <input
                  className="flex w-full border-none bg-transparent focus:ring-0 px-4 text-base font-normal placeholder:text-slate-500 outline-none"
                  placeholder="Search destinations..."
                />
              </div>
            </label>
          )}

          <div className="flex gap-2">
            <Link
              to="/shortlist"
              className="flex items-center justify-center rounded-lg h-10 w-10 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">
                favorite
              </span>
            </Link>
            <Link
              to="/profile"
              className="size-10 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/10 overflow-hidden hover:opacity-80 transition-opacity"
            >
              <img
                alt="User Profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDAUcfQujPjKW_EwA5KgjRbOx7ObY5C7xzI_FylA8bJgC8rT7-9Ao5ecKj82fPTpd0veskPNUs2AbgmiRj-FBMDwzcu0bboIj7DS4q2VRhkcWysosMGs9Akubmg2DhJBAqq4gefsN5zEkbGG262aSNhOrRpjYRK6V1XlyUCZssOz5WTZqgdKBq_CNHVdH-0bTT6LMk-KY6pzVvIsKwMUl6T1eI8DlAYiyzVbuIFJzdg1222XkptTtS9ivdMQHPShWgn0AdAI6COOU"
              />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 px-6 lg:px-40 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-4">
          <div className="size-8 overflow-hidden">
            <img
              alt="TailorTrip Logo"
              className="w-full h-full object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBODTA89Ong8gRmxIogX8dTCmtMeIaWp0J3-PgnS7-nliG5XEbftZB5k2rbbQTDYd2IJG7ARedGWLXBUShL-yxmau2fMjVj8Oe8h5t9jufvDwE5UXtx6TROEc83u_GsAIrpNTTJmKcPAFfQcdL_7X1On3c1pbhQ-PxY2OMfYKGq3Pqvv0dtD3O6nOAI8TK-QFISrDMxQxb-cvghBYcB5J9ZDa8pVcdznRdBRIwPlY-ia9yjCOJ_KjcuJ2CvE3avR4ssHSNsUvLXnk0"
            />
          </div>
          <span className="font-bold">TailorTrip</span>
        </div>
        <div className="flex gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
          <Link to="/vibe" className="hover:text-primary">
            Explore
          </Link>
          <Link to="/recommendations" className="hover:text-primary">
            Trips
          </Link>
          <Link to="/shortlist" className="hover:text-primary">
            Shortlist
          </Link>
          <Link to="/profile" className="hover:text-primary">
            Profile
          </Link>
        </div>
        <div className="text-xs text-slate-500">
          © 2024 TailorTrip Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children, hideFooter = false, transparentHeader = false }: { children: React.ReactNode, hideFooter?: boolean, transparentHeader?: boolean }) {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display transition-colors duration-200">
      <Header transparent={transparentHeader} />
      <main className="flex-1 flex flex-col">{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}
