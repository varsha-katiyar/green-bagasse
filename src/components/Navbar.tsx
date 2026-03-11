import { Atom } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-glass">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Atom className="w-6 h-6 text-primary" />
          <span className="text-lg font-bold tracking-tight">
            <span className="text-gradient-primary">BioGraph</span>
            <span className="text-gradient-accent">X</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#simulator" className="hover:text-primary transition-colors">Simulator</a>
          <a href="#market" className="hover:text-primary transition-colors">Market</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
