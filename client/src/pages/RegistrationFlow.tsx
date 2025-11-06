import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Calendar, MapPin, Users, CheckCircle2 } from "lucide-react";
import { registrationApi } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import logoImage from "@assets/generated_images/Tech_Fresh_event_logo_3d5231c8.png";

export default function RegistrationFlow() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
    attendeeType: "",
    dietaryRestrictions: "",
    agreeToTerms: false,
  });

  const registrationMutation = useMutation({
    mutationFn: (data: any) => registrationApi.create(data),
    onSuccess: () => {
      setStep(3);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Registration failed",
        variant: "destructive",
      });
    },
  });

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registrationMutation.mutate(formData);
  };

  const progress = (step / 2) * 100;

  if (step === 3) {
    return (
      <div className="min-h-screen bg-background p-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">Registration Submitted!</h1>
            <p className="text-muted-foreground">Your registration has been saved</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
              <CardDescription>Complete your registration with payment</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <p className="font-medium">Payment Instructions:</p>
                <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Pay $99 cash to your teacher/coordinator</li>
                  <li>Teacher will mark your payment as received in the system</li>
                  <li>Your ticket will be generated automatically once payment is confirmed</li>
                  <li>Check your dashboard to view your ticket</li>
                </ol>
              </div>

              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                <p className="font-medium text-primary mb-2">Registration Details Saved:</p>
                <ul className="text-sm space-y-1">
                  <li>✓ Name: {formData.fullName}</li>
                  <li>✓ Email: {formData.email}</li>
                  <li>✓ Type: {formData.attendeeType}</li>
                  <li>✓ Status: Pending Payment</li>
                </ul>
              </div>

              <Button
                className="w-full"
                onClick={() => window.location.href = "/dashboard"}
                data-testid="button-go-to-dashboard"
              >
                Go to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 space-y-4">
          <div className="flex justify-center mb-6">
            <img src={logoImage} alt="Tech Fresh" className="h-16 object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-center">Tech Fresh 2025</h1>
          <p className="text-center text-muted-foreground">March 15-17, 2025 • Silicon Valley Convention Center</p>
          
          <div className="flex gap-4 justify-center text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              <span>3 Days</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Silicon Valley</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span>2000+ Attendees</span>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>Step {step} of 2</span>
                <span>{progress}% Complete</span>
              </div>
              <Progress value={progress} />
            </div>
            <CardTitle>
              {step === 1 ? "Personal Information" : "Event Details"}
            </CardTitle>
            <CardDescription>
              {step === 1 
                ? "Tell us about yourself" 
                : "Complete your registration"}
            </CardDescription>
          </CardHeader>
          
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              {step === 1 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      data-testid="input-fullname"
                      type="text"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      data-testid="input-email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      data-testid="input-phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organization">College/Organization *</Label>
                    <Input
                      id="organization"
                      data-testid="input-organization"
                      type="text"
                      placeholder="Stanford University"
                      value={formData.organization}
                      onChange={(e) => updateField("organization", e.target.value)}
                      required
                    />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="attendeeType">Attendee Type *</Label>
                    <Select 
                      value={formData.attendeeType}
                      onValueChange={(value) => updateField("attendeeType", value)}
                      required
                    >
                      <SelectTrigger id="attendeeType" data-testid="select-attendee-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="speaker">Speaker</SelectItem>
                        <SelectItem value="sponsor">Sponsor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dietary">Dietary Restrictions (Optional)</Label>
                    <Input
                      id="dietary"
                      data-testid="input-dietary"
                      type="text"
                      placeholder="Vegetarian, Vegan, Gluten-free, etc."
                      value={formData.dietaryRestrictions}
                      onChange={(e) => updateField("dietaryRestrictions", e.target.value)}
                    />
                  </div>

                  <div className="flex items-start space-x-3 p-4 bg-muted rounded-lg">
                    <Checkbox 
                      id="terms"
                      data-testid="checkbox-terms"
                      checked={formData.agreeToTerms}
                      onCheckedChange={(checked) => updateField("agreeToTerms", checked)}
                      required
                    />
                    <div className="space-y-1">
                      <Label 
                        htmlFor="terms"
                        className="text-sm font-normal cursor-pointer"
                      >
                        I agree to the terms and conditions
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        By registering, you agree to receive event updates and communications.
                      </p>
                    </div>
                  </div>
                </>
              )}
            </CardContent>

            <div className="flex gap-4 justify-between p-6 border-t">
              {step > 1 && (
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={handleBack}
                  data-testid="button-back"
                >
                  Back
                </Button>
              )}
              {step < 2 ? (
                <Button 
                  type="button"
                  onClick={handleNext}
                  className="ml-auto"
                  data-testid="button-next"
                >
                  Next
                </Button>
              ) : (
                <Button 
                  type="submit"
                  className="ml-auto"
                  data-testid="button-submit"
                  disabled={!formData.agreeToTerms || registrationMutation.isPending}
                >
                  {registrationMutation.isPending ? "Submitting..." : "Submit Registration"}
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
