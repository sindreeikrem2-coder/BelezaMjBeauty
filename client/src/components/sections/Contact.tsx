import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-neutral-900 text-white relative overflow-hidden">
      {/* Abstract background shape */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 transform origin-top-right pointer-events-none" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Kontakt Oss</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-3 mb-8">
              Bestill din time i dag
            </h2>
            <p className="text-white/70 text-lg mb-12 max-w-md">
              Vi holder til i hjertet av Bergen. Kom innom for en uforpliktende prat eller bestill time direkte på nett.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-1">Besøk oss</h4>
                  <p className="text-white/70">Strandgaten 208, 5004 Bergen, Norway</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full text-primary">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-1">Åpningstider</h4>
                  <p className="text-white/70">Mandag – Fredag: Stengt / etter avtale</p>
                  <p className="text-white/70">Lørdag: Åpent fra kl. 11:00</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                 <Button 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-lg w-full sm:w-auto"
                    onClick={() => window.open('https://bestill.timma.no/belezamjbeauty', '_blank')}
                 >
                    Bestill Time
                 </Button>
                 <Button variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white hover:text-black rounded-full px-8 py-6 text-lg w-full sm:w-auto">
                    Ta Kontakt
                 </Button>
              </div>
            </div>
          </div>

          <div className="h-full min-h-[400px] rounded-2xl overflow-hidden bg-neutral-800 relative">
            {/* Map Placeholder */}
            <div className="absolute inset-0 bg-neutral-800 flex items-center justify-center">
                <div className="text-center p-8">
                    <MapPin size={48} className="mx-auto text-primary mb-4 opacity-50" />
                    <p className="text-white/50">Kart vises her</p>
                    <p className="text-xs text-white/30 mt-2">Strandgaten 208, 5004 Bergen</p>
                </div>
                {/* Decorative map lines */}
                <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
