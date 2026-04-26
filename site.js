export const SITE = {
  name: "Joesberg Services",
  tagline: "Solar Energy, Security & Smart Technology",
  phone: "0810 162 8153",
  phoneIntl: "+2348101628153",
  whatsapp: "2348101628153",
  email: "joesbergservices@gmail.com",
  address: "Old GRA, Port Harcourt, Nigeria",
}


export const whatsappLink = (
  message = "Hello Joesberg Services, I'd like to request a quote."
) => {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}


export const telLink = `tel:${SITE.phoneIntl}`
