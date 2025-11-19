import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, MapPin, Clock, Users, Zap } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const StationDetail = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6">
        <Link to="/stations">
          <Button variant="ghost" size="icon" className="text-primary-foreground mb-4">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold">Station {id}</h1>
        <div className="flex items-center gap-2 mt-2 text-primary-foreground/80">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">Distance - 9.5 km</span>
        </div>
      </div>

      {/* Details */}
      <div className="p-6 space-y-6">
        <div className="bg-card rounded-2xl p-6 shadow-lg space-y-4">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Working Hours</p>
              <p className="font-semibold">24/7</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground mb-1">Type</p>
              <Badge variant="outline">CCS/AC</Badge>
            </div>
          </div>
        </div>

        {/* Live Queue */}
        <div className="bg-card rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-info" />
            Live Queue
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">People</span>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-muted border-2 border-card" />
                  <div className="w-8 h-8 rounded-full bg-muted border-2 border-card" />
                  <div className="w-8 h-8 rounded-full bg-muted border-2 border-card" />
                </div>
                <span className="text-3xl font-bold text-success">6</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">
                  Estimated Wait: <span className="font-semibold text-foreground">26 mins</span>
                </span>
              </div>
              <Progress value={45} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2 text-right">13 more</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link to="/scan" className="block">
            <Button variant="success" size="lg" className="w-full">
              Scan QR to Join Queue
            </Button>
          </Link>
          <Link to={`/queue/${id}`} className="block">
            <Button variant="outline" size="lg" className="w-full">
              Join Queue Manually
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StationDetail;
