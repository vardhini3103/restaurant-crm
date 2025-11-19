import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Navigation, Zap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const LocationEntry = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    if (location.trim()) {
      navigate("/stations", { state: { location } });
    }
  };

  const handleUseCurrentLocation = () => {
    // Simulate getting current location
    setLocation("Bangalore, Karnataka");
    setTimeout(() => {
      navigate("/stations", { state: { location: "Bangalore, Karnataka" } });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-16 px-6">
        <div className="w-20 h-20 rounded-full border-4 border-primary-foreground flex items-center justify-center mb-6 mx-auto">
          <Zap className="w-10 h-10" fill="currentColor" />
        </div>
        <h1 className="text-3xl font-bold mb-2 text-center">ZapQueue</h1>
        <p className="text-primary-foreground/80 text-sm text-center">
          Find charging stations near you
        </p>
      </div>

      {/* Location Entry */}
      <div className="flex-1 px-6 py-12 space-y-6">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">
            Where are you looking to charge?
          </h2>
          <p className="text-muted-foreground">
            Enter your location to find nearby EV charging stations
          </p>
        </div>

        {/* Location Input */}
        <div className="space-y-4">
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Enter location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className="pl-12 h-14 rounded-2xl text-base"
            />
          </div>

          <Button
            variant="success"
            size="lg"
            className="w-full"
            onClick={handleSearch}
            disabled={!location.trim()}
          >
            Search Stations
          </Button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 py-4">
          <div className="flex-1 h-px bg-border" />
          <span className="text-sm text-muted-foreground">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Use Current Location */}
        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={handleUseCurrentLocation}
        >
          <Navigation className="w-5 h-5 mr-2" />
          Use Current Location
        </Button>
      </div>
    </div>
  );
};

export default LocationEntry;
