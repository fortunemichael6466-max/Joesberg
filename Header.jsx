import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X, Phone } from "lucide-react"
import { telLink } from "../../lib/site"
import Logo from "./Logo"


const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/quote", label: "Get a Quote" },
  { to: "/contact", label: "Contact" },
]


function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])


  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur"
          : "bg-white/70"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Logo />


        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const isActive = location.pathname === item.to


            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-green-100 text-green-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>


        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={telLink}
            className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-900 transition hover:text-green-700"
          >
            <Phone className="h-4 w-4" />
            0810 162 8153
          </a>


          <Link
            to="/quote"
            className="inline-flex items-center rounded-md bg-green-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-green-400"
          >
            Get a Quote
          </Link>
        </div>


        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>


      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {NAV.map((item) => {
              const isActive = location.pathname === item.to


              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-green-100 text-green-700"
                      : "text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}


            <a
              href={telLink}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-900"
            >
              <Phone className="h-4 w-4" />
              Call 0810 162 8153
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}


export default Header
