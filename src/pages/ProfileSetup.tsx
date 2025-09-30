import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Leaf } from "lucide-react";
import { toast } from "sonner";

export default function ProfileSetup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    age: "",
    sex: "",
    birthday: "",
    travelFrequency: "",
    travelReason: "",
    travelDistance: "",
    preferredMode: "",
    reduceEmissions: "",
  });

  const handleContinue = () => {
    if (step === 1) {
      if (!profile.firstName || !profile.lastName || !profile.age || !profile.sex || !profile.birthday) {
        toast.error("Please fill in all personal details");
        return;
      }
      setStep(2);
    }
  };

  const handleSubmit = () => {
    if (!profile.travelFrequency || !profile.travelReason || !profile.travelDistance || !profile.preferredMode || !profile.reduceEmissions) {
      toast.error("Please complete all travel preferences");
      return;
    }
    toast.success("Logged in Successfully! You're all set! Start your journey towards sustainable travel with Carbon Copy. Every step counts!");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-earth p-6 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="bg-gradient-eco p-2 rounded-xl shadow-eco">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Carbon Copy</h1>
          </div>
          <h2 className="text-xl font-bold text-primary mb-1">
            Setting up your green Carbon journey..
          </h2>
          <p className="text-lg font-semibold text-foreground">Almost there</p>
          <p className="text-sm text-muted-foreground mt-1">
            Almost ready to track your eco-impact!
          </p>
        </div>

        {/* Progress indicator */}
        <div className="flex gap-2 mb-6">
          <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-muted'}`} />
          <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
        </div>

        <Card className="p-6 rounded-3xl shadow-card bg-card/95 backdrop-blur">
          {step === 1 ? (
            <>
              <h3 className="text-lg font-bold text-foreground mb-6">Personal details</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="font-medium">First Name</Label>
                  <Input
                    id="firstName"
                    placeholder="Enter your first name here"
                    value={profile.firstName}
                    onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                    className="h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName" className="font-medium">Last Name</Label>
                  <Input
                    id="lastName"
                    placeholder="Enter your last name here"
                    value={profile.lastName}
                    onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                    className="h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age" className="font-medium">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter your age here"
                    value={profile.age}
                    onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                    className="h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sex" className="font-medium">Sex</Label>
                  <Select value={profile.sex} onValueChange={(value) => setProfile({ ...profile, sex: value })}>
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Enter your sex here" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthday" className="font-medium">Birthday</Label>
                  <Input
                    id="birthday"
                    type="date"
                    placeholder="Enter your birthday here MM/DD/YY"
                    value={profile.birthday}
                    onChange={(e) => setProfile({ ...profile, birthday: e.target.value })}
                    className="h-12 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => navigate("/login")}
                  className="flex-1 h-12 rounded-xl font-semibold uppercase"
                >
                  RETURN
                </Button>
                <Button
                  onClick={handleContinue}
                  className="flex-1 h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold uppercase"
                >
                  CONTINUE
                </Button>
              </div>
            </>
          ) : (
            <>
              <h3 className="text-lg font-bold text-foreground mb-6">Travel & Lifestyle Preferences:</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="travelFrequency" className="font-medium">How often do you travel?</Label>
                  <Select value={profile.travelFrequency} onValueChange={(value) => setProfile({ ...profile, travelFrequency: value })}>
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Enter your answer here" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="occasionally">Occasionally</SelectItem>
                      <SelectItem value="rarely">Rarely</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="travelReason" className="font-medium">What is your primary reason for travel?</Label>
                  <Select value={profile.travelReason} onValueChange={(value) => setProfile({ ...profile, travelReason: value })}>
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Enter your answer here" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="work">Work/Commute</SelectItem>
                      <SelectItem value="school">School/Education</SelectItem>
                      <SelectItem value="leisure">Leisure/Recreation</SelectItem>
                      <SelectItem value="errands">Errands/Shopping</SelectItem>
                      <SelectItem value="family">Family visits</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="travelDistance" className="font-medium">How far do you usually travel?</Label>
                  <Select value={profile.travelDistance} onValueChange={(value) => setProfile({ ...profile, travelDistance: value })}>
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Enter your answer here" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="short">Short distance (0-5 km)</SelectItem>
                      <SelectItem value="medium">Medium distance (5-20 km)</SelectItem>
                      <SelectItem value="long">Long distance (20-50 km)</SelectItem>
                      <SelectItem value="very-long">Very long distance (50+ km)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredMode" className="font-medium">What is your preferred mode of travel?</Label>
                  <Select value={profile.preferredMode} onValueChange={(value) => setProfile({ ...profile, preferredMode: value })}>
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Enter your answer here" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="walking">Walking</SelectItem>
                      <SelectItem value="bicycle">Bicycle</SelectItem>
                      <SelectItem value="motorcycle">Motorcycle</SelectItem>
                      <SelectItem value="car">Car</SelectItem>
                      <SelectItem value="bus">Bus</SelectItem>
                      <SelectItem value="train">Train</SelectItem>
                      <SelectItem value="tricycle">Tricycle</SelectItem>
                      <SelectItem value="jeepney">Jeepney</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reduceEmissions" className="font-medium">Do you actively try to reduce your travel emissions?</Label>
                  <Select value={profile.reduceEmissions} onValueChange={(value) => setProfile({ ...profile, reduceEmissions: value })}>
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Enter your answer here" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes-always">Yes, always</SelectItem>
                      <SelectItem value="yes-sometimes">Yes, sometimes</SelectItem>
                      <SelectItem value="no-but-interested">No, but interested</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="flex-1 h-12 rounded-xl font-semibold uppercase"
                >
                  RETURN
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="flex-1 h-12 bg-gradient-eco hover:opacity-90 text-white rounded-xl font-semibold shadow-eco uppercase"
                >
                  SUBMIT
                </Button>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
