import Logo from "./Logo";

const linkGroups = [
  { title: "Product", links: ["Home", "Technologies", "Projects"] },
  { title: "Company", links: ["About", "Contact", "Careers"] },
  { title: "Legal", links: ["Privacy Policy", "Terms of Service"] },
];

const socials = ["GitHub", "Twitter", "LinkedIn"];

export default function Footer() {
  return (
    <footer id="contact" className="mt-20 border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Curated tools, technologies, and resources for developers building modern software.
            </p>
            <div className="mt-5 flex gap-4 text-sm font-medium text-slate-700">
              {socials.map((name) => (
                <a key={name} href="#" className="hover:text-brand-pink">
                  {name}
                </a>
              ))}
            </div>
          </div>

          {linkGroups.map(({ title, links }) => (
            <div key={title}>
              <h4 className="text-sm font-bold uppercase tracking-wide">{title}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-500 hover:text-brand-pink">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-100 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Dev Stack. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-pink">
              Privacy
            </a>
            <a href="#" className="hover:text-brand-pink">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
