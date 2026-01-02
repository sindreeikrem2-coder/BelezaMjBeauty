import { Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t py-16">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-serif font-bold mb-4">Beleza MJ Beauty</h3>
            <p className="text-muted-foreground max-w-sm mb-6">
              Din destinasjon for eksklusive skjønnhetsbehandlinger i Bergen. Vi fokuserer på kvalitet, trygghet og velvære.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif font-bold mb-6 text-lg">Meny</h4>
            <ul className="space-y-3">
              <li><a href="#top" className="text-muted-foreground hover:text-primary transition-colors">Hjem</a></li>
              <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Behandlinger</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">Om oss</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Kontakt</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif font-bold mb-6 text-lg">Kontakt</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>Strandgaten 208</li>
              <li>5004 Bergen, Norway</li>
              <li className="pt-2"><a href="mailto:post@belezabeauty.no" className="hover:text-primary">post@belezabeauty.no</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Beleza MJ Beauty. Alle rettigheter reservert.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground">Personvern</a>
            <a href="#" className="hover:text-foreground">Vilkår</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
