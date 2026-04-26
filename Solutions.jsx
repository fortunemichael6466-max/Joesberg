import {
  Zap,
  ShieldCheck,
  Cpu,
  Home as HomeIcon,
  Building2,
  BatteryCharging,
} from "lucide-react"


const SOLUTIONS = [
  {
    icon: Zap,
    title: "Reduce electricity costs",
    desc: "Slash diesel and grid bills by up to 70% with solar.",
  },
  {
    icon: ShieldCheck,
    title: "Improve security",
    desc: "Round-the-clock surveillance and instant alerts.",
  },
  {
    icon: BatteryCharging,
    title: "Reliable power supply",
    desc: "Seamless backup with less downtime.",
  },
  {
    icon: Cpu,
    title: "Smart living",
    desc: "Control your home or office from anywhere.",
  },
]


function Solutions() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Solutions"
              title="For Homes and Businesses"
              desc="Whether you're protecting a family residence or scaling an enterprise, we deliver dependable systems that pay for themselves."
              align="left"
            />


            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800">
                <HomeIcon className="h-4 w-4 text-green-600" />
                Residential
              </span>


              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800">
                <Building2 className="h-4 w-4 text-green-600" />
                Commercial
              </span>
            </div>


            <div className="mt-8">
              <a
                href="/quote"
                className="inline-flex items-center rounded-lg bg-green-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-green-400"
              >
                Request a Free Assessment
              </a>
            </div>
          </div>


          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {SOLUTIONS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-700">
                  <item.icon className="h-5 w-5" />
                </span>


                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {item.title}
                </h3>


                <p className="mt-1.5 text-sm text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


function SectionHeading({ eyebrow, title, desc, align = "center" }) {
  return (
    <div
      className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-green-700">
        {eyebrow}
      </span>


      <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
        {title}
      </h2>


      {desc && (
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          {desc}
        </p>
      )}
    </div>
  )
}


export default Solutions
