import { whatsappLink } from "../../lib/site"


function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-110 hover:bg-green-400"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.755 2.722.755.287 0 .547-.043.804-.087.787-.13 1.762-.7 1.963-1.49.057-.232.057-.45.028-.7-.085-.345-2.063-1.235-2.378-1.4ZM16.026 30C8.713 30 2.792 24.078 2.792 16.766c0-7.313 5.92-13.234 13.234-13.234 7.312 0 13.234 5.921 13.234 13.234 0 7.312-5.922 13.234-13.234 13.234Z"/>
      </svg>
    </a>
  )
}


export default WhatsAppFab


