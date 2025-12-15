import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { 
  Search, MapPin, SlidersHorizontal, Star, 
  ChevronRight, Grid3X3, List, ChevronDown 
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HospitalCard from "@/components/HospitalCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const states = [
  "Maharashtra", "Delhi NCR", "Karnataka", "Tamil Nadu", 
  "Gujarat", "Uttar Pradesh", "West Bengal", "Rajasthan"
];

const hospitalTypes = ["All", "Multi-Specialty", "Super-Specialty", "Government", "Private"];
const sortOptions = ["Recommended", "Rating: High to Low", "Fee: Low to High", "Distance"];

const hospitals = [
  {
    id: "1",
    name: "Apollo Hospitals",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&q=80",
    address: "Greams Road, Chennai, Tamil Nadu",
    rating: 4.8,
    reviewsCount: 2456,
    type: "Multi-Specialty",
    specialties: ["Cardiology", "Oncology", "Neurology", "Orthopedics"],
    doctorsCount: 250,
    facilities: ["ICU", "Emergency", "Lab", "Pharmacy", "Cafeteria"],
    feeRange: "₹500 - ₹2000",
    isVerified: true,
    availableToday: true,
  },
  {
    id: "2",
    name: "Fortis Healthcare",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
    address: "Sector 62, Noida, Uttar Pradesh",
    rating: 4.7,
    reviewsCount: 1893,
    type: "Super-Specialty",
    specialties: ["Heart Care", "Kidney Transplant", "Liver Care"],
    doctorsCount: 180,
    facilities: ["ICU", "NICU", "Emergency", "Lab"],
    feeRange: "₹600 - ₹2500",
    isVerified: true,
    availableToday: true,
  },
  {
    id: "3",
    name: "AIIMS Delhi",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=80",
    address: "Ansari Nagar East, New Delhi",
    rating: 4.9,
    reviewsCount: 5234,
    type: "Government",
    specialties: ["All Specialties", "Research", "Teaching"],
    doctorsCount: 500,
    facilities: ["ICU", "Emergency", "Research Lab", "Trauma Center"],
    feeRange: "₹10 - ₹100",
    isVerified: true,
    availableToday: false,
  },
  {
    id: "4",
    name: "Max Super Specialty Hospital",
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=600&q=80",
    address: "Saket, New Delhi",
    rating: 4.6,
    reviewsCount: 1567,
    type: "Multi-Specialty",
    specialties: ["Oncology", "Neurology", "Cardiology"],
    doctorsCount: 200,
    facilities: ["ICU", "Emergency", "Lab", "Pharmacy"],
    feeRange: "₹700 - ₹3000",
    isVerified: true,
    availableToday: true,
  },
  {
    id: "5",
    name: "Manipal Hospitals",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&q=80",
    address: "HAL Airport Road, Bangalore",
    rating: 4.7,
    reviewsCount: 2100,
    type: "Multi-Specialty",
    specialties: ["Gastroenterology", "Orthopedics", "Oncology"],
    doctorsCount: 220,
    facilities: ["ICU", "Emergency", "Lab", "Blood Bank"],
    feeRange: "₹500 - ₹2000",
    isVerified: true,
    availableToday: true,
  },
  {
    id: "6",
    name: "Kokilaben Hospital",
    image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=600&q=80",
    address: "Andheri West, Mumbai",
    rating: 4.8,
    reviewsCount: 1890,
    type: "Super-Specialty",
    specialties: ["Cardiac Sciences", "Neurosciences", "Transplant"],
    doctorsCount: 280,
    facilities: ["ICU", "NICU", "Emergency", "Helipad"],
    feeRange: "₹800 - ₹3500",
    isVerified: true,
    availableToday: true,
  },
];

const HospitalsPage = () => {
  const [searchParams] = useSearchParams();
  const selectedState = searchParams.get("state") || "";
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState("Recommended");
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb */}
      <div className="border-b border-border bg-card">
        <div className="container py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-primary">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground font-medium">Hospitals</span>
            {selectedState && (
              <>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <span className="text-foreground font-medium">{selectedState}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="container py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filters */}
          <aside className={cn(
            "lg:w-72 shrink-0",
            showFilters ? "block" : "hidden lg:block"
          )}>
            <Card className="p-5 sticky top-24">
              <h3 className="font-semibold text-foreground mb-4">Filters</h3>
              
              {/* Location Filter */}
              <div className="mb-6">
                <label className="text-sm font-medium text-foreground mb-2 block">
                  State / Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <select className="w-full h-10 pl-9 pr-4 rounded-lg border border-input bg-card text-sm focus:ring-2 focus:ring-primary">
                    <option value="">All States</option>
                    {states.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Hospital Type */}
              <div className="mb-6">
                <label className="text-sm font-medium text-foreground mb-3 block">
                  Hospital Type
                </label>
                <div className="space-y-2">
                  {hospitalTypes.map((type) => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="type"
                        checked={selectedType === type}
                        onChange={() => setSelectedType(type)}
                        className="w-4 h-4 text-primary border-input focus:ring-primary"
                      />
                      <span className="text-sm text-foreground">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <label className="text-sm font-medium text-foreground mb-3 block">
                  Minimum Rating
                </label>
                <div className="flex gap-2">
                  {[4, 3.5, 3, 0].map((rating) => (
                    <button
                      key={rating}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-input text-sm hover:border-primary hover:text-primary transition-colors"
                    >
                      {rating > 0 ? (
                        <>
                          <Star className="h-3 w-3 fill-warning text-warning" />
                          {rating}+
                        </>
                      ) : (
                        "Any"
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-primary border-input focus:ring-primary"
                  />
                  <span className="text-sm text-foreground">Available Today</span>
                </label>
              </div>

              <Button variant="outline" className="w-full">
                Clear All Filters
              </Button>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Search & Sort Bar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search hospitals by name..."
                  className="pl-10"
                />
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="lg:hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                </Button>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="h-11 pl-4 pr-10 rounded-lg border border-input bg-card text-sm focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                  >
                    {sortOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                </div>

                <div className="hidden sm:flex border border-input rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={cn(
                      "p-2.5 transition-colors",
                      viewMode === "grid" ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                    )}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={cn(
                      "p-2.5 transition-colors",
                      viewMode === "list" ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                    )}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedState && (
                <Badge variant="primary" className="gap-1">
                  {selectedState}
                  <button className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
              {selectedType !== "All" && (
                <Badge variant="primary" className="gap-1">
                  {selectedType}
                  <button className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
            </div>

            {/* Results Count */}
            <p className="text-muted-foreground mb-4">
              Showing <span className="font-medium text-foreground">{hospitals.length}</span> hospitals
            </p>

            {/* Hospital Grid */}
            <div className={cn(
              "grid gap-6",
              viewMode === "grid" 
                ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" 
                : "grid-cols-1"
            )}>
              {hospitals.map((hospital, index) => (
                <div 
                  key={hospital.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <HospitalCard {...hospital} />
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-10">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                {[1, 2, 3, 4, 5].map((page) => (
                  <Button
                    key={page}
                    variant={page === 1 ? "default" : "outline"}
                    size="sm"
                    className="w-10"
                  >
                    {page}
                  </Button>
                ))}
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </div>
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HospitalsPage;
