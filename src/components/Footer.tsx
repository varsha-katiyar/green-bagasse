import { Atom } from "lucide-react";

const Footer = () => (
  <footer id="about" className="py-16 border-t border-border">
    <div className="container mx-auto px-6 text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Atom className="w-5 h-5 text-primary" />
        <span className="font-bold">
          <span className="text-gradient-primary">BioGraph</span>
          <span className="text-gradient-accent">X</span>
        </span>
      </div>
      <p className="text-sm text-muted-foreground max-w-md mx-auto mb-4">
        AI-powered industrial feasibility platform for biomass-to-graphene conversion. TRL 5–6.
      </p>
      <p className="text-xs text-muted-foreground">
        Data Reference: Industry Reports 2023–2024 · Research Papers (Google Scholar)
      </p>
    </div>
  </footer>
);

export default Footer;
