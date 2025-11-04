import { Award, Heart, Target } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Sobre Mim
            </h2>
            <div className="w-24 h-1 bg-gradient-hero mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="aspect-square bg-gradient-card rounded-3xl shadow-lg flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-48 h-48 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-6xl">👤</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Foto profissional
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-heading text-2xl font-semibold text-foreground">
                Psicóloga Clínica
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Graduada em Psicologia com especialização em Terapia
                Cognitivo-Comportamental. Com mais de 10 anos de experiência,
                ofereço um espaço seguro e acolhedor para você trabalhar suas
                questões emocionais e conquistar mais qualidade de vida.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Minha abordagem é humanizada e baseada em evidências científicas,
                sempre respeitando a individualidade de cada pessoa.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
                Formação
              </h4>
              <p className="text-sm text-muted-foreground">
                Especialização em Terapia Cognitivo-Comportamental e Psicologia
                Clínica
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-secondary" />
              </div>
              <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
                Missão
              </h4>
              <p className="text-sm text-muted-foreground">
                Promover o bem-estar emocional através de um atendimento humanizado
                e eficaz
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
                Valores
              </h4>
              <p className="text-sm text-muted-foreground">
                Ética, empatia, respeito e compromisso com o desenvolvimento pessoal
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
