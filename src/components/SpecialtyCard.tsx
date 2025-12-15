import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SpecialtyCardProps {
  icon: LucideIcon;
  name: string;
  doctorsCount: number;
  href: string;
  color: string;
}

const SpecialtyCard = ({ icon: Icon, name, doctorsCount, href, color }: SpecialtyCardProps) => {
  return (
    <Link
      to={href}
      className="group flex flex-col items-center p-4 md:p-6 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-card-hover transition-all duration-300"
    >
      <div
        className={cn(
          "flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-xl mb-3 transition-transform group-hover:scale-110",
          color
        )}
      >
        <Icon className="h-7 w-7 md:h-8 md:w-8 text-primary-foreground" />
      </div>
      <h3 className="font-semibold text-sm md:text-base text-foreground text-center">{name}</h3>
      <p className="text-xs md:text-sm text-muted-foreground mt-1">{doctorsCount}+ Doctors</p>
    </Link>
  );
};

export default SpecialtyCard;
