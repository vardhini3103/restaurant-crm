import { Button } from "@/components/ui/button";
import { Zap, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Welcome = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <div className="bg-primary text-primary-foreground py-16 px-6 flex-1 flex flex-col items-center justify-center">
        <div className="w-24 h-24 rounded-full border-4 border-primary-foreground flex items-center justify-center mb-6 animate-pulse">
          <Zap className="w-12 h-12" fill="currentColor" />
        </div>
        <h1 className="text-4xl font-bold mb-2 text-center">ZapQueue</h1>
        <p className="text-primary-foreground/80 text-sm text-center">
          EV Charging Queue Management
        </p>
      </div>

      {/* Feature Cards */}
      <div className="px-6 py-12 space-y-6 flex-1">
        <div className="bg-card rounded-3xl p-8 shadow-lg flex flex-col items-center text-center space-y-4">
          <div className="relative">
            <Clock className="w-12 h-12 text-info" />
          </div>
          <h2 className="text-2xl font-bold text-card-foreground">
            Smart Charging Sessions
          </h2>
          <p className="text-muted-foreground">
            Know your charging time before you arrive
          </p>
          <Link to="/location" className="w-full">
            <Button variant="success" size="lg" className="w-full">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
