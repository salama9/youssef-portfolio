import { Linkedin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary py-12">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-primary-foreground mb-1">
              Youssef Waleed Salama
            </h3>
            <p className="text-primary-foreground/70 text-sm">
              Biotechnology & Biomolecular Chemistry Professional
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:Youssifsalama97@gmail.com"
              className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5 text-primary-foreground" />
            </a>
            <a
              href="tel:+201157592062"
              className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              aria-label="Phone"
            >
              <Phone className="h-5 w-5 text-primary-foreground" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5 text-primary-foreground" />
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} Youssef Waleed Salama. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;