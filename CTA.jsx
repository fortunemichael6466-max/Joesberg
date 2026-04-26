import { Users, Phone, MessageCircle } from "lucide-react"
import { whatsappLink, telLink } from "../../lib/site"


function CTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 text-white lg:py-24">
      <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-900 to-slate-950" />


      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 text-center sm:px-6 lg:px-8">
        <Users className="h-12 w-12 text-green-400" />


        <h2 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Ready to Upgrade Your Power and Security?
        </h2>


        <p className="max-w-2xl text-base text-slate-300 sm:text-lg">
          Get a free, no-obligation quote from our engineering team. We’ll
          assess your needs and recommend the right solution.
        </p>


        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="/quote"
            className="inline-flex items-center rounded-lg bg-green-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-green-400"
          >
            Get a Quote
          </a>


          <a
            href={telLink}
            className="inline-flex items-center rounded-lg border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/10"
          >
            <Phone className="mr-2 h-5 w-5" />
            Call Now
          </a>


          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-lg border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/10"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}


export default CTA
