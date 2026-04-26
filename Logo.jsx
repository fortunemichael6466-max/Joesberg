import { Link } from "react-router-dom"
import logo from "../../assets/logo.png"


function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2">
      
      {/* Logo Image */}
      <img
        src={logo}
        alt="Joesberg Services Logo"
        className="h-10 w-auto object-contain"
      />


      {/* Text beside logo */}
      <div className="flex flex-col leading-none">
        <span
          className={`text-base font-bold ${
            light ? "text-white" : "text-slate-900"
          }`}
        >
          Joesberg
        </span>


        <span
          className={`text-[10px] uppercase tracking-wide ${
            light ? "text-white/70" : "text-slate-500"
          }`}
        >
          Services
        </span>
      </div>
    </Link>
  )
}


export default Logo
