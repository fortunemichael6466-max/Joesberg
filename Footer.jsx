import { Link } from "react-router-dom"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"
import { SITE, telLink, whatsappLink } from "../../lib/site"
import Logo from "./Logo"


function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Logo light />


          <p className="max-w-xs text-sm text-slate-300">
            Trusted solar energy, security and smart technology solutions for
            homes and businesses across Nigeria.
          </p>
        </div>


        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
            Company
          </h3>


          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li>
              <Link to="/" className="transition hover:text-green-400">
                Home
              </Link>
            </li>
            <li>
              <Link to="/services" className="transition hover:text-green-400">
                Services
              </Link>
            </li>
            <li>
              <Link to="/projects" className="transition hover:text-green-400">
                Projects
              </Link>
            </li>
            <li>
              <Link to="/quote" className="transition hover:text-green-400">
                Get a Quote
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-green-400">
                Contact
              </Link>
            </li>
          </ul>
        </div>


        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
            Services
          </h3>


          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li>Solar Installation</li>
            <li>Inverter Systems</li>
            <li>CCTV Installation</li>
            <li>Security Systems</li>
            <li>Smart Technology</li>
          </ul>
        </div>


        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
            Reach Us
          </h3>


          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 flex-none text-green-400" />
              <span>{SITE.address}</span>
            </li>


            <li>
              <a
                href={telLink}
                className="flex items-start gap-2.5 transition hover:text-green-400"
              >
                <Phone className="mt-0.5 h-4 w-4 flex-none text-green-400" />
                {SITE.phone}
              </a>
            </li>


            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 transition hover:text-green-400"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 flex-none text-green-400" />
                WhatsApp Us
              </a>
            </li>


            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-start gap-2.5 transition hover:text-green-400"
              >
                <Mail className="mt-0.5 h-4 w-4 flex-none text-green-400" />
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>


      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Powering Your World with Smart Solutions.</p>
        </div>
      </div>
    </footer>
  )
}


export default Footer
