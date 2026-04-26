import YICLogo from "../Assets/YIC_logo.png";

function Footer() {
  return (
    <footer id="footer-contact" className="border-t border-green-700 bg-emerald-900">
      <div className="mx-auto max-w-7xl px-6 py-10 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="max-w-2xl">
            <div className="h-[96px] w-full overflow-hidden">
              <img
                src={YICLogo}
                alt="YIC logo"
                className="block h-[150px] w-auto -translate-y-5 object-contain object-left object-top"
              />
            </div>
            <p className="mt-1 text-sm text-green-100 md:text-base">
              Empowering youth to innovate, collaborate, and lead impactful change.
            </p>
          </div>

          <nav className="md:justify-self-center">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-green-200">Quick Links</h4>
            <div className="mt-3 space-y-2 text-sm md:text-base">
              <a href="#home" className="block text-green-100 transition-all duration-300 hover:translate-x-1 hover:text-white">Home</a>
              <a href="#events" className="block text-green-100 transition-all duration-300 hover:translate-x-1 hover:text-white">Events</a>
              <a href="#projects" className="block text-green-100 transition-all duration-300 hover:translate-x-1 hover:text-white">Projects</a>
              <a href="#about-us" className="block text-green-100 transition-all duration-300 hover:translate-x-1 hover:text-white">About</a>
              <a href="#partner-universities" className="block text-green-100 transition-all duration-300 hover:translate-x-1 hover:text-white">Contact</a>
            </div>
          </nav>

          <div className="md:justify-self-end">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-green-200">Follow Us</h4>
            <div className="mt-3 flex items-center gap-4">
              <a href="https://www.linkedin.com/showcase/youth-innovation-challenge/posts/?feedView=all" target="_blank" rel="noreferrer" aria-label="YIC on LinkedIn" className="rounded-full border border-green-500/60 p-2.5 text-green-100 transition-all duration-300 hover:scale-110 hover:border-white hover:text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.06 2.06 0 1 0 5.3 7.12 2.06 2.06 0 0 0 5.25 3ZM20.44 13.54c0-3.47-1.85-5.08-4.32-5.08-1.99 0-2.88 1.09-3.37 1.86V8.5H9.37V20h3.38v-5.69c0-1.5.29-2.95 2.14-2.95 1.82 0 1.85 1.7 1.85 3.05V20h3.38v-6.46Z" /></svg>
              </a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="YIC on Facebook" className="rounded-full border border-green-500/60 p-2.5 text-green-100 transition-all duration-300 hover:scale-110 hover:border-white hover:text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.5-3.88 3.78-3.88 1.1 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.62.77-1.62 1.56V12h2.76l-.44 2.89h-2.32v6.99A10 10 0 0 0 22 12Z" /></svg>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="YIC on Instagram" className="rounded-full border border-green-500/60 p-2.5 text-green-100 transition-all duration-300 hover:scale-110 hover:border-white hover:text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm11.5 1.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /></svg>
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-green-700 pt-5 text-sm text-green-100">
          Copyright {new Date().getFullYear()} Youth Innovation Challenge (YIC). All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
