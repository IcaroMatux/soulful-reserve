import { useState } from "react";
import { Calendar as CalendarIcon, Clock, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { toast } from "sonner";

const BookingCalendar = () => {
  const [date, setDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string>("");

  const timeSlots = [
    "09:00",
    "10:00",
    "11:00",
    "14:00",
    "15:00",
    "16:00",
  ];

  const handleConfirm = () => {
    if (!date || !selectedTime) {
      toast.error("Por favor, selecione uma data e horário");
      return;
    }

    const formattedDate = format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
    toast.success(
      `Agendamento confirmado para ${formattedDate} às ${selectedTime}. Em breve você receberá uma confirmação por email.`
    );
    
    // Reset selection
    setDate(undefined);
    setSelectedTime("");
  };

  return (
    <section id="booking" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-2xl mb-4">
              <CalendarIcon className="h-8 w-8 text-primary-foreground" />
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Agende seu Atendimento
            </h2>
            <p className="text-lg text-muted-foreground">
              Escolha o melhor dia e horário para sua consulta
            </p>
          </div>

          <div className="bg-card rounded-3xl shadow-xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Calendar Section */}
              <div className="flex flex-col">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-4 flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2 text-primary" />
                  Selecione a data
                </h3>
                <div className="flex-1 flex items-center justify-center">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date() || date.getDay() === 0}
                    className="rounded-2xl border-2 border-border p-3 pointer-events-auto"
                    locale={ptBR}
                  />
                </div>
              </div>

              {/* Time Slots Section */}
              <div className="flex flex-col">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-4 flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-primary" />
                  Escolha o horário
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={cn(
                        "py-4 px-6 rounded-xl font-medium transition-all border-2",
                        selectedTime === time
                          ? "bg-gradient-hero text-primary-foreground border-transparent shadow-md scale-105"
                          : "bg-muted text-foreground border-border hover:border-primary hover:bg-muted/80"
                      )}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Confirmation Section */}
            {(date || selectedTime) && (
              <div className="border-t border-border pt-8 mt-8">
                <div className="bg-muted rounded-2xl p-6 mb-6">
                  <h4 className="font-heading text-lg font-semibold text-foreground mb-4">
                    Resumo do agendamento
                  </h4>
                  <div className="space-y-2">
                    {date && (
                      <div className="flex items-center text-muted-foreground">
                        <CalendarIcon className="h-4 w-4 mr-3 text-primary" />
                        <span>
                          {format(date, "EEEE, dd 'de' MMMM 'de' yyyy", {
                            locale: ptBR,
                          })}
                        </span>
                      </div>
                    )}
                    {selectedTime && (
                      <div className="flex items-center text-muted-foreground">
                        <Clock className="h-4 w-4 mr-3 text-primary" />
                        <span>{selectedTime}</span>
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  onClick={handleConfirm}
                  size="lg"
                  className="w-full text-lg font-medium shadow-lg hover:shadow-xl"
                  disabled={!date || !selectedTime}
                >
                  <Check className="mr-2 h-5 w-5" />
                  Confirmar Agendamento
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingCalendar;
