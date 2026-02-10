import { MapPin, Phone, Clock, Instagram } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-brand-blue text-white py-12">
      <div className="container px-4 mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        {/* Brand & Social */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold font-heading">Emporium Pizzas</h3>
          <p className="text-blue-100 max-w-xs">
            A verdadeira massa fina de Guarulhos. Sabor, qualidade e inovação em
            cada fatia.
          </p>
          <div className="flex gap-4 pt-2">
            <a
              href={CONTACT.social.instagram}
              className="hover:text-accent transition-colors"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a
              href={CONTACT.whatsapp.getLink()}
              className="hover:text-accent transition-colors"
            >
              <span className="sr-only">WhatsApp</span>
              <Phone className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Contact & Hours */}
        <div className="space-y-4">
          <h4 className="font-bold text-lg">Contato & Horários</h4>
          <ul className="space-y-2 text-blue-100">
            <li className="flex items-start gap-2">
              <MapPin className="w-5 h-5 shrink-0 text-brand-gold" />
              <span>{CONTACT.address.full}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-5 h-5 shrink-0 text-brand-gold" />
              <span>{CONTACT.phone.display}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="w-5 h-5 shrink-0 text-brand-gold" />
              <span>
                {CONTACT.hours.weekdays} <br />
                {CONTACT.hours.time}
              </span>
            </li>
          </ul>
        </div>

        {/* Map */}
        <div className="space-y-4">
          <h4 className="font-bold text-lg">Localização</h4>
          <div className="rounded-xl overflow-hidden shadow-lg h-48 bg-slate-200">
            <iframe
              src={CONTACT.address.mapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>

      <div className="container px-4 mx-auto mt-12 pt-8 border-t border-white/10 text-center text-blue-200 text-xs">
        <p>
          &copy; {new Date().getFullYear()} Emporium Pizzas. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
