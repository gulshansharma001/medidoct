import { useState } from "react";
import { Search, MapPin, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeroSearchProps {
  onSearch?: (query: string, location: string) => void;
}

const HeroSearch = ({ onSearch }: HeroSearchProps) => {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const popularSearches = [
    "Fever & Cold",
    "Skin Problems",
    "Child Health",
    "Heart Issues",
    "Bone Pain",
    "Eye Problems",
  ];

  const handleSearch = () => {
    onSearch?.(query, location);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-hero py-16 md:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-foreground rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Heading */}
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground leading-tight animate-fade-up">
            Find & Book
            <span className="block mt-2">Doctor Appointments</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Search from 50,000+ doctors & 5,000+ hospitals across India
          </p>

          {/* Search Box */}
          <div 
            className="bg-card rounded-2xl p-3 md:p-4 shadow-xl animate-fade-up" 
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex flex-col md:flex-row gap-3">
              {/* Location Input */}
              <div className="relative flex-1 md:max-w-[200px]">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                <Input
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-10 h-12 border-0 bg-secondary"
                />
              </div>

              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search doctors, hospitals, specialties..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10 pr-10 h-12 border-0 bg-secondary"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-muted transition-colors">
                  <Mic className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>

              {/* Search Button */}
              <Button 
                variant="hero" 
                size="lg" 
                onClick={handleSearch}
                className="h-12 px-8"
              >
                <Search className="h-5 w-5" />
                Search
              </Button>
            </div>
          </div>

          {/* Popular Searches */}
          <div 
            className="flex flex-wrap justify-center gap-2 animate-fade-up" 
            style={{ animationDelay: "0.3s" }}
          >
            <span className="text-sm text-primary-foreground/70">Popular:</span>
            {popularSearches.map((item) => (
              <button
                key={item}
                onClick={() => setQuery(item)}
                className="px-3 py-1 text-sm rounded-full bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSearch;
