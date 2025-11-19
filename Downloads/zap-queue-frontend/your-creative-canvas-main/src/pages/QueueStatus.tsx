import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Clock, AlertCircle } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const QueueStatus = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-primary text-primary-foreground flex flex-col">
      {/* Header */}
      <div className="p-6">
        <Link to={`/station/${id}`}>
          <Button variant="ghost" size="icon" className="text-primary-foreground">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
      </div>

      {/* Queue Status */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12 space-y-8">
        <div className="text-center">
          <p className="text-sm text-primary-foreground/70 mb-2">You are in Queue</p>
          <h1 className="text-6xl font-bold mb-6">15 mins</h1>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-primary-foreground/70">Position</span>
              <span className="font-semibold text-2xl">3</span>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-primary-foreground/70">Estimated Wait</span>
                <span className="font-bold text-2xl">12 mins</span>
              </div>
              <Progress value={60} className="h-2 bg-primary-foreground/20" />
            </div>
          </div>
        </div>

        {/* Station Info */}
        <div className="bg-primary-foreground/10 rounded-2xl p-4 w-full backdrop-blur-sm">
          <div className="flex items-center gap-2 text-sm">
            <AlertCircle className="w-4 h-4" />
            <span>Station ID: 3.40 p13v16K.T776</span>
          </div>
        </div>

        {/* Action Button */}
        <Link to={`/charging/${id}`} className="w-full">
          <Button variant="success" size="lg" className="w-full">
            Confirm Check-in
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default QueueStatus;
