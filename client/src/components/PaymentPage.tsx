import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard, CheckCircle2 } from "lucide-react";
import logoImage from "@assets/generated_images/Tech_Fresh_event_logo_3d5231c8.png";

interface PaymentPageProps {
  registrationId: string;
  onPaymentComplete: () => void;
}

export default function PaymentPage({ registrationId, onPaymentComplete }: PaymentPageProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirmPayment = async () => {
    setIsProcessing(true);
    console.log("Processing payment for registration:", registrationId);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentComplete();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background p-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex justify-center mb-6">
          <img src={logoImage} alt="Tech Fresh" className="h-16 object-contain" />
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <CardTitle>Payment</CardTitle>
              <Badge variant="secondary">Step 3 of 3</Badge>
            </div>
            <CardDescription>Complete your registration payment</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted p-6 rounded-lg space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Event Registration</span>
                <span className="font-semibold">Tech Fresh 2025</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Ticket Type</span>
                <span className="font-semibold">Standard</span>
              </div>
              <div className="border-t pt-4 flex justify-between items-center">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-2xl font-bold text-primary">$99.00</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <CreditCard className="h-5 w-5 text-primary mt-1" />
                  <div className="flex-1">
                    <p className="font-medium mb-1">Manual Payment Confirmation</p>
                    <p className="text-sm text-muted-foreground">
                      For this demo, payment processing is simulated. In production, this would integrate with Stripe, PayPal, or another payment provider.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-1" />
                  <div className="flex-1">
                    <p className="font-medium mb-1 text-primary">What happens next?</p>
                    <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                      <li>• Your ticket will be generated instantly</li>
                      <li>• You'll receive a confirmation email</li>
                      <li>• Access your ticket anytime from your dashboard</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={handleConfirmPayment}
              disabled={isProcessing}
              data-testid="button-confirm-payment"
            >
              {isProcessing ? "Processing..." : "Confirm Payment"}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              By completing this payment, you agree to our terms and conditions
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
