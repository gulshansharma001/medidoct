import { Link } from "react-router-dom";
import { Star, MapPin, Clock, Building2, Users, BadgeCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface HospitalCardProps {
  id: string;
  name: string;
  image: string;
  address: string;
  rating: number;
  reviewsCount: number;
  type: string;
  specialties: string[];
  doctorsCount: number;
  facilities: string[];
  feeRange: string;
  isVerified?: boolean;
  availableToday?: boolean;
}

const HospitalCard = ({
  id,
  name,
  image,
  address,
  rating,
  reviewsCount,
  type,
  specialties,
  doctorsCount,
  facilities,
  feeRange,
  isVerified = true,
  availableToday = true,
}: HospitalCardProps) => {
  return (
    <Card hover className="overflow-hidden">
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm">
            {type}
          </Badge>
          {availableToday && (
            <Badge variant="success" className="bg-success/90 text-success-foreground">
              <Clock className="h-3 w-3 mr-1" />
              Available Today
            </Badge>
          )}
        </div>
        {isVerified && (
          <div className="absolute top-3 right-3">
            <Badge className="bg-primary/90 backdrop-blur-sm">
              <BadgeCheck className="h-3 w-3 mr-1" />
              Verified
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4 space-y-3">
        {/* Name & Rating */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-base text-foreground line-clamp-1">{name}</h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span className="font-semibold text-sm">{rating}</span>
            <span className="text-xs text-muted-foreground">({reviewsCount})</span>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
          <span className="line-clamp-1">{address}</span>
        </div>

        {/* Specialties */}
        <div className="flex flex-wrap gap-1.5">
          {specialties.slice(0, 3).map((specialty) => (
            <Badge key={specialty} variant="muted" className="text-xs">
              {specialty}
            </Badge>
          ))}
          {specialties.length > 3 && (
            <Badge variant="muted" className="text-xs">
              +{specialties.length - 3} more
            </Badge>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{doctorsCount} Doctors</span>
          </div>
          <div className="flex items-center gap-1">
            <Building2 className="h-4 w-4" />
            <span>{facilities.length} Facilities</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground">Consultation Fee</p>
            <p className="font-semibold text-primary">{feeRange}</p>
          </div>
          <Link to={`/hospitals/${id}`}>
            <Button size="sm">View Details</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default HospitalCard;
