import heroImage from "@assets/generated_images/energetic_gym_atmosphere_with_neon_lighting.png";
import Layout from "@/components/layout";
import { StatCard } from "@/components/stat-card";
import { ActivityChart } from "@/components/activity-chart";
import { Button } from "@/components/ui/button";
import { Flame, Footprints, Timer, Play } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative h-[300px] rounded-3xl overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
          <img 
            src={heroImage} 
            alt="Gym Hero" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="relative z-20 h-full flex flex-col justify-center p-8 md:p-12 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 italic uppercase tracking-tighter">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Crush It?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md">
              Your daily goal is 85% complete. Push through the last mile and finish strong.
            </p>
            <Link href="/workouts">
              <Button size="lg" className="w-fit bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-md px-8 rounded-full shadow-[0_0_20px_-5px_var(--color-primary)] hover:shadow-[0_0_30px_-5px_var(--color-primary)] transition-all">
                <Play className="w-5 h-5 mr-2 fill-current" />
                Start Workout
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Calories Burned" 
            value="1,284" 
            unit="kcal" 
            icon={Flame} 
            trend="12%" 
            trendUp={true}
            delay={100}
          />
          <StatCard 
            title="Steps Taken" 
            value="8,432" 
            icon={Footprints} 
            trend="5%" 
            trendUp={false}
            delay={200}
          />
          <StatCard 
            title="Active Time" 
            value="1h 24m" 
            icon={Timer} 
            trend="8%" 
            trendUp={true}
            delay={300}
          />
          <Card className="glass-card flex flex-col justify-center items-center p-6 text-center space-y-2 cursor-pointer hover:bg-white/5 transition-colors">
            <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-2">
               <span className="text-2xl">🔥</span>
            </div>
            <h3 className="font-heading font-bold text-xl">Streak</h3>
            <p className="text-3xl font-bold text-primary">12 Days</p>
          </Card>
        </div>

        {/* Main Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ActivityChart />
          </div>
          
          <div className="space-y-4">
            <h3 className="font-heading text-xl text-muted-foreground uppercase tracking-wider">Recent Workouts</h3>
            {[
              { name: "Upper Body Power", time: "Yesterday", duration: "45 min", type: "Strength" },
              { name: "HIIT Cardio Blast", time: "2 days ago", duration: "30 min", type: "Cardio" },
              { name: "Yoga Flow", time: "3 days ago", duration: "60 min", type: "Flexibility" },
            ].map((workout, i) => (
              <div key={i} className="glass-card p-4 rounded-xl flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Dumbbell className="w-6 h-6 text-muted-foreground group-hover:text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{workout.name}</h4>
                    <p className="text-sm text-muted-foreground">{workout.time} • {workout.duration}</p>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded bg-white/5 text-muted-foreground border border-white/5">
                  {workout.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
