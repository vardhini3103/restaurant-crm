import { Button } from "@/components/ui/button";
import { ArrowLeft, QrCode } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const ScanQR = () => {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);

  const handleManualEntry = () => {
    // For demo purposes, navigate to queue with station 1
    navigate("/queue/1");
  };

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

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold px-8">
            Scan the QR Code at the Charging Station to Check-in
          </h1>
        </div>

        {/* QR Scanner Area */}
        <div className="relative w-full max-w-sm aspect-square">
          <div className="absolute inset-0 bg-primary-foreground/10 backdrop-blur-sm rounded-3xl flex items-center justify-center overflow-hidden">
            {/* QR Code placeholder/scanner area */}
            <div className="w-64 h-64 bg-primary-foreground/20 rounded-2xl flex items-center justify-center border-4 border-primary-foreground/40">
              <QrCode className="w-32 h-32 text-primary-foreground/60" />
            </div>
            
            {/* Scanning frame corners */}
            <div className="absolute top-12 left-12 w-16 h-16 border-t-4 border-l-4 border-success rounded-tl-2xl" />
            <div className="absolute top-12 right-12 w-16 h-16 border-t-4 border-r-4 border-success rounded-tr-2xl" />
            <div className="absolute bottom-12 left-12 w-16 h-16 border-b-4 border-l-4 border-success rounded-bl-2xl" />
            <div className="absolute bottom-12 right-12 w-16 h-16 border-b-4 border-r-4 border-success rounded-br-2xl" />
          </div>
        </div>

        {/* Station ID Display */}
        <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl px-6 py-4 w-full max-w-sm">
          <p className="text-center text-sm text-primary-foreground/80">
            Station ID: <span className="font-semibold">Clar BU</span>
          </p>
        </div>

        {/* Manual Entry Button */}
        <Button 
          variant="outline" 
          size="lg" 
          className="w-full max-w-sm bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20"
          onClick={handleManualEntry}
        >
          Enter Station ID Manually
        </Button>

        <p className="text-xs text-primary-foreground/60 text-center max-w-sm">
          Point your camera at the QR code displayed at the charging station
        </p>
      </div>
    </div>
  );
};

export default ScanQR;
