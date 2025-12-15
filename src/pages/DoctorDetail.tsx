import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  Star, MapPin, Clock, Calendar, ThumbsUp, Video, 
  BadgeCheck, ChevronRight, GraduationCap, Award,
  MessageSquare, Heart, Share2
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Mock doctor data
const doctorData = {
  id: "1",
  name: "Dr. Arun Sharma",
  image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
  specialty: "Cardiologist",
  qualification: "MD, DM (Cardiology), FACC",
  experience: 25,
  hospital: "Apollo Hospitals",
  location: "Chennai",
  address: "21, Greams Lane, Off Greams Road, Chennai - 600006",
  rating: 4.9,
  reviewsCount: 1250,
  fee: 1500,
  languages: ["English", "Hindi", "Tamil"],
  isVerified: true,
  hasVideoConsult: true,
  bio: "Dr. Arun Sharma is a renowned cardiologist with over 25 years of experience in treating complex cardiac conditions. He specializes in interventional cardiology, heart failure management, and preventive cardiology.",
  education: [
    { degree: "MD (Medicine)", institute: "AIIMS Delhi", year: "1995" },
    { degree: "DM (Cardiology)", institute: "PGI Chandigarh", year: "1998" },
    { degree: "FACC", institute: "American College of Cardiology", year: "2005" },
  ],
  awards: [
    "Best Cardiologist Award - 2020",
    "Excellence in Healthcare - 2018",
    "Life Time Achievement Award - Indian Heart Association",
  ],
  services: [
    "Angioplasty", "Heart Bypass Surgery", "Pacemaker Implantation",
    "ECG", "Echo", "Stress Test", "Cardiac Consultation"
  ],
};

const timeSlots = [
  { time: "09:00 AM", available: true },
  { time: "09:30 AM", available: false },
  { time: "10:00 AM", available: true },
  { time: "10:30 AM", available: true },
  { time: "11:00 AM", available: false },
  { time: "11:30 AM", available: true },
  { time: "02:00 PM", available: true },
  { time: "02:30 PM", available: true },
  { time: "03:00 PM", available: false },
  { time: "03:30 PM", available: true },
  { time: "04:00 PM", available: true },
  { time: "04:30 PM", available: true },
];

const reviews = [
  {
    id: 1,
    name: "Ramesh Kumar",
    rating: 5,
    date: "2 days ago",
    text: "Dr. Sharma is an excellent doctor. He explained my heart condition in detail and gave me the best treatment. Highly recommended!",
  },
  {
    id: 2,
    name: "Priya S.",
    rating: 5,
    date: "1 week ago",
    text: "Very thorough examination and caring approach. The doctor took his time to answer all my questions.",
  },
  {
    id: 3,
    name: "Suresh M.",
    rating: 4,
    date: "2 weeks ago",
    text: "Good experience overall. The waiting time was a bit long but the consultation was worth it.",
  },
];

const DoctorDetail = () => {
  const { id } = useParams();
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [consultType, setConsultType] = useState<"clinic" | "video">("clinic");

  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb */}
      <div className="border-b border-border bg-card">
        <div className="container py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-primary">Home</Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <Link to="/doctors" className="text-muted-foreground hover:text-primary">Doctors</Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground font-medium">{doctorData.name}</span>
          </div>
        </div>
      </div>

      <div className="container py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Doctor Info - Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Card */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="relative shrink-0">
                    <img
                      src={doctorData.image}
                      alt={doctorData.name}
                      className="w-32 h-32 rounded-xl object-cover"
                    />
                    {doctorData.isVerified && (
                      <div className="absolute -bottom-2 -right-2 p-1.5 bg-primary rounded-full">
                        <BadgeCheck className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h1 className="text-2xl font-bold text-foreground">{doctorData.name}</h1>
                        <p className="text-primary font-medium">{doctorData.specialty}</p>
                        <p className="text-sm text-muted-foreground">{doctorData.qualification}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="icon">
                          <Heart className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-warning text-warning" />
                        <span className="font-semibold">{doctorData.rating}</span>
                        <span className="text-muted-foreground">({doctorData.reviewsCount} reviews)</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{doctorData.experience} years experience</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <ThumbsUp className="h-4 w-4" />
                        <span>98% recommended</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{doctorData.hospital}, {doctorData.address}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {doctorData.hasVideoConsult && (
                        <Badge variant="primary">
                          <Video className="h-3 w-3 mr-1" />
                          Video Consultation
                        </Badge>
                      )}
                      {doctorData.languages.map((lang) => (
                        <Badge key={lang} variant="muted">{lang}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* About */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-3">About</h2>
                <p className="text-muted-foreground">{doctorData.bio}</p>
              </CardContent>
            </Card>

            {/* Education & Awards */}
            <div className="grid sm:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    Education
                  </h2>
                  <div className="space-y-3">
                    {doctorData.education.map((edu, i) => (
                      <div key={i} className="border-l-2 border-primary/20 pl-4">
                        <p className="font-medium text-foreground">{edu.degree}</p>
                        <p className="text-sm text-muted-foreground">{edu.institute}</p>
                        <p className="text-xs text-muted-foreground">{edu.year}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    Awards & Recognition
                  </h2>
                  <ul className="space-y-2">
                    {doctorData.awards.map((award, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <span className="text-muted-foreground">{award}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Services */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Services Offered</h2>
                <div className="flex flex-wrap gap-2">
                  {doctorData.services.map((service) => (
                    <Badge key={service} variant="secondary">{service}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    Patient Reviews
                  </h2>
                  <Button variant="outline" size="sm">View All</Button>
                </div>

                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-border last:border-0 pb-4 last:pb-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-sm font-medium text-primary">
                              {review.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-foreground text-sm">{review.name}</p>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-warning text-warning" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{review.text}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Card - Right Column */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Book Appointment</h3>
                  <p className="text-lg font-bold text-primary">₹{doctorData.fee}</p>
                </div>

                {/* Consultation Type */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  <button
                    onClick={() => setConsultType("clinic")}
                    className={cn(
                      "p-3 rounded-lg border-2 text-sm font-medium transition-all",
                      consultType === "clinic"
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <MapPin className="h-4 w-4 mx-auto mb-1" />
                    In Clinic
                  </button>
                  <button
                    onClick={() => setConsultType("video")}
                    className={cn(
                      "p-3 rounded-lg border-2 text-sm font-medium transition-all",
                      consultType === "video"
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <Video className="h-4 w-4 mx-auto mb-1" />
                    Video Consult
                  </button>
                </div>

                {/* Date Selection */}
                <div className="mb-4">
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    <Calendar className="h-4 w-4 inline mr-1" />
                    Select Date
                  </label>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {dates.map((date, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedDate(i)}
                        className={cn(
                          "flex flex-col items-center p-2 rounded-lg min-w-[60px] transition-all",
                          selectedDate === i
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary hover:bg-secondary/80"
                        )}
                      >
                        <span className="text-xs">
                          {date.toLocaleDateString("en-US", { weekday: "short" })}
                        </span>
                        <span className="text-lg font-semibold">{date.getDate()}</span>
                        <span className="text-xs">
                          {date.toLocaleDateString("en-US", { month: "short" })}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    <Clock className="h-4 w-4 inline mr-1" />
                    Select Time
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.time}
                        onClick={() => slot.available && setSelectedSlot(slot.time)}
                        disabled={!slot.available}
                        className={cn(
                          "p-2 rounded-lg text-sm font-medium transition-all",
                          !slot.available && "opacity-50 cursor-not-allowed bg-muted",
                          slot.available && selectedSlot === slot.time
                            ? "bg-primary text-primary-foreground"
                            : slot.available && "bg-secondary hover:bg-secondary/80"
                        )}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>

                <Button className="w-full" size="lg" disabled={!selectedSlot}>
                  {selectedSlot 
                    ? `Book for ${selectedSlot}` 
                    : "Select a time slot"}
                </Button>

                <p className="text-xs text-muted-foreground text-center mt-3">
                  By booking, you agree to our Terms & Conditions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DoctorDetail;
