import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";

const Donate = () => {
  const [amount, setAmount] = useState("");
  const [customAmount, setCustomAmount] = useState("");

  const predefinedAmounts = [25, 50, 100, 250, 500, 1000];

  const handleDonate = () => {
    const finalAmount = amount || customAmount;
    if (finalAmount && Number(finalAmount) > 0) {
      toast.success(`Thank you for your donation of $${finalAmount}!`);
      setAmount("");
      setCustomAmount("");
    } else {
      toast.error("Please select or enter a donation amount");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <div className="text-center mb-12">
              <Heart className="w-16 h-16 text-accent mx-auto mb-4" />
              <h1 className="text-4xl font-bold mb-4">Make a Donation</h1>
              <p className="text-xl text-muted-foreground">
                Your generosity helps us create lasting change in communities
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Choose Your Contribution</CardTitle>
                <CardDescription>Every donation makes a difference</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Predefined Amounts */}
                <div>
                  <Label className="mb-3 block">Select Amount</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {predefinedAmounts.map((amt) => (
                      <Button
                        key={amt}
                        variant={amount === amt.toString() ? "default" : "outline"}
                        onClick={() => {
                          setAmount(amt.toString());
                          setCustomAmount("");
                        }}
                        className={amount === amt.toString() ? "bg-accent hover:bg-accent/90" : ""}
                      >
                        ${amt}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount */}
                <div>
                  <Label htmlFor="custom-amount" className="mb-2 block">Or Enter Custom Amount</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-muted-foreground">$</span>
                    <Input
                      id="custom-amount"
                      type="number"
                      placeholder="Enter amount"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setAmount("");
                      }}
                      className="pl-8"
                    />
                  </div>
                </div>

                {/* Donor Info */}
                <div className="space-y-4 pt-4 border-t">
                  <div>
                    <Label htmlFor="donor-name">Full Name (Optional)</Label>
                    <Input id="donor-name" placeholder="John Doe" />
                  </div>
                  <div>
                    <Label htmlFor="donor-email">Email (Optional for receipt)</Label>
                    <Input id="donor-email" type="email" placeholder="john@example.com" />
                  </div>
                </div>

                {/* Impact Info */}
                <Card className="bg-accent/10 border-accent/20">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-2">Your Impact</h3>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• $25 provides school supplies for 1 child</li>
                      <li>• $50 feeds a family for a week</li>
                      <li>• $100 provides medical care for 5 people</li>
                      <li>• $500+ supports major community projects</li>
                    </ul>
                  </CardContent>
                </Card>

                <Button 
                  className="w-full bg-accent hover:bg-accent/90 text-lg py-6"
                  onClick={handleDonate}
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Complete Donation
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Your donation is tax-deductible. You will receive a receipt via email.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Donate;
