import { useState } from "react"
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react"
import { whatsappLink, telLink, SITE } from "../lib/site"


const SERVICES = [
  "Solar Installation",
  "Inverter Systems",
  "CCTV Installation",
  "Security Systems",
  "Smart Technology",
  "Maintenance and Support",
]


function QuotePage() {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    service: "",
    location: "",
    details: "",
  })


  const onChange = (key) => (event) => {
    setForm((current) => ({
      ...current,
      [key]: event.target.value,
    }))
  }


  const validateForm = () => {
    const newErrors = {}


    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name"
    }


    if (!form.phone.trim() || form.phone.trim().length < 7) {
      newErrors.phone = "Enter a valid phone number"
    }


    if (!form.service.trim()) {
      newErrors.service = "Please select a service"
    }


    if (!form.location.trim() || form.location.trim().length < 2) {
      newErrors.location = "Please enter your location"
    }


    if (!form.details.trim() || form.details.trim().length < 10) {
      newErrors.details = "Tell us a bit more about your project"
    }


    return newErrors
  }


  const onSubmit = (event) => {
    event.preventDefault()


    const newErrors = validateForm()


    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }


    setErrors({})


    const message =
      `Hello Joesberg Services,\n\n` +
      `I’m interested in your ${form.service} service and would like to request a quote.\n\n` +
      `Full Name: ${form.fullName}\n` +
      `Phone Number: ${form.phone}\n` +
      `Location: ${form.location}\n` +
      `Project Details: ${form.details}\n\n` +
      `Please get back to me with the next step.`


    window.open(
      `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank"
    )


    setSubmitted(true)
  }


  const resetForm = () => {
    setSubmitted(false)
    setForm({
      fullName: "",
      phone: "",
      service: "",
      location: "",
      details: "",
    })
    setErrors({})
  }


  return (
    <section className="bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-green-700">
            Free Quote
          </span>


          <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
            Let’s design your{" "}
            <span className="bg-linear-to-r from-green-300 to-green-500 bg-clip-text text-transparent">
              perfect system
            </span>
          </h1>


          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Share your project details and our engineers will respond with a
            tailored proposal, typically within 24 hours.
          </p>


          <div className="mt-10 space-y-4">
            {[
              "Free site assessment",
              "Transparent, itemised pricing",
              "No-obligation consultation",
              "Response within 24 hours",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-slate-900">
                  {item}
                </span>
              </div>
            ))}
          </div>


          <div className="mt-10 space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Prefer to talk?
            </p>


            <a
              href={telLink}
              className="flex items-center gap-3 text-slate-900 transition hover:text-green-600"
            >
              <Phone className="h-5 w-5" />
              <span className="font-medium">{SITE.phone}</span>
            </a>


            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-slate-900 transition hover:text-green-600"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="font-medium">WhatsApp Us</span>
            </a>
          </div>
        </div>


        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle2 className="h-9 w-9 text-green-600" />
                </span>


                <h2 className="mt-5 text-2xl font-bold text-slate-900">
                  Request received!
                </h2>


                <p className="mt-2 max-w-md text-slate-600">
                  We’ve opened WhatsApp so you can send your quote request
                  directly. Our team will respond shortly.
                </p>


                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 rounded-lg border border-slate-300 px-5 py-3 font-medium text-slate-900 transition hover:bg-slate-100"
                >
                  Submit another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <Field id="fullName" label="Full Name" error={errors.fullName}>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={onChange("fullName")}
                    placeholder="Your full name"
                    className="flex h-11 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-green-500"
                  />
                </Field>


                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="phone" label="Phone Number" error={errors.phone}>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={onChange("phone")}
                      placeholder="0810 000 0000"
                      className="flex h-11 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-green-500"
                    />
                  </Field>


                  <Field id="location" label="Location" error={errors.location}>
                    <input
                      id="location"
                      type="text"
                      value={form.location}
                      onChange={onChange("location")}
                      placeholder="City, area"
                      className="flex h-11 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-green-500"
                    />
                  </Field>
                </div>


                <Field id="service" label="Service Needed" error={errors.service}>
                  <select
                    id="service"
                    value={form.service}
                    onChange={onChange("service")}
                    className="flex h-11 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-green-500"
                  >
                    <option value="">Select a service…</option>
                    {SERVICES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </Field>


                <Field
                  id="details"
                  label="Project Details"
                  error={errors.details}
                >
                  <textarea
                    id="details"
                    rows="5"
                    value={form.details}
                    onChange={onChange("details")}
                    placeholder="Tell us about your power needs, building size, budget range, timeline…"
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-green-500"
                  />
                </Field>


                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-green-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-green-400"
                >
                  Request Quote <Send className="ml-2 h-4 w-4" />
                </button>


                <p className="text-center text-xs text-slate-500">
                  By submitting, you’ll continue on WhatsApp to send your
                  request directly to our team.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}


function Field({ id, label, error, children }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-900">
        {label}
      </label>
      {children}
      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}


export default QuotePage
