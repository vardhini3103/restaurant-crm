import { Button } from "@/components/ui/button";
import { ArrowLeft, Zap, Battery, DollarSign } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const ChargingSession = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-primary text-primary-foreground flex flex-col">
      {/* Header */}
      <div className="p-6">
        <Link to="/stations">
          <Button variant="ghost" size="icon" className="text-primary-foreground">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
      </div>

      {/* Charging Progress */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12 space-y-8">
        {/* Circular Progress */}
        <div className="relative">
          <svg className="w-48 h-48 transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-primary-foreground/20"
            />
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="hsl(var(--success))"
              strokeWidth="8"
              fill="none"
              strokeDasharray={553}
              strokeDashoffset={553 - (553 * 32) / 100}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold">32</span>
            <span className="text-sm text-primary-foreground/70">% Remaining</span>
          </div>
        </div>

        {/* Stats */}
        <div className="w-full space-y-4">
          <div className="flex items-center gap-4 bg-primary-foreground/10 rounded-2xl p-4 backdrop-blur-sm">
            <Zap className="w-5 h-5 text-success" />
            <div className="flex-1">
              <p className="text-sm text-primary-foreground/70">Scientific easts</p>
              <p className="font-semibold">Fast Charging Active</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-primary-foreground/10 rounded-2xl p-4 backdrop-blur-sm">
            <Battery className="w-5 h-5 text-success" />
            <div className="flex-1">
              <p className="text-sm text-primary-foreground/70">Energy delivered</p>
              <p className="font-semibold">24.5 kWh</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-primary-foreground/10 rounded-2xl p-4 backdrop-blur-sm">
            <DollarSign className="w-5 h-5 text-info" />
            <div className="flex-1">
              <p className="text-sm text-primary-foreground/70">Cost estimate</p>
              <p className="font-semibold">₹240</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <Link to={`/station/${id}`} className="w-full">
          <Button variant="info" size="lg" className="w-full">
            View Station Details
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ChargingSession;
