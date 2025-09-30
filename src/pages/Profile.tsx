import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Settings, LogOut, BarChart3, Leaf, TrendingDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    toast.success("Logged out successfully");
    navigate("/");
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
            <h1 className="text-2xl font-bold text-foreground">Profile & Analytics</h1>
            <p className="text-sm text-muted-foreground">Track your eco-journey</p>
          </div>
        </div>

        {/* Profile Card */}
        <Card className="p-6 rounded-3xl shadow-card">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-sage p-4 rounded-2xl">
              <User className="h-8 w-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-foreground">Green Traveler</h2>
              <p className="text-sm text-muted-foreground">Member since April 2024</p>
            </div>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </Card>

        {/* Analytics Section */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Your Impact Analytics
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 rounded-2xl shadow-card">
              <div className="text-center space-y-2">
                <div className="bg-primary/10 p-3 rounded-xl inline-block">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">8.16</p>
                <p className="text-xs text-muted-foreground">kg CO₂ this month</p>
              </div>
            </Card>

            <Card className="p-4 rounded-2xl shadow-card">
              <div className="text-center space-y-2">
                <div className="bg-green-500/10 p-3 rounded-xl inline-block">
                  <TrendingDown className="h-6 w-6 text-green-500" />
                </div>
                <p className="text-2xl font-bold text-foreground">12%</p>
                <p className="text-xs text-muted-foreground">reduction vs last month</p>
              </div>
            </Card>
          </div>
        </div>

        {/* Emission Breakdown */}
        <Card className="p-6 rounded-3xl shadow-card space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Emission Breakdown</h3>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Car (Petrol)</span>
                <span className="font-medium text-foreground">60%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: "60%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Motorcycle</span>
                <span className="font-medium text-foreground">25%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-secondary rounded-full" style={{ width: "25%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Bus</span>
                <span className="font-medium text-foreground">15%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-accent rounded-full" style={{ width: "15%" }} />
              </div>
            </div>
          </div>
        </Card>

        {/* Eco Score */}
        <Card className="p-6 rounded-3xl shadow-card bg-gradient-eco text-white border-0">
          <div className="text-center space-y-3">
            <h3 className="text-lg font-semibold">Your Eco Score</h3>
            <div className="relative inline-block">
              <div className="w-32 h-32 rounded-full border-8 border-white/30 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-4xl font-bold">78</p>
                  <p className="text-xs">out of 100</p>
                </div>
              </div>
            </div>
            <p className="text-white/90 text-sm">
              You're doing great! Keep up the sustainable travel habits.
            </p>
          </div>
        </Card>

        {/* Settings Options */}
        <Card className="p-4 rounded-3xl shadow-card space-y-2">
          <Button variant="ghost" className="w-full justify-start h-12">
            <Settings className="h-5 w-5 mr-3" />
            Account Settings
          </Button>
          <Button variant="ghost" className="w-full justify-start h-12">
            <BarChart3 className="h-5 w-5 mr-3" />
            Travel Preferences
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start h-12 text-destructive hover:text-destructive"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5 mr-3" />
            Logout
          </Button>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
