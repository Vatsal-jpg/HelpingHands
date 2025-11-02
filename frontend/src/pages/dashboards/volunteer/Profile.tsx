import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Profile = () => {
  const volunteer = {
    name: "Vansh Jain",
    email: "vansh@example.com",
    hoursServed: 48,
    eventsCompleted: 12,
    badges: 8,
    joinedDate: "Jan 2024",
  };

  return (
    <div className="flex min-h-screen bg-gray-50/30 p-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="max-w-3xl mx-auto w-full"
      >
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">My Profile</CardTitle>
            <CardDescription>Manage your personal details and achievements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-lg font-semibold text-gray-700">{volunteer.name}</p>
              <p className="text-gray-500">{volunteer.email}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-blue-100 text-center rounded-xl p-4">
                <p className="text-2xl font-bold text-blue-700">{volunteer.hoursServed}</p>
                <p className="text-sm text-blue-600">Hours Served</p>
              </div>
              <div className="bg-green-100 text-center rounded-xl p-4">
                <p className="text-2xl font-bold text-green-700">{volunteer.eventsCompleted}</p>
                <p className="text-sm text-green-600">Events Completed</p>
              </div>
              <div className="bg-yellow-100 text-center rounded-xl p-4">
                <p className="text-2xl font-bold text-yellow-700">{volunteer.badges}</p>
                <p className="text-sm text-yellow-600">Badges</p>
              </div>
              <div className="bg-purple-100 text-center rounded-xl p-4">
                <p className="text-2xl font-bold text-purple-700">{volunteer.joinedDate}</p>
                <p className="text-sm text-purple-600">Joined</p>
              </div>
            </div>
            <Button className="bg-green-600 hover:bg-blue-600">Edit Profile</Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Profile;
