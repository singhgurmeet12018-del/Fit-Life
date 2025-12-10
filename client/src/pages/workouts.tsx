import Layout from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Clock, BarChart } from "lucide-react";

const workouts = [
  {
    id: 1,
    title: "Full Body Ignite",
    category: "HIIT",
    duration: "45 min",
    difficulty: "Advanced",
    color: "bg-orange-500",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80"
  },
  {
    id: 2,
    title: "Core Crusher",
    category: "Strength",
    duration: "20 min",
    difficulty: "Intermediate",
    color: "bg-blue-500",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80"
  },
  {
    id: 3,
    title: "Morning Flow",
    category: "Yoga",
    duration: "30 min",
    difficulty: "Beginner",
    color: "bg-green-500",
    image: "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=800&q=80"
  },
  {
    id: 4,
    title: "Leg Day Destruction",
    category: "Strength",
    duration: "60 min",
    difficulty: "Advanced",
    color: "bg-red-500",
    image: "https://images.unsplash.com/photo-1434608519344-49d77a699ded?w=800&q=80"
  },
  {
    id: 5,
    title: "Cardio Kickboxing",
    category: "Cardio",
    duration: "40 min",
    difficulty: "Intermediate",
    color: "bg-purple-500",
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&q=80"
  },
  {
    id: 6,
    title: "Upper Body Pump",
    category: "Strength",
    duration: "50 min",
    difficulty: "Intermediate",
    color: "bg-blue-600",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80"
  }
];

export default function Workouts() {
  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="text-4xl font-heading font-bold italic uppercase">Workout Library</h2>
            <p className="text-muted-foreground mt-2">Choose your challenge for today.</p>
          </div>
          <div className="flex gap-2">
            {["All", "Strength", "Cardio", "Yoga"].map(filter => (
              <Button 
                key={filter} 
                variant={filter === "All" ? "default" : "outline"} 
                className="rounded-full"
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workouts.map((workout, index) => (
            <Card key={workout.id} className="group glass-card overflow-hidden border-0 bg-card hover:translate-y-[-4px] transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-black/20 transition-colors" />
                <img 
                  src={workout.image} 
                  alt={workout.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 z-20">
                   <Badge className="bg-black/50 backdrop-blur-md border-white/10 hover:bg-black/60">{workout.category}</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <CardTitle className="text-xl font-bold mb-2">{workout.title}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {workout.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <BarChart className="w-4 h-4" /> {workout.difficulty}
                      </div>
                    </div>
                  </div>
                </div>
                
                <Button className="w-full mt-4 group-hover:bg-primary group-hover:text-primary-foreground font-bold transition-colors">
                  <Play className="w-4 h-4 mr-2" /> Start Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
