const WA_LINK =
  "https://api.whatsapp.com/send?phone=5562981394730&text=Ol%C3%A1%21%20Vim%20pelo%20site%20do%20Coreon%20Intense%20e%20tenho%20uma%20d%C3%BAvida%3A%20";

export default function WhatsAppButton() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-4 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full shadow-2xl transition-all active:scale-95 pr-4 pl-3 py-2.5"
      aria-label="WhatsApp"
      style={{ fontSize: 12 }}
    >
      <svg viewBox="0 0 32 32" width="20" height="20" fill="white" className="flex-shrink-0">
        <path d="M16 3C8.82 3 3 8.82 3 16c0 2.36.63 4.6 1.74 6.55L3 29l6.65-1.71A13 13 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm6.39 18.61c-.27.77-1.58 1.47-2.17 1.54-.56.07-1.27.1-2.05-.13-.47-.14-1.08-.33-1.85-.65-3.26-1.4-5.39-4.71-5.55-4.93-.16-.22-1.3-1.73-1.3-3.3s.82-2.34 1.11-2.66c.29-.32.63-.4.84-.4.21 0 .42 0 .6.01.19.01.45-.07.7.54.27.63.91 2.23.99 2.39.08.16.13.34.03.55-.1.21-.15.34-.3.52-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.44.3.14.47.12.64-.07.17-.19.74-.87.94-1.17.2-.3.4-.25.67-.15.27.1 1.71.81 2 .95.29.14.49.21.56.33.07.12.07.69-.2 1.46z" />
      </svg>
      <span>Tenho dúvidas 💬</span>
    </a>
  );
}
