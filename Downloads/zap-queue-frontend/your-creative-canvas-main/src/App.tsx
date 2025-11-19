import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import LocationEntry from "./pages/LocationEntry";
import Stations from "./pages/Stations";
import StationDetail from "./pages/StationDetail";
import QueueStatus from "./pages/QueueStatus";
import ChargingSession from "./pages/ChargingSession";
import ScanQR from "./pages/ScanQR";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/location" element={<LocationEntry />} />
          <Route path="/stations" element={<Stations />} />
          <Route path="/station/:id" element={<StationDetail />} />
          <Route path="/scan" element={<ScanQR />} />
          <Route path="/queue/:id" element={<QueueStatus />} />
          <Route path="/charging/:id" element={<ChargingSession />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
