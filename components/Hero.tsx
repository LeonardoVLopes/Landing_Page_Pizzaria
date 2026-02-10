import { Button } from "@/components/ui/Button";
import { MoveRight } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2670&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-brand-blue/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/50 to-transparent opacity-90" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 text-center text-white space-y-8 animate-in fade-in zoom-in duration-1000">
        <div className="space-y-4 max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium tracking-wide uppercase">
            📍 {CONTACT.address.full}
          </span>
          <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tight leading-tight">
            A Melhor Pizza de <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
              Massa Fina
            </span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto font-light leading-relaxed">
            Experimente nossos sabores exóticos, incluindo a famosa Pizza de
            Sorvete, e o rodízio mais elogiado da região.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a
            href={CONTACT.whatsapp.getLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              size="lg"
              className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-8 h-14 rounded-full shadow-lg shadow-green-500/20 animate-pulse-slow transition-transform hover:scale-105"
            >
              Peça pelo WhatsApp
              <MoveRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
          <a href="#menu" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 hover:border-white h-14 rounded-full px-8"
            >
              Ver Cardápio
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
