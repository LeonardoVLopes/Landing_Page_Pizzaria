"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/Button";
import { Phone, Utensils } from "lucide-react";
import Link from "next/link";
import { CONTACT } from "@/lib/constants";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-2"
          : "bg-transparent py-4",
      )}
    >
      <div className="container px-4 mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-brand-blue rounded-full group-hover:bg-brand-blue/90 transition-colors">
            <Utensils className="h-5 w-5 text-white" />
          </div>
          <span
            className={cn(
              "text-xl font-heading font-bold",
              scrolled ? "text-brand-blue" : "text-white",
            )}
          >
            Emporium Pizzas
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <a
            href={CONTACT.whatsapp.getLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex"
          >
            <Button
              variant={scrolled ? "secondary" : "secondary"}
              className="gap-2 font-medium"
            >
              <Phone className="h-4 w-4" />
              {CONTACT.whatsapp.display}
            </Button>
          </a>
          <a
            href={CONTACT.whatsapp.getLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-green-500 hover:bg-green-600 text-white gap-2 shadow-lg hover:shadow-green-500/20 transition-all">
              Peça Agora
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
}
