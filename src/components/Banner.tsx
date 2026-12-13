import bannerImage from "../assets/banner-stack.png";


export default function Banner() {
  return (
    <section id="home" className="scroll-mt-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div>
          <h1 className="font-extrabold text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Build Your Ideal
            <span className="block text-brand-gradient">Development Stack</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Explore frontend, backend, database, and tooling options, compare them side by side,
            and put together the stack that fits your next project.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#technologies"
              className="rounded-md bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >

              Explore Technologies
            </a>
            
            <a
              href="#about"
              className="rounded-md border border-slate-200 px-8 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Learn More
            </a>
          </div>
        </div>

        <img
          src={bannerImage}
          alt="Layered illustration of a development stack"
          className="mx-auto w-64 sm:w-80 lg:w-[26rem] lg:justify-self-end"
        />
      </div>
    </section>
  );
}
