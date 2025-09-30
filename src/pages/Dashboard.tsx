import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Leaf, MapPin, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Dashboard() {
  const navigate = useNavigate();

  const travelHistory = [
    { location: "Laiya, San Juan, Batangas", emissions: 6.0, date: "April 16", vehicle: "Car" },
    { location: "Putingbuhangin, San Juan, Batangas", emissions: 2.16, date: "April 1", vehicle: "Motorcycle" },
  ];

  return (
    <div className="min-h-screen bg-gradient-earth pb-24">
      <div className="max-w-2xl mx-auto p-4 pt-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="bg-gradient-eco p-2 rounded-xl shadow-eco">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">Carbon Copy</h1>
            </div>
            <p className="text-sm text-muted-foreground">Welcome Back, Traveler!</p>
          </div>
        </div>

        {/* Welcome Card */}
        <Card className="bg-gradient-eco text-white p-6 rounded-3xl shadow-eco border-0">
          <h2 className="text-xl font-semibold mb-2">Make every journey greener 🌍</h2>
          <p className="text-white/90 text-sm">
            Track your carbon footprint and discover ways to travel more sustainably
          </p>
        </Card>

        {/* Carbon Footprint Summary */}
        <Card className="p-6 rounded-3xl shadow-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-sm text-muted-foreground mb-1 font-semibold">Carbon Footprint Summary</h3>
              <p className="text-4xl font-bold text-primary">6.16 kg</p>
              <p className="text-xs text-muted-foreground mt-1">this month</p>
            </div>
            <div className="bg-primary/10 p-3 rounded-2xl">
              <Leaf className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>

        {/* Monthly Comparison */}
        <Card className="p-6 rounded-3xl shadow-card">
          <h3 className="text-base font-semibold text-foreground mb-4">Monthly Comparison</h3>
          <div className="flex items-end justify-between gap-4 h-40">
            <div className="flex-1 flex flex-col items-center justify-end">
              <div className="w-full bg-primary/30 rounded-t-xl transition-all" style={{ height: "50%" }} />
              <p className="text-xs text-muted-foreground mt-3 font-medium">Mar</p>
              <p className="text-xs font-bold text-foreground">2.16kg</p>
            </div>
            <div className="flex-1 flex flex-col items-center justify-end">
              <div className="w-full bg-primary rounded-t-xl transition-all" style={{ height: "100%" }} />
              <p className="text-xs text-muted-foreground mt-3 font-medium">Apr</p>
              <p className="text-xs font-bold text-foreground">6.16kg</p>
            </div>
            <div className="flex-1 flex flex-col items-center justify-end">
              <div className="w-full bg-muted rounded-t-xl" style={{ height: "0%" }} />
              <p className="text-xs text-muted-foreground mt-3 font-medium">May</p>
              <p className="text-xs font-bold text-muted-foreground">-</p>
            </div>
          </div>
        </Card>

        {/* Recent Travel History */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-foreground">Recent Travel History</h3>
            <Button 
              variant="link" 
              size="sm" 
              className="text-primary p-0 h-auto text-sm"
              onClick={() => toast.info("View full history coming soon!")}
            >
              View full History
            </Button>
          </div>

          {travelHistory.map((trip, index) => (
            <Card key={index} className="p-4 rounded-2xl shadow-card hover:shadow-eco transition-shadow">
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-xl shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground truncate text-sm">{trip.location}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Calendar className="h-3 w-3 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">{trip.date}</p>
                    <span className="text-xs text-muted-foreground">•</span>
                    <p className="text-xs text-muted-foreground">{trip.vehicle}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-bold text-primary">{trip.emissions.toFixed(2)} kg</p>
                  <p className="text-xs text-muted-foreground">CO₂</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Smartwatch Sync Status */}
        <Card className="p-5 rounded-3xl shadow-card bg-secondary/5 border-secondary/20">
          <h3 className="text-base font-semibold text-foreground mb-3">Smartwatch Sync Status</h3>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Latest sync data</p>
            <p className="text-lg font-bold text-green-600">-1.85kg CO₂</p>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Saved through active transport</p>
        </Card>

        {/* Quick Action */}
        <Button
          onClick={() => navigate("/calculator")}
          className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-2xl shadow-eco"
        >
          Calculate New Trip
        </Button>
      </div>

      <BottomNav />
    </div>
  );
}
