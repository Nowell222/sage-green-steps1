import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator as CalcIcon, Leaf, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function Calculator() {
  const navigate = useNavigate();
  const [vehicleType, setVehicleType] = useState("");
  const [distance, setDistance] = useState("");
  const [frequency, setFrequency] = useState("");
  const [result, setResult] = useState<number | null>(null);

  // Emission factors (kg CO2 per km)
  const emissionFactors: Record<string, number> = {
    walking: 0,
    bicycle: 0,
    tricycle: 0.120,
    motorcycle: 0.103,
    jeepney: 0.089,
    car_petrol: 0.192,
    car_diesel: 0.171,
    car_electric: 0.053,
    bus: 0.089,
    van: 0.213,
  };

  const frequencyMultipliers: Record<string, number> = {
    once: 1,
    daily: 30,
    weekly: 4,
    monthly: 1,
  };

  const calculateEmissions = () => {
    if (!vehicleType || !distance || !frequency) {
      toast.error("Please fill in all fields");
      return;
    }

    const emissionFactor = emissionFactors[vehicleType];
    const distanceNum = parseFloat(distance);
    const multiplier = frequencyMultipliers[frequency];

    const emissions = emissionFactor * distanceNum * multiplier;
    setResult(emissions);
    toast.success("Emissions calculated!");
  };

  return (
    <div className="min-h-screen bg-gradient-earth pb-24">
      <div className="max-w-2xl mx-auto p-4 pt-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="bg-gradient-eco p-2 rounded-xl shadow-eco">
                <CalcIcon className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">Carbon Calculator</h1>
            </div>
            <p className="text-sm text-muted-foreground">Calculate your travel emissions</p>
          </div>
        </div>

        {/* Calculator Card */}
        <Card className="p-6 rounded-3xl shadow-card space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-2">Trip Details</h2>
            <p className="text-sm text-muted-foreground">
              Enter your travel information to calculate carbon emissions
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="vehicleType" className="font-medium">Travel Mode</Label>
              <Select value={vehicleType} onValueChange={setVehicleType}>
                <SelectTrigger id="vehicleType" className="h-12 rounded-xl">
                  <SelectValue placeholder="Select vehicle type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="walking">Walking</SelectItem>
                  <SelectItem value="bicycle">Bicycle</SelectItem>
                  <SelectItem value="tricycle">Tricycle</SelectItem>
                  <SelectItem value="motorcycle">Motorcycle</SelectItem>
                  <SelectItem value="jeepney">Jeepney</SelectItem>
                  <SelectItem value="car_petrol">Car (Petrol)</SelectItem>
                  <SelectItem value="car_diesel">Car (Diesel)</SelectItem>
                  <SelectItem value="car_electric">Car (Electric)</SelectItem>
                  <SelectItem value="bus">Bus</SelectItem>
                  <SelectItem value="van">Van</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="distance" className="font-medium">Distance (km)</Label>
              <Input
                id="distance"
                type="number"
                placeholder="Enter distance traveled"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                className="h-12 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="frequency" className="font-medium">Travel Frequency</Label>
              <Select value={frequency} onValueChange={setFrequency}>
                <SelectTrigger id="frequency" className="h-12 rounded-xl">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="once">One-time trip</SelectItem>
                  <SelectItem value="daily">Daily (30 days)</SelectItem>
                  <SelectItem value="weekly">Weekly (4 times)</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            onClick={calculateEmissions}
            className="w-full h-14 bg-gradient-eco hover:opacity-90 transition-opacity text-white font-bold rounded-xl shadow-eco uppercase"
          >
            CALCULATE
          </Button>
        </Card>

        {/* Results Card */}
        {result !== null && (
          <Card className="p-6 rounded-3xl shadow-eco bg-primary/5 border-primary/20">
            <div className="text-center space-y-4">
              <div className="bg-gradient-eco p-4 rounded-2xl inline-block">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-sm text-muted-foreground mb-1 font-medium">Total Carbon Emissions</h3>
                <p className="text-5xl font-bold text-primary">{result.toFixed(2)} kg</p>
                <p className="text-xs text-muted-foreground mt-1">CO₂ emissions</p>
              </div>
              
              <div className="pt-4 border-t border-border space-y-2">
                <p className="text-sm text-muted-foreground">
                  This is equivalent to burning{" "}
                  <span className="font-bold text-foreground">
                    {(result * 0.5).toFixed(2)} kg of wood
                  </span>
                </p>
                <p className="text-sm text-muted-foreground">
                  You would need{" "}
                  <span className="font-bold text-foreground">
                    {Math.ceil(result * 0.05)} trees
                  </span>{" "}
                  to offset this
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Sage AI Help Card */}
        <Card
          className="p-4 rounded-2xl shadow-card bg-gradient-sage text-white cursor-pointer hover:opacity-90 transition-opacity"
          onClick={() => navigate("/sage-ai")}
        >
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-xl">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Need help with calculations?</h3>
              <p className="text-sm text-white/90">Ask Sage AI for personalized tips!</p>
            </div>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
