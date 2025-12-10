import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, ChevronRight, CheckCircle2 } from "lucide-react";

export default function Tracker() {
  const [isActive, setIsActive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [currentExercise, setCurrentExercise] = useState(0);

  const exercises = [
    { name: "Push-ups", reps: "15 reps", sets: 3 },
    { name: "Squats", reps: "20 reps", sets: 4 },
    { name: "Lunges", reps: "12 reps/leg", sets: 3 },
    { name: "Plank", reps: "45 sec", sets: 3 },
    { name: "Burpees", reps: "10 reps", sets: 3 },
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setSeconds(0);
  };
  
  const nextExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(curr => curr + 1);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-xl text-primary font-bold uppercase tracking-widest">Active Session</h2>
          <h1 className="text-4xl md:text-6xl font-heading font-bold italic">Full Body Power</h1>
        </div>

        {/* Timer Display */}
        <div className="relative h-64 flex items-center justify-center">
          <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl animate-pulse" />
          <div className="relative z-10 text-center">
            <div className="text-8xl md:text-9xl font-mono font-bold tracking-tighter tabular-nums text-foreground">
              {formatTime(seconds)}
            </div>
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full w-16 h-16 border-2"
                onClick={resetTimer}
              >
                <RotateCcw className="w-6 h-6" />
              </Button>
              <Button 
                size="lg" 
                className="rounded-full w-24 h-24 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_30px_-5px_var(--color-primary)]"
                onClick={toggleTimer}
              >
                {isActive ? <Pause className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current ml-1" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Current Exercise Card */}
        <Card className="glass-card border-primary/20 bg-primary/5 p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex-1">
              <p className="text-sm text-primary font-bold uppercase mb-1">Current Exercise</p>
              <h3 className="text-3xl font-heading font-bold">{exercises[currentExercise].name}</h3>
              <div className="flex gap-4 mt-2 text-muted-foreground">
                <span className="bg-background/50 px-3 py-1 rounded-md text-sm border border-white/5">Set 1/{exercises[currentExercise].sets}</span>
                <span className="bg-background/50 px-3 py-1 rounded-md text-sm border border-white/5">{exercises[currentExercise].reps}</span>
              </div>
            </div>
            <Button 
              size="lg" 
              className="w-full md:w-auto text-lg font-bold"
              onClick={nextExercise}
              disabled={currentExercise === exercises.length - 1}
            >
              Next Exercise <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </Card>

        {/* Exercise List */}
        <div className="space-y-2">
          {exercises.map((ex, idx) => (
            <div 
              key={idx} 
              className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                idx === currentExercise 
                  ? "bg-card border-primary/50 translate-x-2" 
                  : idx < currentExercise 
                    ? "bg-card/30 border-white/5 opacity-50" 
                    : "bg-card border-white/5"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  idx < currentExercise ? "bg-primary text-primary-foreground" : "bg-white/10"
                }`}>
                  {idx < currentExercise ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                </div>
                <span className={`font-bold ${idx === currentExercise ? "text-foreground" : "text-muted-foreground"}`}>
                  {ex.name}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">{ex.sets} sets × {ex.reps}</span>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
