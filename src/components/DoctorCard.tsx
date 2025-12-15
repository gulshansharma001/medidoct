import { Link } from "react-router-dom";
import { Star, MapPin, Clock, ThumbsUp, Video, BadgeCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface DoctorCardProps {
  id: string;
  name: string;
  image: string;
  specialty: string;
  qualification: string;
  experience: number;
  hospital: string;
  location: string;
  rating: number;
  reviewsCount: number;
  fee: number;
  languages: string[];
  isVerified?: boolean;
  hasVideoConsult?: boolean;
  nextAvailable?: string;
}

const DoctorCard = ({
  id,
  name,
  image,
  specialty,
  qualification,
  experience,
  hospital,
  location,
  rating,
  reviewsCount,
  fee,
  languages,
  isVerified = true,
  hasVideoConsult = true,
  nextAvailable = "Today",
}: DoctorCardProps) => {
  return (
    <Card hover className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Doctor Image */}
          <div className="relative shrink-0">
            <img
              src={image}
              alt={name}
              className="w-20 h-20 md:w-24 md:h-24 rounded-xl object-cover"
            />
            {isVerified && (
              <div className="absolute -bottom-1 -right-1 p-1 bg-primary rounded-full">
                <BadgeCheck className="h-3 w-3 text-primary-foreground" />
              </div>
            )}
          </div>

          {/* Doctor Info */}
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground line-clamp-1">{name}</h3>
                <p className="text-sm text-primary font-medium">{specialty}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="font-semibold text-sm">{rating}</span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground line-clamp-1">
              {qualification} • {experience} years exp
            </p>

            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              <span className="line-clamp-1">{hospital}, {location}</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <ThumbsUp className="h-3 w-3" />
                <span>{reviewsCount} recommendations</span>
              </div>
              {hasVideoConsult && (
                <Badge variant="primary" className="text-xs">
                  <Video className="h-3 w-3 mr-1" />
                  Video Consult
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-success" />
              <span className="text-sm font-medium text-success">
                {nextAvailable === "Today" ? "Available Today" : `Next: ${nextAvailable}`}
              </span>
            </div>
            <p className="text-sm">
              <span className="text-muted-foreground">Fee: </span>
              <span className="font-semibold text-foreground">₹{fee}</span>
            </p>
          </div>
          <div className="flex gap-2">
            <Link to={`/doctors/${id}`}>
              <Button variant="outline" size="sm">
                View Profile
              </Button>
            </Link>
            <Link to={`/book/${id}`}>
              <Button size="sm">Book Now</Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DoctorCard;
