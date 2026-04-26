import { ArrowRight } from "lucide-react"
import projSolar from "../../assets/project-solar.jpg"
import projCctv from "../../assets/project-cctv.jpg"
import projInverter from "../../assets/project-inverter.jpg"
import projSmart from "../../assets/project-smart.jpg"


const PROJECTS = [
  {
    img: projSolar,
    title: "10kW Residential Solar",
    tag: "Solar",
    location: "Port Harcourt",
  },
  {
    img: projInverter,
    title: "Hybrid Inverter and Battery",
    tag: "Inverter",
    location: "GRA, PH",
  },
  {
    img: projCctv,
    title: "16-Camera CCTV Network",
    tag: "Security",
    location: "Lagos",
  },
  {
    img: projSmart,
    title: "Smart Home Automation",
    tag: "Smart Tech",
    location: "Abuja",
  },
]


function Projects() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title="Projects we’re proud of"
          desc="A glimpse at recent installations across Nigeria — from luxury homes to commercial facilities."
        />


        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-square overflow-hidden sm:aspect-video lg:aspect-4/3">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-green-500 px-2.5 py-1 text-xs font-semibold text-slate-950">
                  {item.tag}
                </span>
              </div>


              <div className="p-5">
                <h3 className="text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{item.location}</p>
              </div>
            </article>
          ))}
        </div>


        <div className="mt-10 text-center">
          <a
            href="/projects"
            className="inline-flex items-center rounded-lg border border-slate-300 px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-100"
          >
            See more projects <ArrowRight className="ml-2 h-4 w-4" />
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


export default Projects
