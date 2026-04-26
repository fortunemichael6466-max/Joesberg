import { CheckCircle2 } from "lucide-react"
import projSolar from "../../assets/project-solar.jpg"
import projCctv from "../../assets/project-cctv.jpg"
import projInverter from "../../assets/project-inverter.jpg"
import projSmart from "../../assets/project-smart.jpg"


const WHY = [
  "Experienced, certified engineering team",
  "Tier-1, warranty-backed equipment",
  "Reliable, on-time project delivery",
  "Customer-first, transparent pricing",
  "Long-term solutions and maintenance",
  "Free site assessment and consultation",
]


function Why() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Why Choose Joesberg"
            title="Engineered for trust. Built to last."
            desc="We combine deep technical expertise with a customer-first approach so every install performs day-one and decade-ten."
            align="left"
          />


          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {WHY.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-green-600" />
                <span className="text-sm font-medium text-slate-900">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>


        <div className="relative">
          <div className="absolute inset-0 scale-105 rounded-3xl bg-linear-to-r from-green-300/20 to-green-500/20 blur-3xl" />
          <div className="relative grid grid-cols-2 gap-3">
            <img
              src={projSolar}
              alt="Solar panel installation"
              className="h-56 w-full rounded-2xl object-cover shadow-xl"
            />
            <img
              src={projInverter}
              alt="Inverter installation"
              className="mt-8 h-56 w-full rounded-2xl object-cover shadow-xl"
            />
            <img
              src={projCctv}
              alt="CCTV installation"
              className="h-56 w-full rounded-2xl object-cover shadow-xl"
            />
            <img
              src={projSmart}
              alt="Smart home installation"
              className="mt-8 h-56 w-full rounded-2xl object-cover shadow-xl"
            />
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


export default Why
