import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Award, Users, TrendingUp, MessageCircle, ThumbsUp, Share2, User } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";

const Communities = () => {
  const [newPost, setNewPost] = useState("");

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard/volunteer", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "Browse Events", path: "/dashboard/volunteer/events", icon: <Calendar className="w-5 h-5" /> },
    { name: "My Events", path: "/dashboard/volunteer/my-events", icon: <Calendar className="w-5 h-5" /> },
    { name: "Impact & Badges", path: "/dashboard/volunteer/impact", icon: <Award className="w-5 h-5" /> },
    { name: "Communities", path: "/dashboard/volunteer/communities", icon: <Users className="w-5 h-5" /> },
        { name: "Profile", path: "/dashboard/volunteer/profile", icon: <User className="w-5 h-5" /> },

  ];

  const posts = [
    { 
      id: 1, 
      author: "Sarah Johnson", 
      time: "2 hours ago", 
      content: "Just finished an amazing beach cleanup with Ocean Care Foundation! We collected over 200kg of trash. Every little bit helps! 🌊",
      likes: 24,
      comments: 8
    },
    { 
      id: 2, 
      author: "Michael Chen", 
      time: "5 hours ago", 
      content: "Looking for volunteers to join our food distribution drive next Saturday. Let's make a difference together!",
      likes: 15,
      comments: 5
    },
    { 
      id: 3, 
      author: "Emma Williams", 
      time: "1 day ago", 
      content: "Proud to announce that our tree plantation initiative has reached 500 trees planted! Thanks to everyone who participated. 🌳",
      likes: 42,
      comments: 12
    },
  ];

  const handlePost = () => {
    if (newPost.trim()) {
      toast.success("Post shared successfully!");
      setNewPost("");
    }
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar links={sidebarLinks} role="Volunteer" />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Community Forums</h1>
          <p className="text-muted-foreground">Connect with fellow volunteers and share experiences</p>
        </div>

        {/* Create Post */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Share Your Story</CardTitle>
            <CardDescription>Tell the community about your volunteering experience</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="What's on your mind? Share your volunteering story, ask questions, or inspire others..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              rows={4}
              className="mb-4"
            />
            <Button onClick={handlePost} className="bg-accent hover:bg-accent/90">
              <Share2 className="w-4 h-4 mr-2" />
              Share Post
            </Button>
          </CardContent>
        </Card>

        {/* Community Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <Users className="w-10 h-10 text-accent mb-2" />
              <div className="text-2xl font-bold">1,234</div>
              <div className="text-sm text-muted-foreground">Active Members</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <MessageCircle className="w-10 h-10 text-blue-500 mb-2" />
              <div className="text-2xl font-bold">456</div>
              <div className="text-sm text-muted-foreground">Discussions</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <ThumbsUp className="w-10 h-10 text-purple-500 mb-2" />
              <div className="text-2xl font-bold">2.8K</div>
              <div className="text-sm text-muted-foreground">Total Interactions</div>
            </CardContent>
          </Card>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Recent Posts</h2>
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{post.author}</CardTitle>
                      <CardDescription>{post.time}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">{post.content}</p>
                  <div className="flex gap-4 pt-4 border-t">
                    <Button variant="ghost" size="sm">
                      <ThumbsUp className="w-4 h-4 mr-2" />
                      {post.likes} Likes
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      {post.comments} Comments
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Communities;
