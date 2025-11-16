import { motion } from "framer-motion";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Success = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/30 p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-lg"
      >
        <Card className="text-center border-2 border-green-300 shadow-xl p-4">
          <CardHeader>
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <CardTitle className="text-3xl font-bold">Payment Successful!</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-gray-600 mb-6">
              Thank you for your donation. Your payment was processed successfully.
            </p>

            <Link to="/dashboard/donor/causes">
              <Button className="w-full bg-green-600 hover:bg-green-700 flex items-center gap-2 justify-center">
                <ArrowLeft className="w-4 h-4" />
                Back to Browse Events
              </Button>
            </Link>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Success;
