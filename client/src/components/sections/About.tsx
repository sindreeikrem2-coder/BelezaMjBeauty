import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Om Oss</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-3 mb-8 leading-tight">
              Velvære og kvalitet <br /> i hjertet av Bergen
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Beleza MJ Beauty er en etablert skjønnhetssalong i Bergen sentrum, kjent for vår kompromissløse kvalitet og personlige service. Vi tror på at skjønnhet kommer innenfra, men at litt hjelp utenfra kan gjøre underverker for selvtilliten.
              </p>
              <p>
                Vårt team består av dedikerte spesialister som kontinuerlig oppdaterer seg på de nyeste teknikkene og trendene innen skjønnhet og velvære.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Sertifiserte terapeuter",
                "Trygge behandlinger",
                "Sentral beliggenhet",
                "Toppmoderne utstyr",
                "Personlig oppfølging",
                "Avslappende atmosfære"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary h-5 w-5 flex-shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
               {/* Using a placeholder-like aesthetic with abstract shapes or a nice gradient if no specific image is available, but actually I will use one of the generated images again but cropped/styled differently or just a color block if I don't want to reuse. Let's reuse the hero image but focus on a different part or just use a nice colored box behind it. Actually, I'll use a color block composition. */}
               <div className="aspect-[4/5] bg-neutral-100 relative">
                 <div className="absolute inset-0 bg-primary/5 pattern-dots" />
                 <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                    <div className="border border-primary/20 p-8 md:p-12 bg-white/80 backdrop-blur-sm rounded-xl">
                        <h3 className="text-2xl font-serif font-bold mb-4">Vår Filosofi</h3>
                        <p className="italic text-muted-foreground">
                          "Vi ønsker å gi deg en pause fra hverdagen, hvor du kan senke skuldrene og la oss ta vare på deg. Din velvære er vår lidenskap."
                        </p>
                    </div>
                 </div>
               </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-primary/20 rounded-2xl z-0 hidden lg:block" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
