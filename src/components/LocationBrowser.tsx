import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface LocationBrowserProps {
  title: string;
  description?: string;
}

const states = [
  { name: "Maharashtra", hospitals: 2500, image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=400&q=80" },
  { name: "Delhi NCR", hospitals: 1800, image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&q=80" },
  { name: "Karnataka", hospitals: 1500, image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&q=80" },
  { name: "Tamil Nadu", hospitals: 1400, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&q=80" },
  { name: "Gujarat", hospitals: 1200, image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=400&q=80" },
  { name: "Uttar Pradesh", hospitals: 1800, image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&q=80" },
  { name: "West Bengal", hospitals: 900, image: "https://images.unsplash.com/photo-1558431382-27e303142255?w=400&q=80" },
  { name: "Rajasthan", hospitals: 800, image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&q=80" },
];

const LocationBrowser = ({ title, description }: LocationBrowserProps) => {
  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">{title}</h2>
            {description && (
              <p className="mt-2 text-muted-foreground">{description}</p>
            )}
          </div>
          <Link
            to="/hospitals"
            className="flex items-center gap-1 text-primary font-medium hover:underline"
          >
            View all states
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {states.map((state) => (
            <Link
              key={state.name}
              to={`/hospitals?state=${encodeURIComponent(state.name)}`}
              className="group relative overflow-hidden rounded-xl aspect-[4/3]"
            >
              <img
                src={state.image}
                alt={state.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-semibold text-primary-foreground">{state.name}</h3>
                <p className="text-sm text-primary-foreground/70">{state.hospitals}+ Hospitals</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocationBrowser;
