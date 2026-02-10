import Image from "next/image";
import { Button } from "./ui/Button";
import { CONTACT } from "@/lib/constants";

const pizzas = [
  {
    name: "Pizza de Sorvete",
    description:
      "A queridinha da casa! Massa fina crocante com generosas bolas de sorvete e calada de chocolate.",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2670&auto=format&fit=crop", // Ice cream vibe
    tag: "Exclusiva",
  },
  {
    name: "Camarão Premium",
    description:
      "Camarões selecionados, catupiry original e alho poró gratinado.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2581&auto=format&fit=crop",
    tag: "Gourmet",
  },
  {
    name: "Banana Nevada",
    description: "Rodelas de banana, chocolate branco gratinado e canela.",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=2070&auto=format&fit=crop", // Sweet pizza vibe
    tag: "Doce",
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="py-20 bg-slate-50">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-blue">
            Sabores que Surpreendem
          </h2>
          <p className="text-lg text-slate-600">
            Da tradicional massa fina aos recheios mais criativos de Guarulhos.
            Venha provar nossa famosa Pizza de Sorvete!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pizzas.map((pizza, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={pizza.image}
                  alt={pizza.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-brand-blue text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {pizza.tag}
                </div>
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-brand-blue">
                  {pizza.name}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {pizza.description}
                </p>
                <a
                  href={CONTACT.whatsapp.getLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block pt-4"
                >
                  <Button
                    variant="outline"
                    className="w-full border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white"
                  >
                    Pedir Agora
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
