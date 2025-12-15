import { 
  Heart, Brain, Bone, Eye, Baby, Stethoscope, 
  Pill, Scissors, Shield, Smile 
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSearch from "@/components/HeroSearch";
import SpecialtyCard from "@/components/SpecialtyCard";
import HospitalCard from "@/components/HospitalCard";
import DoctorCard from "@/components/DoctorCard";
import LocationBrowser from "@/components/LocationBrowser";
import TestimonialsSection from "@/components/TestimonialsSection";
import StatsSection from "@/components/StatsSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ChevronRight, Video, Clock, Shield as ShieldIcon, Phone } from "lucide-react";

const specialties = [
  { icon: Heart, name: "Cardiology", doctorsCount: 2500, color: "bg-red-500", href: "/doctors?specialty=cardiology" },
  { icon: Brain, name: "Neurology", doctorsCount: 1800, color: "bg-purple-500", href: "/doctors?specialty=neurology" },
  { icon: Bone, name: "Orthopedics", doctorsCount: 2200, color: "bg-blue-500", href: "/doctors?specialty=orthopedics" },
  { icon: Eye, name: "Ophthalmology", doctorsCount: 1500, color: "bg-cyan-500", href: "/doctors?specialty=ophthalmology" },
  { icon: Baby, name: "Pediatrics", doctorsCount: 3000, color: "bg-pink-500", href: "/doctors?specialty=pediatrics" },
  { icon: Stethoscope, name: "General Medicine", doctorsCount: 5000, color: "bg-teal-500", href: "/doctors?specialty=general" },
  { icon: Pill, name: "Dermatology", doctorsCount: 2000, color: "bg-orange-500", href: "/doctors?specialty=dermatology" },
  { icon: Scissors, name: "Surgery", doctorsCount: 1800, color: "bg-indigo-500", href: "/doctors?specialty=surgery" },
  { icon: Shield, name: "Gynecology", doctorsCount: 2500, color: "bg-rose-500", href: "/doctors?specialty=gynecology" },
  { icon: Smile, name: "Dentistry", doctorsCount: 3500, color: "bg-emerald-500", href: "/doctors?specialty=dentistry" },
];

const topHospitals = [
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
    name: "Max Super Specialty",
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
];

const topDoctors = [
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
];

const features = [
  {
    icon: Video,
    title: "Video Consultation",
    description: "Consult with doctors from the comfort of your home via secure video calls.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Book appointments anytime, with emergency services available round the clock.",
  },
  {
    icon: ShieldIcon,
    title: "Verified Doctors",
    description: "All doctors are verified with their medical credentials and experience.",
  },
  {
    icon: Phone,
    title: "Instant Support",
    description: "Get help anytime with our 24/7 customer support helpline.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <HeroSearch />

      {/* Stats */}
      <StatsSection />

      {/* Popular Specialties */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Popular Specialties
              </h2>
              <p className="mt-2 text-muted-foreground">
                Find doctors by specialty and get expert care
              </p>
            </div>
            <Link
              to="/specialties"
              className="flex items-center gap-1 text-primary font-medium hover:underline"
            >
              View all specialties
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {specialties.map((specialty, index) => (
              <div 
                key={specialty.name}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <SpecialtyCard {...specialty} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Location */}
      <LocationBrowser 
        title="Find Hospitals by Location" 
        description="Browse hospitals across major states in India"
      />

      {/* Top Hospitals */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Top Rated Hospitals
              </h2>
              <p className="mt-2 text-muted-foreground">
                Trusted healthcare facilities with excellent patient reviews
              </p>
            </div>
            <Link
              to="/hospitals"
              className="flex items-center gap-1 text-primary font-medium hover:underline"
            >
              View all hospitals
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topHospitals.map((hospital, index) => (
              <div 
                key={hospital.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <HospitalCard {...hospital} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Doctors */}
      <section className="py-12 md:py-16 bg-secondary/30">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Top Rated Doctors
              </h2>
              <p className="mt-2 text-muted-foreground">
                Consult with the best doctors across specialties
              </p>
            </div>
            <Link
              to="/doctors"
              className="flex items-center gap-1 text-primary font-medium hover:underline"
            >
              View all doctors
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {topDoctors.map((doctor, index) => (
              <div 
                key={doctor.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <DoctorCard {...doctor} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Why Choose MediBook?
            </h2>
            <p className="mt-2 text-muted-foreground">
              Your trusted partner for healthcare needs
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="text-center p-6 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-card-hover transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-4">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-hero">
        <div className="container text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Book Your Appointment?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Join millions of patients who trust MediBook for their healthcare needs.
            Find the right doctor and book an appointment in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl">
              Find a Doctor
            </Button>
            <Button variant="hero-outline" size="xl">
              List Your Hospital
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
