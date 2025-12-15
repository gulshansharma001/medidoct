import { Building2, Users, Calendar, Award } from "lucide-react";

const stats = [
  { icon: Building2, value: "5,000+", label: "Hospitals" },
  { icon: Users, value: "50,000+", label: "Doctors" },
  { icon: Calendar, value: "10M+", label: "Appointments" },
  { icon: Award, value: "4.8/5", label: "User Rating" },
];

const StatsSection = () => {
  return (
    <section className="py-10 bg-gradient-primary">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.label} 
              className="text-center animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-center mb-3">
                <div className="p-3 rounded-xl bg-primary-foreground/10">
                  <stat.icon className="h-6 w-6 text-primary-foreground" />
                </div>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-primary-foreground">
                {stat.value}
              </p>
              <p className="text-sm text-primary-foreground/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
