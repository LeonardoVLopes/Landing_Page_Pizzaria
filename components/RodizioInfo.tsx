import { Button } from "./ui/Button";
import { Check } from "lucide-react";
import Image from "next/image";
import { CONTACT } from "@/lib/constants";

export default function RodizioInfo() {
  return (
    <section className="py-20 bg-brand-blue text-white overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        <div className="absolute left-0 top-0 w-64 h-64 bg-accent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-gold/20 border border-brand-gold/40 text-brand-gold font-medium tracking-wide uppercase text-sm">
              Experiência Completa
            </span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold leading-tight text-white drop-shadow-sm">
              O Rodízio Mais <br />{" "}
              <span className="text-brand-gold">Elogiado</span> de Guarulhos
            </h2>
            <p className="text-blue-50 text-xl leading-relaxed font-light">
              Venha desfrutar de uma experiência gastronômica única com nossa
              seleção premium de pizzas. Massa fininha e crocante que você só
              encontra aqui.
            </p>

            <ul className="space-y-4">
              {[
                "Mais de 40 Sabores Salgados e Doces",
                "Massa Fina e Crocante (Artesanal)",
                "Bebidas Inclusas (Consulte opções)",
                "Ambiente Familiar e Aconchegante",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="bg-brand-gold/20 p-1.5 rounded-full">
                    <Check className="h-5 w-5 text-brand-gold" />
                  </div>
                  <span className="font-medium text-lg text-blue-50">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-6">
              <a
                href={CONTACT.whatsapp.getLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-brand-gold hover:bg-brand-gold/90 text-white font-bold text-lg h-14 px-10 rounded-full shadow-xl shadow-brand-gold/20 transition-transform hover:scale-105">
                  Reservar Mesa Agora
                </Button>
              </a>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="absolute inset-0 bg-brand-blue/30 backdrop-blur-3xl rounded-full -z-10 scale-90 blur-3xl"></div>
            {/* Image Grid with Glass effect container */}
            <div className="grid grid-cols-2 gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <Image
                src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=2670&auto=format&fit=crop"
                alt="Pizza Rodizio"
                width={600}
                height={600}
                sizes="(max-width: 768px) 50vw, 25vw"
                className="rounded-2xl shadow-2xl translate-y-8 object-cover w-full h-auto border-4 border-white/20"
              />
              <Image
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2670&auto=format&fit=crop"
                alt="Pizza Fatia"
                width={600}
                height={600}
                sizes="(max-width: 768px) 50vw, 25vw"
                className="rounded-2xl shadow-2xl -translate-y-8 object-cover w-full h-auto border-4 border-white/20"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
