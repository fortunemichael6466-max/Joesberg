import {
  Sun,
  BatteryCharging,
  Camera,
  ShieldCheck,
  Cpu,
  Wrench,
  CheckCircle2,
  ArrowRight,
  Fence,
  DoorOpen,
  Radio,
  Flame,
  Droplets,
} from "lucide-react"


const SERVICES = [
  {
    icon: Sun,
    title: "Solar and Inverter Systems",
    desc: "Sales, installation and maintenance of solar power and inverter systems for homes, offices and industrial facilities.",
    features: [
      "Solar panels and inverter sales",
      "Professional installation",
      "Battery backup setup",
      "Maintenance and troubleshooting",
    ],
  },
  {
    icon: Fence,
    title: "Electric Fence",
    desc: "Reliable electric fencing solutions for residential, commercial and industrial security.",
    features: [
      "Perimeter security setup",
      "Fence energizer installation",
      "Fault checks and repairs",
      "Routine maintenance",
    ],
  },
  {
    icon: Radio,
    title: "Intercom Systems",
    desc: "Intercom installation and maintenance for homes, estates, offices and business facilities.",
    features: [
      "Audio and video intercom setup",
      "Gate communication systems",
      "Office intercom solutions",
      "Repairs and upgrades",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Access Control",
    desc: "Secure access control systems for managing entry into homes, offices, estates and restricted areas.",
    features: [
      "Card and keypad access",
      "Biometric access systems",
      "Door lock integration",
      "User setup and maintenance",
    ],
  },
  {
    icon: Camera,
    title: "CCTV Security Camera",
    desc: "Professional CCTV camera sales, installation and maintenance with remote viewing support.",
    features: [
      "Indoor and outdoor cameras",
      "DVR and NVR setup",
      "Mobile app remote viewing",
      "Night vision and motion alerts",
    ],
  },
  {
    icon: DoorOpen,
    title: "Remote Control Gate",
    desc: "Automated gate systems that improve convenience, access control and property security.",
    features: [
      "Sliding gate automation",
      "Swing gate automation",
      "Remote control setup",
      "Servicing and repairs",
    ],
  },
  {
    icon: Flame,
    title: "Fire Alarm Systems",
    desc: "Fire alarm system installation and maintenance for early warning and safety protection.",
    features: [
      "Smoke detector installation",
      "Alarm panel setup",
      "Emergency alert systems",
      "Testing and maintenance",
    ],
  },
  {
    icon: Droplets,
    title: "Solar Borehole",
    desc: "Solar-powered borehole solutions for reliable water supply with reduced electricity costs.",
    features: [
      "Solar pump setup",
      "Borehole power solutions",
      "Controller installation",
      "Maintenance support",
    ],
  },
  {
    icon: Cpu,
    title: "Smart Home Automation",
    desc: "Smart home automation systems that allow you control lighting, security and appliances with ease.",
    features: [
      "Smart lighting control",
      "App and remote control",
      "Security integration",
      "Custom automation setup",
    ],
  },
  {
    icon: Wrench,
    title: "Maintenance and Support",
    desc: "Ongoing servicing, fault diagnosis and technical support to keep your systems working properly.",
    features: [
      "Scheduled maintenance",
      "System diagnostics",
      "Emergency call-outs",
      "Repairs and upgrades",
    ],
  },
]


function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 py-20 text-white lg:py-28">
        <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-900 to-slate-950" />


        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium">
            What We Do
          </span>


          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Technical and industrial solutions that{" "}
            <span className="bg-linear-to-r from-green-300 to-green-500 bg-clip-text text-transparent">
              power, protect and automate
            </span>
          </h1>


          <p className="mt-5 text-lg text-slate-300">
            Joesberg Technical and Industrial Services provides sales,
            installation and maintenance for solar, inverter, security,
            automation and industrial systems.
          </p>
        </div>
      </section>


      <section className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 lg:grid-cols-2">
            {SERVICES.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-xl"
              >
                <div className="flex items-start gap-5">
                  <span className="flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-slate-900 text-white transition group-hover:bg-green-500 group-hover:text-slate-950">
                    <item.icon className="h-6 w-6" />
                  </span>


                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-900">
                      {item.title}
                    </h3>


                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.desc}
                    </p>


                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {item.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-slate-900"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-green-600" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Next Step"
            title="Tell us what you need"
            desc="Get a free assessment and tailored quote for sales, installation or maintenance."
          />


          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="/quote"
              className="inline-flex items-center rounded-lg bg-green-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-green-400"
            >
              Get a Quote <ArrowRight className="ml-2 h-5 w-5" />
            </a>


            <a
              href="/contact"
              className="inline-flex items-center rounded-lg border border-slate-300 px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-100"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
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


export default ServicesPage


