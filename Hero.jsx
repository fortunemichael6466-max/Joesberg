import { Sun, ArrowRight } from "lucide-react"
import heroImg from "../../assets/hero-solar.webp"


function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 opacity-30">
        <img
          src={heroImg}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-900/90 to-slate-950/80" />
      </div>


      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-32">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white/90">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Trusted Solar and Tech Partner — Port Harcourt, Nigeria
          </span>


          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Powering Your World with{" "}
            <span className="bg-linear-to-r from-green-300 to-green-500 bg-clip-text text-transparent">
              Smart Solutions
            </span>
          </h1>


          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200">
            Solar energy, security systems and smart technology you can trust
            for your home and business.
          </p>


          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="/quote"
              className="inline-flex items-center rounded-lg bg-green-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-green-400"
            >
              Get a Quote <ArrowRight className="ml-2 h-5 w-5" />
            </a>


            <a
              href="/contact"
              className="inline-flex items-center rounded-lg border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/10"
            >
              Contact Us
            </a>
          </div>


          <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
            <Stat value="500+" label="Projects Delivered" />
            <Stat value="10+ Yrs" label="Industry Experience" />
            <Stat value="24/7" label="Customer Support" />
          </div>
        </div>


        <div className="hidden lg:col-span-5 lg:block">
          <div className="relative">
            <div className="absolute inset-0 scale-105 rounded-3xl bg-linear-to-r from-green-300/20 to-green-500/20 blur-3xl" />


            <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <img
                src={heroImg}
                alt="Solar-powered home in Nigeria at twilight"
                loading="lazy"
                className="h-96 w-full object-cover xl:h-screen"
              />


              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-slate-950/70 p-4 backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-400 text-slate-950">
                    <Sun className="h-5 w-5" />
                  </span>


                  <div>
                    <div className="text-sm font-semibold">
                      Smart Solar Installation
                    </div>
                    <div className="text-xs text-white/70">
                      Installation in Port Harcourt
                    </div>
                  </div>
                </div>
              </div>
            </div>


          </div>
        </div>
      </div>
    </section>
  )
}


function Stat({ value, label }) {
  return (
    <div>
      <div className="text-2xl font-bold text-green-400 sm:text-3xl">
        {value}
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-white/60">
        {label}
      </div>
    </div>
  )
}


export default Hero
