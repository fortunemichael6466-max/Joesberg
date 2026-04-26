import { ArrowRight, MapPin } from "lucide-react"
import projSolar from "../assets/project-solar.jpg"
import projSolar1 from "../assets/project-solar1.jpg"
import projCctv from "../assets/project-cctv.jpg"
import projInverter from "../assets/project-inverter.jpg"
import projSmart from "../assets/project-smart.jpg"


const PROJECTS = [
  {
    img: projSolar,
    title: "10kW Residential Solar System",
    tag: "Solar",
    location: "Port Harcourt",
    desc: "Full rooftop solar deployment powering a 5-bedroom home with 90% grid independence.",
  },
  {
    img: projInverter,
    title: "Hybrid Inverter and Lithium Backup",
    tag: "Inverter",
    location: "Old GRA, Port Harcourt",
    desc: "96kVA hybrid inverter with 375kWh lithium battery delivering 24/7 backup power.",
  },
  {
    img: projCctv,
    title: "16-Camera Commercial CCTV",
    tag: "Security",
    location: "Lagos",
    desc: "Enterprise-grade surveillance with 4K cameras, NVR storage and mobile remote viewing.",
  },
  {
    img: projSmart,
    title: "Smart Home Automation Suite",
    tag: "Smart Tech",
    location: "Abuja",
    desc: "Integrated lighting, climate, security and audio control across an entire residence.",
  },
  {
    img: projSolar1,
    title: "Commercial Solar — 25kW",
    tag: "Solar",
    location: "Owerri",
    desc: "Office complex solar array reducing diesel consumption by over 70%.",
  },
  {
    img: projCctv,
    title: "Estate-wide Security Network",
    tag: "Security",
    location: "Port Harcourt",
    desc: "Perimeter alarm plus 32-camera CCTV deployment across a residential estate.",
  },
]


function ProjectsPage() {
  return (
    <>
      <section className="bg-slate-950 py-20 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium">
            Our Portfolio
          </span>


          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Projects{" "}
            <span className="bg-linear-to-r from-green-300 to-green-500 bg-clip-text text-transparent">
              we’ve delivered
            </span>
          </h1>


          <p className="mt-5 text-lg text-slate-300">
            A snapshot of recent installations completed by our engineering
            team across Nigeria.
          </p>
        </div>
      </section>


      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((item, index) => (
              <article
                key={index}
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


                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>


                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </p>


                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>


          <div className="mt-14 rounded-3xl bg-slate-950 p-10 text-center text-white sm:p-14">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Have a project in mind?
            </h2>


            <p className="mx-auto mt-3 max-w-xl text-slate-300">
              Let’s discuss your requirements and design the perfect solution.
            </p>


            <div className="mt-6 flex justify-center">
              <a
                href="/quote"
                className="inline-flex items-center rounded-lg bg-green-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-green-400"
              >
                Start your project <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}


export default ProjectsPage
