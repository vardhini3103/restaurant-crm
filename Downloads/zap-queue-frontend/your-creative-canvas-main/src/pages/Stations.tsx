import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Navigation } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const stations = [
  {
    id: 1,
    name: "Station 1",
    address: "Indiranagar, Bangalore",
    distance: "2.3 km",
    outlets: 13,
    status: "available",
    availability: "06 CCS Available",
  },
  {
    id: 2,
    name: "Station 2",
    address: "Koramangala, Bangalore",
    distance: "3.8 km",
    outlets: 7,
    status: "limited",
    availability: "02 CCS Available",
  },
  {
    id: 3,
    name: "Station 3",
    address: "Whitefield, Bangalore",
    distance: "5.2 km",
    outlets: 12,
    status: "available",
    availability: "08 CCS Available",
  },
];

const Stations = () => {
  const location = useLocation();
  const userLocation = location.state?.location || "Bangalore, Karnataka";

  return (
    <div className="min-h-screen bg-primary text-primary-foreground">
      {/* Header */}
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <Link to="/location">
            <Button variant="ghost" size="icon" className="text-primary-foreground">
              <ArrowLeft className="w-6 h-6" />
            </Button>
          </Link>
          <div className="flex-1 text-center">
            <span className="font-semibold">{userLocation}</span>
          </div>
          <Button variant="ghost" size="icon" className="text-primary-foreground">
            <Navigation className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Station List */}
      <div className="px-6 pb-6 space-y-4">
        {stations.map((station) => (
          <div
            key={station.id}
            className="bg-card text-card-foreground rounded-2xl p-5 shadow-lg"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-lg font-bold mb-1">{station.name}</h3>
                <p className="text-sm text-muted-foreground">{station.address}</p>
              </div>
              <Badge variant="outline" className="text-xs">
                {station.outlets} outlets
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge
                  variant={station.status === "available" ? "success" : "info"}
                  className="px-3 py-1"
                >
                  {station.availability}
                </Badge>
                <Link to={`/station/${station.id}`}>
                  <Button variant="info" size="sm">
                    Navigate
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stations;
