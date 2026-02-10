import { Star, User } from "lucide-react";

const reviews = [
  {
    name: "Carolina Silva",
    rating: 5,
    text: "A melhor pizza de Guarulhos! A de sorvete é simplesmente sensacional. Massa fininha e crocante como prometido.",
    date: "2 semanas atrás",
  },
  {
    name: "Rafael Santos",
    rating: 4,
    text: "Rodízio muito bem servido e com muita variedade. Recomendo chegar cedo nos finais de semana.",
    date: "1 mês atrás",
  },
  {
    name: "Juliana Costa",
    rating: 5,
    text: "Ambiente agradável e atendimento nota 10. A pizza de carne seca com banana é surpreendente!",
    date: "3 semanas atrás",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container px-4 mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-blue mb-4">
          O que nossos clientes dizem
        </h2>
        <div className="flex items-center justify-center gap-2 mb-12">
          <span className="text-2xl font-bold">4.0</span>
          <div className="flex text-yellow-500">
            {[1, 2, 3, 4].map((i) => (
              <Star key={i} className="fill-current w-5 h-5" />
            ))}
            <Star className="w-5 h-5 text-slate-300" />
          </div>
          <span className="text-slate-500 ml-2">
            (+500 avaliações no Google)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-left"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-brand-blue/10 p-2 rounded-full">
                  <User className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{review.name}</h4>
                  <span className="text-xs text-slate-500">{review.date}</span>
                </div>
              </div>
              <div className="flex text-yellow-500 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="fill-current w-4 h-4" />
                ))}
              </div>
              <p className="text-slate-600 italic">&quot;{review.text}&quot;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
