export const CONTACT = {
  whatsapp: {
    number: "5511999999999",
    display: "(11) 99999-9999",
    message: "Olá! Gostaria de fazer um pedido na Emporium Pizzas.",
    getLink: (includeMessage = true) => {
      const base = "https://wa.me/5511999999999";
      if (!includeMessage) return base;
      const message = encodeURIComponent(
        "Olá! Gostaria de fazer um pedido na Emporium Pizzas.",
      );
      return `${base}?text=${message}`;
    },
  },
  phone: {
    display: "(11) 99999-9999",
    number: "5511999999999",
  },
  address: {
    street: "Jardim Maria Helena",
    city: "Guarulhos",
    state: "SP",
    full: "Jardim Maria Helena, Guarulhos - SP",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.0252999955376!2d-46.40871132502392!3d-23.49557345916892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce6253456789ab%3A0x123456789abcdef!2sJardim%20Maria%20Helena%2C%20Guarulhos%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1707590000000!5m2!1spt-BR!2sbr",
  },
  hours: {
    weekdays: "Terça a Domingo",
    time: "Das 18h às 23:30h",
  },
  social: {
    instagram: "#",
  },
};
