import { createFileRoute } from "@tanstack/react-router";
import { NavBar } from "@/components/sections/NavBar";
import { Footer } from "@/components/sections/Footer";
import { Reveal } from "@/components/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChileBackground } from "@/components/ChileBackground";

const FAQS = [

  {
    q: "¿Qué tan pican?",
    a: "Pican de verdad. Usamos nuestra propia mezcla de chile molido con sal y ácido, en un nivel medio-alto: suficiente para que sientas el golpe desde la primera gomita, pero balanceado con lo dulce para que no puedas parar. No manejamos versión suave.",
  },
  {
    q: "¿Qué ingredientes tienen? ¿Alérgenos?",
    a: "Gomitas premium (jarabe de glucosa, azúcar, grenetina, ácido cítrico, saborizantes y colorantes) cubiertas con nuestra mezcla de chile en polvo, sal y ácido cítrico. Contienen grenetina de origen animal, por lo que no son aptas para dietas veganas. Se elaboran en un espacio donde también se manejan frutos secos y lácteos.",
  },
  {
    q: "¿A dónde envían y en cuánto llegan?",
    a: "Enviamos a toda la República Mexicana por paquetería. Los pedidos se preparan en 1 a 2 días hábiles y llegan en 2 a 5 días hábiles según la zona; en destinos foráneos puede tomar hasta 7 días hábiles. Recibes tu número de guía por correo en cuanto sale tu caja.",
  },
  {
    q: "¿Puedo devolver?",
    a: "Por ser un producto alimenticio no aceptamos devoluciones por cambio de opinión. Si tu pedido llega dañado, incompleto o equivocado, escríbenos por Instagram dentro de los 5 días naturales posteriores a la entrega con fotos del paquete y lo reponemos sin costo.",
  },
  {
    q: "¿Venden mayoreo?",
    a: "Sí. Manejamos caja Display de 24 empaques individuales de 90g, ideal para tienditas, dulcerías y eventos. Para pedidos de volumen escríbenos por Instagram y te pasamos la lista de precios.",
  },
  {
    q: "¿Todos pican?",
    a: "No: Lemon Mint y las versiones deshidratadas son sin chile.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Preguntas frecuentes · S-π-C Spicy" },
      {
        name: "description",
        content:
          "Resolvemos tus dudas sobre nivel de picante, ingredientes, alérgenos, envíos a todo México, devoluciones y pedidos de mayoreo.",
      },
      { property: "og:title", content: "Preguntas frecuentes · S-π-C Spicy" },
      {
        property: "og:description",
        content:
          "Picante, ingredientes, envíos, devoluciones y mayoreo: todo lo que preguntan antes de picar.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://s-pi-c.com/faq" },
    ],
    links: [{ rel: "canonical", href: "https://s-pi-c.com/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Faq,
});




function Faq() {
  return (
    <main className="min-h-screen bg-negro text-white">
      <NavBar />

      <section className="relative overflow-hidden bg-[#E11414] pt-28 pb-16 md:pt-32">
        <ChileBackground />
        <div className="relative z-10 mx-auto max-w-[900px] px-4 text-center">
          <h1
            className="animate-stamp font-display text-5xl tracking-wider text-white sm:text-7xl"
            style={{
              textShadow: "4px 4px 0 #FFD400, 5px 5px 0 #FFD400, 6px 6px 0 #FFD400",
            }}
          >
            PREGUNTAS FRECUENTES
          </h1>
          <p className="mx-auto mt-5 max-w-xl font-sans text-base font-semibold text-white/90 sm:text-lg">
            Lo que más nos preguntan antes de picar.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[820px] px-4 py-14 md:py-16">
        <Reveal>
          <div className="rounded-3xl bg-amarillo-suave px-6 py-4 text-negro shadow-[6px_6px_0px_#CA8A04] md:px-8">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((item, i) => (
                <AccordionItem key={item.q} value={`item-${i}`} className="border-negro/15">
                  <AccordionTrigger className="font-display text-lg tracking-wide hover:no-underline sm:text-xl">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="font-sans text-base text-negro/80">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
