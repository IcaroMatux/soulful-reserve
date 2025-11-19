import { User, Users, Monitor, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const Services = () => {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const services = [
    {
      icon: User,
      title: "Terapia Individual",
      description:
        "Atendimento personalizado para trabalhar ansiedade, depressão, autoestima e desenvolvimento pessoal.",
      features: ["Sessões de 50 minutos", "Abordagem personalizada", "Acompanhamento contínuo"],
    },
    {
      icon: Users,
      title: "Terapia de Casal",
      description:
        "Espaço seguro para fortalecer relacionamentos, melhorar a comunicação e resolver conflitos.",
      features: ["Sessões de 60 minutos", "Técnicas comprovadas", "Foco na relação"],
    },
    {
      icon: Monitor,
      title: "Atendimento Online",
      description:
        "Comodidade e flexibilidade para cuidar da sua saúde mental de qualquer lugar.",
      features: ["Plataforma segura", "Horários flexíveis", "Mesma qualidade"],
    },
  ];

  return (
    <section id="services" className="py-20 relative overflow-hidden" style={{ backgroundColor: '#FFF5E5' }}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Serviços
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ofereço diferentes modalidades de atendimento para atender suas necessidades
          </p>
          <div className="w-24 h-1 bg-gradient-hero mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-card rounded-3xl p-8 hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center mb-6">
                <service.icon className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                onClick={scrollToBooking}
                variant="outline"
                className="w-full"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Agendar
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
