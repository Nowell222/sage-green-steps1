import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Settings, LogOut, Leaf, TrendingDown, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-earth pb-24">
      <div className="max-w-2xl mx-auto p-4 pt-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-eco p-3 rounded-2xl shadow-eco">
            <User className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">User Profile</h1>
            <p className="text-sm text-muted-foreground">Christian James Aguila</p>
          </div>
        </div>

        {/* Profile Card */}
        <Card className="p-6 rounded-3xl shadow-card">
          <div className="text-center space-y-3">
            <div className="bg-gradient-sage p-4 rounded-2xl inline-block">
              <User className="h-12 w-12 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Christian James Aguila</h2>
              <p className="text-sm text-muted-foreground">Traveler Type: Occasional Explorer</p>
            </div>
          </div>
        </Card>

        {/* Monthly Emissions Breakdown */}
        <Card className="p-6 rounded-3xl shadow-card space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Monthly Emissions Breakdown</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-primary/5 p-4 rounded-2xl">
              <p className="text-xs text-muted-foreground mb-1">This Month (April)</p>
              <p className="text-2xl font-bold text-primary">6.16 kg</p>
              <p className="text-xs text-muted-foreground">CO₂</p>
            </div>
            <div className="bg-muted p-4 rounded-2xl">
              <p className="text-xs text-muted-foreground mb-1">Last Month (March)</p>
              <p className="text-2xl font-bold text-foreground">2.16 kg</p>
              <p className="text-xs text-muted-foreground">CO₂</p>
            </div>
          </div>

          <div className="bg-secondary/5 p-4 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-foreground">Total Trips Logged:</p>
              <p className="text-lg font-bold text-foreground">4 trips</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">Total Carbon Emissions:</p>
              <p className="text-lg font-bold text-primary">8.32 kg CO₂</p>
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-2xl border border-green-200 dark:border-green-900">
            <p className="text-sm font-semibold text-green-700 dark:text-green-400 mb-2">
              You're emitting {"<"}25% of what the average commuter contributes monthly!
            </p>
            <p className="text-xs text-green-600 dark:text-green-500">
              Great job keeping emissions low — keep it up with sustainable travel modes!
            </p>
          </div>
        </Card>

        {/* Emission Breakdown by Vehicle */}
        <Card className="p-6 rounded-3xl shadow-card space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Emission Breakdown by Vehicle</h3>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Walking</span>
                <span className="font-medium text-foreground">0.0 kg</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: "0%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Cycling</span>
                <span className="font-medium text-foreground">0.0 kg</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-green-400 rounded-full" style={{ width: "0%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Tricycle</span>
                <span className="font-medium text-foreground">40%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-secondary rounded-full" style={{ width: "40%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Jeepney</span>
                <span className="font-medium text-foreground">60%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: "60%" }} />
              </div>
            </div>
          </div>
        </Card>

        {/* S.A.G.E. Recommendations */}
        <Card className="p-6 rounded-3xl shadow-card bg-gradient-sage text-white border-0">
          <h3 className="text-lg font-semibold mb-4">S.A.G.E. Recommends:</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <span className="shrink-0">•</span>
              <span>"Try walking or biking for short trips."</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="shrink-0">•</span>
              <span>"Carpool with friends or neighbors when possible."</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="shrink-0">•</span>
              <span>"Group errands into one trip to reduce travel frequency."</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="shrink-0">•</span>
              <span>"Avoid peak hours to reduce idle emissions."</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="shrink-0">•</span>
              <span>"Explore local spots to minimize long-distance travel."</span>
            </li>
          </ul>
          
          <div className="mt-6 pt-6 border-t border-white/20 space-y-2">
            <p className="text-sm">Equivalent to the carbon absorbed by <span className="font-bold">0.42 trees</span> per year.</p>
            <p className="text-sm">Switching 2 of those trips to walking could have saved <span className="font-bold">~2.16 kg CO2</span>.</p>
            <p className="text-sm">Using a bike could cut emissions by up to <span className="font-bold">70%</span>.</p>
          </div>
        </Card>

        {/* Settings Options */}
        <Card className="p-4 rounded-3xl shadow-card space-y-2">
          <h3 className="text-base font-semibold text-foreground px-3 py-2">Settings</h3>
          <Button variant="ghost" className="w-full justify-start h-12">
            <Settings className="h-5 w-5 mr-3" />
            Connect to Smartwatch
          </Button>
          <Button variant="ghost" className="w-full justify-start h-12">
            <Calendar className="h-5 w-5 mr-3" />
            Travel Preferences
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start h-12 text-destructive hover:text-destructive"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5 mr-3" />
            Sign out
          </Button>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
