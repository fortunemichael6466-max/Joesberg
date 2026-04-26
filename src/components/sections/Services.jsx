import {
  Sun,
  Zap,
  Camera,
  ShieldCheck,
  Cpu,
  ArrowRight,
  BatteryCharging,
} from "lucide-react"


const SERVICES = [
  {
    icon: Sun,
    title: "Solar Installation",
    desc: "Rooftop and ground-mount solar systems sized for your load.",
  },
  {
    icon: BatteryCharging,
    title: "Inverter Systems",
    desc: "Hybrid inverters and lithium battery backup that just work.",
  },
  {
    icon: Camera,
    title: "CCTV Installation",
    desc: "HD and 4K surveillance with mobile remote viewing.",
  },
  {
    icon: ShieldCheck,
    title: "Security Systems",
    desc: "Alarms, access control and intruder detection.",
  },
  {
    icon: Cpu,
    title: "Smart Technology",
    desc: "Automate lighting, climate, energy and security.",
  },
  {
    icon: Zap,
    title: "Maintenance and Support",
    desc: "Scheduled servicing and rapid response support.",
  },
]


function Services() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete energy, security and tech solutions"
          desc="From solar arrays to smart-home automation, we design, install and support every system end-to-end."
        />


        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-xl"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white transition group-hover:bg-green-500 group-hover:text-slate-950">
                <item.icon className="h-6 w-6" />
              </span>


              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {item.title}
              </h3>


              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>


        <div className="mt-10 text-center">
          <a
            href="/services"
            className="inline-flex items-center rounded-lg bg-slate-900 px-6 py-3 font-medium text-white transition hover:bg-slate-800"
          >
            View all services <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}


function SectionHeading({ eyebrow, title, desc }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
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


export default Services
