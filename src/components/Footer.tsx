import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center">
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            Feito com <Heart className="h-4 w-4 text-primary fill-primary" /> para
            cuidar da sua saúde mental
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            © {new Date().getFullYear()} Psicologia Profissional. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
