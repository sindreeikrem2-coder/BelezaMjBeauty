import { motion } from "framer-motion";
import { 
  Scissors, 
  Sparkles, 
  ThermometerSnowflake, 
  Dumbbell, 
  Smile, 
  Eye, 
  Palette, 
  Heart 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import hairImage from "@assets/generated_images/professional_hair_styling_close_up.png";
import facialImage from "@assets/generated_images/relaxing_facial_spa_treatment.png";
import lashesImage from "@assets/generated_images/close_up_beauty_shot_lashes_and_brows.png";

const services = [
  {
    category: "Hår & Styling",
    description: "Klipp, farge, extensions og keratinbehandlinger.",
    image: hairImage,
    items: ["Frisørbehandlinger", "Hår extensions", "Keratinbehandlinger"],
    icon: Scissors
  },
  {
    category: "Hudpleie & Spa",
    description: "Forny huden din med våre eksklusive ansiktsbehandlinger.",
    image: facialImage,
    items: ["Hydrating Spa Facial", "Spa-pakker"],
    icon: Sparkles
  },
  {
    category: "Vipper & Bryn",
    description: "Ram inn ansiktet med perfekte vipper og bryn.",
    image: lashesImage,
    items: ["Vipper og bryn", "Microblading", "Permanent makeup"],
    icon: Eye
  },
  {
    category: "Kropp & Figur",
    description: "Avanserte behandlinger for kroppsform og velvære.",
    image: null, 
    items: ["Cryolipolyse", "EM Body Sculpt", "Vela Shape", "Brazilian Bottom Lift"],
    icon: Dumbbell
  },
  {
    category: "Voksing & Fotpleie",
    description: "Glatt hud og velstelte føtter.",
    image: null,
    items: ["Voksbehandlinger", "Pedikyr og fotpleie", "Kurs i voksing"],
    icon: Heart
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm">Våre Tjenester</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mt-3 mb-6 text-foreground">
            Eksklusive Behandlinger
          </h2>
          <p className="text-muted-foreground text-lg">
            Vi tilbyr et bredt utvalg av skjønnhetsbehandlinger utført av sertifiserte terapeuter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-none shadow-md hover:shadow-lg transition-shadow duration-300 h-full bg-white">
                {service.image && (
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.category} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                )}
                <CardContent className={`p-8 ${!service.image ? 'pt-12' : ''}`}>
                  {!service.image && (
                    <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                      <service.icon size={24} />
                    </div>
                  )}
                  <h3 className="text-2xl font-serif font-semibold mb-3">{service.category}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  
                  <ul className="space-y-2">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-center text-sm font-medium text-foreground/80">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
