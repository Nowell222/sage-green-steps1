import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Leaf, ArrowLeft } from "lucide-react";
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
      if (!profile.firstName || !profile.lastName) {
        toast.error("Please fill in your personal details");
        return;
      }
      setStep(2);
    } else {
      if (!profile.travelFrequency || !profile.preferredMode) {
        toast.error("Please complete your travel preferences");
        return;
      }
      toast.success("Profile setup complete! Welcome to Carbon Copy 🌱");
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-earth p-4 pb-24">
      <div className="max-w-2xl mx-auto pt-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => step === 1 ? navigate("/") : setStep(1)}
            className="shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-gradient-eco p-2 rounded-xl">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">Carbon Copy</h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Setting up your green Carbon journey... Almost there!
            </p>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="flex gap-2">
          <div className={`flex-1 h-2 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-muted'}`} />
          <div className={`flex-1 h-2 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
        </div>

        {/* Form Card */}
        <div className="bg-card rounded-3xl shadow-card p-8 space-y-6">
          {step === 1 ? (
            <>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Personal Details</h2>
                <p className="text-sm text-muted-foreground">
                  Almost ready to track your eco-impact!
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="Enter first name"
                      value={profile.firstName}
                      onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Enter last name"
                      value={profile.lastName}
                      onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Enter age"
                      value={profile.age}
                      onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sex">Sex</Label>
                    <Select value={profile.sex} onValueChange={(value) => setProfile({ ...profile, sex: value })}>
                      <SelectTrigger id="sex">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthday">Birthday</Label>
                  <Input
                    id="birthday"
                    type="date"
                    value={profile.birthday}
                    onChange={(e) => setProfile({ ...profile, birthday: e.target.value })}
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Travel & Lifestyle Preferences
                </h2>
                <p className="text-sm text-muted-foreground">
                  Help us understand your travel patterns
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="travelFrequency">How often do you travel?</Label>
                  <Select
                    value={profile.travelFrequency}
                    onValueChange={(value) => setProfile({ ...profile, travelFrequency: value })}
                  >
                    <SelectTrigger id="travelFrequency">
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="occasionally">Occasionally</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="travelReason">What is your primary reason for travel?</Label>
                  <Select
                    value={profile.travelReason}
                    onValueChange={(value) => setProfile({ ...profile, travelReason: value })}
                  >
                    <SelectTrigger id="travelReason">
                      <SelectValue placeholder="Select reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="work">Work/Commute</SelectItem>
                      <SelectItem value="school">School</SelectItem>
                      <SelectItem value="leisure">Leisure</SelectItem>
                      <SelectItem value="errands">Errands</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="travelDistance">How far do you usually travel?</Label>
                  <Select
                    value={profile.travelDistance}
                    onValueChange={(value) => setProfile({ ...profile, travelDistance: value })}
                  >
                    <SelectTrigger id="travelDistance">
                      <SelectValue placeholder="Select distance" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="short">Short (0-10 km)</SelectItem>
                      <SelectItem value="medium">Medium (10-50 km)</SelectItem>
                      <SelectItem value="long">Long (50+ km)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredMode">What is your preferred mode of travel?</Label>
                  <Select
                    value={profile.preferredMode}
                    onValueChange={(value) => setProfile({ ...profile, preferredMode: value })}
                  >
                    <SelectTrigger id="preferredMode">
                      <SelectValue placeholder="Select mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="car">Car</SelectItem>
                      <SelectItem value="motorcycle">Motorcycle</SelectItem>
                      <SelectItem value="bus">Bus</SelectItem>
                      <SelectItem value="van">Van</SelectItem>
                      <SelectItem value="bicycle">Bicycle</SelectItem>
                      <SelectItem value="walking">Walking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reduceEmissions">
                    Do you actively try to reduce your travel emissions?
                  </Label>
                  <Select
                    value={profile.reduceEmissions}
                    onValueChange={(value) => setProfile({ ...profile, reduceEmissions: value })}
                  >
                    <SelectTrigger id="reduceEmissions">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes, always</SelectItem>
                      <SelectItem value="sometimes">Sometimes</SelectItem>
                      <SelectItem value="no">Not really</SelectItem>
                      <SelectItem value="learning">Just learning about it</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </>
          )}

          <Button onClick={handleContinue} className="w-full h-12 bg-gradient-eco hover:opacity-90">
            {step === 1 ? "CONTINUE" : "COMPLETE SETUP"}
          </Button>
        </div>
      </div>
    </div>
  );
}
