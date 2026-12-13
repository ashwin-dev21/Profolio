import logo from "../../assets/logo.png";

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-slate-200/80 bg-linear-to-b from-slate-50/70 to-blue-50/40 text-sm text-slate-600">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 lg:px-16">
        {/* Top Row: Brand + Navigation */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="space-y-3 md:col-span-5">
            <a href="/" className="inline-block">
              <img src={logo} alt="Portfolio logo" className="h-8 w-auto" />
            </a>
              <p className="max-w-xs text-sm leading-relaxed text-slate-600">
                Modern, <span className="font-medium text-blue-600">job-ready</span> resumes
                crafted in minutes—zero formatting headaches.
              </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/in/ashwin-khadka-96a7362b8"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition hover:border-blue-200 hover:text-blue-600"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@Ashwin_21"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition hover:border-red-200 hover:text-red-600"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Product
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a href="/" className="transition hover:text-blue-600">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/" className="transition hover:text-blue-600">
                    Templates
                  </a>
                </li>
                <li>
                  <a href="/" className="transition hover:text-blue-600">
                    Support
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Resources
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a href="/" className="transition hover:text-blue-600">
                    About
                  </a>
                </li>
                <li>
                  <a href="/" className="transition hover:text-blue-600">
                    Blogs
                  </a>
                </li>
                <li>
                  <a href="/" className="transition hover:text-blue-600">
                    Community
                  </a>
                </li>
                <li>
                  <a
                    href="/"
                    className="inline-flex items-center gap-1.5 transition hover:text-blue-600"
                  >
                    Careers
                    <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-medium text-white">
                      Hiring
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Legal
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a href="/" className="transition hover:text-blue-600">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="/" className="transition hover:text-blue-600">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Resume Builder. All rights reserved.</p>
          <p>Crafted by Ashwin Khadka</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;