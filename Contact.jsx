import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  ArrowRight,
} from "lucide-react"
import { SITE, telLink, whatsappLink } from "../lib/site"


const CHANNELS = [
  {
    icon: Phone,
    title: "Call Us",
    value: SITE.phone,
    href: telLink,
    accent: "Available Mon–Sat",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Chat instantly",
    href: whatsappLink(),
    accent: "Fastest response",
  },
  {
    icon: Mail,
    title: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    accent: "Reply within 24h",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    value: SITE.address,
    href: "#",
    accent: "Office hours apply",
  },
]


function ContactPage() {
  return (
    <>
      <section className="bg-slate-950 py-20 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium">
            Get in Touch
          </span>


          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            We’re here to{" "}
            <span className="bg-linear-to-r from-green-300 to-green-500 bg-clip-text text-transparent">
              help
            </span>
          </h1>


          <p className="mt-5 text-lg text-slate-300">
            Reach our team for enquiries, technical questions or to book a free
            site assessment.
          </p>
        </div>
      </section>


      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CHANNELS.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-xl"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white transition group-hover:bg-green-500 group-hover:text-slate-950">
                  <item.icon className="h-6 w-6" />
                </span>


                <h3 className="mt-5 text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-slate-900">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{item.accent}</p>
              </a>
            ))}
          </div>


          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">
                Office Hours
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                When you can reach us at the office.
              </p>


              <ul className="mt-6 space-y-3">
                {[
                  ["Monday – Friday", "8:00 AM – 6:00 PM"],
                  ["Saturday", "9:00 AM – 4:00 PM"],
                  ["Sunday", "Closed (emergency support only)"],
                ].map(([day, time]) => (
                  <li
                    key={day}
                    className="flex items-center justify-between border-b border-slate-200 pb-3 text-sm last:border-0"
                  >
                    <span className="flex items-center gap-2 font-medium text-slate-900">
                      <Clock className="h-4 w-4 text-green-600" />
                      {day}
                    </span>
                    <span className="text-slate-500">{time}</span>
                  </li>
                ))}
              </ul>
            </div>


            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <iframe
                title="Joesberg Services location"
                src="https://www.google.com/maps?q=Old+GRA,+Port+Harcourt,+Nigeria&output=embed"
                className="h-full min-h-80 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>


          <div className="mt-14 rounded-3xl bg-slate-950 p-10 text-center text-white sm:p-14">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to get started?
            </h2>


            <p className="mx-auto mt-3 max-w-xl text-slate-300">
              Request a free quote and our team will reach out within 24 hours.
            </p>


            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="/quote"
                className="inline-flex items-center rounded-lg bg-green-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-green-400"
              >
                Get a Quote <ArrowRight className="ml-2 h-5 w-5" />
              </a>


              <a
                href={telLink}
                className="inline-flex items-center rounded-lg border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/10"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}


export default ContactPage


