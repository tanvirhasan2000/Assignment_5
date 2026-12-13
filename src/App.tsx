import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import TechnologyCard from "./components/TechnologyCard";
import StackPanel from "./components/StackPanel";
import Footer from "./components/Footer";
import { useTechnologies } from "./hooks/useTechnologies";
import type { Technology } from "./types/technology";

export default function App() {
  const { technologies, loading, error } = useTechnologies();
  const [stack, setStack] = useState<Technology[]>([]);

  const handleAdd = (tech: Technology) => {
    if (stack.some((item) => item.id === tech.id)) {
      toast.warn(`${tech.name} is already in your stack`);
      return;
    }
    setStack((prev) => [...prev, tech]);
    toast.success(`${tech.name} added to your stack`);
  };

  const handleRemove = (tech: Technology) => {
    setStack((prev) => prev.filter((item) => item.id !== tech.id));
    toast.info(`${tech.name} removed from your stack`);
  };

  const handleRemoveAll = () => {
    setStack([]);
    toast.info("Your stack has been cleared");
  };

  return (
    <>
      <Navbar />
      <main>
        <Banner />

        <section id="technologies" className="mx-auto max-w-7xl scroll-mt-20 px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight">
            Explore the <span className="text-brand-gradient">Technologies</span>
          </h2>
          <p className="mt-2 text-slate-500">Pick one technology per category to build your ideal stack.</p>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_300px] lg:items-start">
         
            <div className="order-first lg:sticky lg:top-24 lg:order-last">
              <StackPanel stack={stack} onRemove={handleRemove} onRemoveAll={handleRemoveAll} />
            </div>

            {loading ? (
              <div className="flex items-center justify-center gap-3 py-20 text-slate-500">
                <span className="loading loading-spinner loading-md" />
                Loading technologies...
              </div>
            ) : error ? (
              <p className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-600">
                Could not load technologies: {error}
              </p>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {technologies.map((tech) => (
                  <TechnologyCard
                    key={tech.id}
                    technology={tech}
                    isAdded={stack.some((item) => item.id === tech.id)}
                    onAdd={handleAdd}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <ToastContainer position="top-right" autoClose={2500} limit={3} pauseOnHover />
    </>
  );
}
