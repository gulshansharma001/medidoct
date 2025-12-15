import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { 
  Search, MapPin, SlidersHorizontal, Star, 
  ChevronRight, Grid3X3, List, ChevronDown, Video, User
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DoctorCard from "@/components/DoctorCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const specialties = [
  "All Specialties", "Cardiology", "Dermatology", "Neurology", 
  "Orthopedics", "Pediatrics", "Gynecology", "General Medicine"
];

const experienceRanges = ["Any", "0-5 years", "5-10 years", "10-20 years", "20+ years"];
const sortOptions = ["Recommended", "Rating: High to Low", "Fee: Low to High", "Experience"];
const genders = ["All", "Male", "Female"];

const doctors = [
  {
    id: "1",
    name: "Dr. Arun Sharma",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=80",
    specialty: "Cardiologist",
    qualification: "MD, DM (Cardiology), FACC",
    experience: 25,
    hospital: "Apollo Hospitals",
    location: "Chennai",
    rating: 4.9,
    reviewsCount: 1250,
    fee: 1500,
    languages: ["English", "Hindi", "Tamil"],
    isVerified: true,
    hasVideoConsult: true,
    nextAvailable: "Today",
  },
  {
    id: "2",
    name: "Dr. Priya Menon",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&q=80",
    specialty: "Dermatologist",
    qualification: "MD (Dermatology)",
    experience: 15,
    hospital: "Fortis Healthcare",
    location: "Mumbai",
    rating: 4.8,
    reviewsCount: 890,
    fee: 800,
    languages: ["English", "Hindi", "Marathi"],
    isVerified: true,
    hasVideoConsult: true,
    nextAvailable: "Today",
  },
  {
    id: "3",
    name: "Dr. Vikram Singh",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&q=80",
    specialty: "Orthopedic Surgeon",
    qualification: "MS (Ortho), MCh",
    experience: 20,
    hospital: "Max Hospital",
    location: "Delhi",
    rating: 4.7,
    reviewsCount: 756,
    fee: 1200,
    languages: ["English", "Hindi", "Punjabi"],
    isVerified: true,
    hasVideoConsult: false,
    nextAvailable: "Tomorrow",
  },
  {
    id: "4",
    name: "Dr. Sneha Reddy",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&q=80",
    specialty: "Pediatrician",
    qualification: "MD (Pediatrics), DCH",
    experience: 12,
    hospital: "Rainbow Hospital",
    location: "Hyderabad",
    rating: 4.9,
    reviewsCount: 1100,
    fee: 600,
    languages: ["English", "Hindi", "Telugu"],
    isVerified: true,
    hasVideoConsult: true,
    nextAvailable: "Today",
  },
  {
    id: "5",
    name: "Dr. Amit Patel",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&q=80",
    specialty: "Neurologist",
    qualification: "MD, DM (Neurology)",
    experience: 18,
    hospital: "Narayana Health",
    location: "Bangalore",
    rating: 4.6,
    reviewsCount: 678,
    fee: 1000,
    languages: ["English", "Hindi", "Kannada"],
    isVerified: true,
    hasVideoConsult: true,
    nextAvailable: "Today",
  },
  {
    id: "6",
    name: "Dr. Kavitha Nair",
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=300&q=80",
    specialty: "Gynecologist",
    qualification: "MD, DGO",
    experience: 22,
    hospital: "Aster Medcity",
    location: "Kochi",
    rating: 4.8,
    reviewsCount: 920,
    fee: 700,
    languages: ["English", "Hindi", "Malayalam"],
    isVerified: true,
    hasVideoConsult: true,
    nextAvailable: "Today",
  },
];

const DoctorsPage = () => {
  const [searchParams] = useSearchParams();
  const selectedSpecialty = searchParams.get("specialty") || "";
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [selectedExperience, setSelectedExperience] = useState("Any");
  const [selectedGender, setSelectedGender] = useState("All");
  const [sortBy, setSortBy] = useState("Recommended");
  const [showFilters, setShowFilters] = useState(false);
  const [videoConsultOnly, setVideoConsultOnly] = useState(false);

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
            <span className="text-foreground font-medium">Doctors</span>
            {selectedSpecialty && (
              <>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <span className="text-foreground font-medium capitalize">{selectedSpecialty}</span>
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
                  Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Enter location..." className="pl-9" />
                </div>
              </div>

              {/* Specialty Filter */}
              <div className="mb-6">
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Specialty
                </label>
                <select className="w-full h-10 px-4 rounded-lg border border-input bg-card text-sm focus:ring-2 focus:ring-primary">
                  {specialties.map((spec) => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              {/* Experience */}
              <div className="mb-6">
                <label className="text-sm font-medium text-foreground mb-3 block">
                  Experience
                </label>
                <div className="space-y-2">
                  {experienceRanges.map((range) => (
                    <label key={range} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="experience"
                        checked={selectedExperience === range}
                        onChange={() => setSelectedExperience(range)}
                        className="w-4 h-4 text-primary border-input focus:ring-primary"
                      />
                      <span className="text-sm text-foreground">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Gender */}
              <div className="mb-6">
                <label className="text-sm font-medium text-foreground mb-3 block">
                  Doctor Gender
                </label>
                <div className="flex gap-2">
                  {genders.map((gender) => (
                    <button
                      key={gender}
                      onClick={() => setSelectedGender(gender)}
                      className={cn(
                        "flex items-center gap-1 px-3 py-1.5 rounded-lg border text-sm transition-colors",
                        selectedGender === gender 
                          ? "border-primary bg-primary/10 text-primary" 
                          : "border-input hover:border-primary"
                      )}
                    >
                      <User className="h-3 w-3" />
                      {gender}
                    </button>
                  ))}
                </div>
              </div>

              {/* Video Consult */}
              <div className="mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={videoConsultOnly}
                    onChange={(e) => setVideoConsultOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-primary border-input focus:ring-primary"
                  />
                  <Video className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">Video Consultation Available</span>
                </label>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <label className="text-sm font-medium text-foreground mb-3 block">
                  Minimum Rating
                </label>
                <div className="flex gap-2 flex-wrap">
                  {[4.5, 4, 3.5, 0].map((rating) => (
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
                  placeholder="Search doctors by name, specialty..."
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
              {selectedSpecialty && (
                <Badge variant="primary" className="gap-1 capitalize">
                  {selectedSpecialty}
                  <button className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
              {selectedExperience !== "Any" && (
                <Badge variant="primary" className="gap-1">
                  {selectedExperience}
                  <button className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
              {videoConsultOnly && (
                <Badge variant="primary" className="gap-1">
                  Video Consultation
                  <button className="ml-1 hover:text-destructive">×</button>
                </Badge>
              )}
            </div>

            {/* Results Count */}
            <p className="text-muted-foreground mb-4">
              Showing <span className="font-medium text-foreground">{doctors.length}</span> doctors
            </p>

            {/* Doctor List */}
            <div className={cn(
              "grid gap-4",
              viewMode === "grid" 
                ? "grid-cols-1 lg:grid-cols-2" 
                : "grid-cols-1"
            )}>
              {doctors.map((doctor, index) => (
                <div 
                  key={doctor.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <DoctorCard {...doctor} />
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

export default DoctorsPage;
