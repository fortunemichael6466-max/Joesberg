import { ShieldCheck, Wrench, Award, Sparkles } from "lucide-react"


const TRUST = [
  {
    icon: ShieldCheck,
    title: "Reliable Solutions",
    desc: "Battle-tested systems built for Nigerian conditions.",
  },
  {
    icon: Wrench,
    title: "Professional Installation",
    desc: "Certified engineers, neat workmanship, full testing.",
  },
  {
    icon: Award,
    title: "Trusted Service",
    desc: "Long-term partnerships with hundreds of clients.",
  },
  {
    icon: Sparkles,
    title: "Quality Equipment",
    desc: "Tier-1 panels, inverters, batteries and cameras.",
  },
]


function Trust() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {TRUST.map((item) => (
          <div key={item.title} className="flex items-start gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
              <item.icon className="h-5 w-5" />
            </span>


            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}


export default Trust
