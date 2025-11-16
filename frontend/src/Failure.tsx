import { motion } from "framer-motion";
import { XCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Failure = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/30 p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-lg"
      >
        <Card className="text-center border-2 border-red-300 shadow-xl p-4">
          <CardHeader>
            <XCircle className="w-16 h-16 text-red-600 mx-auto mb-4" />
            <CardTitle className="text-3xl font-bold">Payment Failed</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-gray-600 mb-6">
              Your payment was not completed. You can try again anytime.
            </p>

            <Link to="/dashboard/donor/causes">
              <Button className="w-full bg-red-600 hover:bg-red-700 flex items-center gap-2 justify-center">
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

export default Failure;
