import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Clock, Flame, Play, Activity } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { toast } from "sonner";

const WorkoutSession = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { workouts } = useAppContext();
  const workout = workouts.find((w) => w.id === id);

  if (!workout) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-black mb-4">Workout Not Found</h2>
          <Button onClick={() => navigate("/dashboard")}>Return to Dashboard</Button>
        </div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/dashboard")} className="font-bold flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" /> Back
          </Button>
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-primary" />
            <span className="text-xl font-black gradient-text">FITNESS HEAVEN</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20">
        <div className="w-full h-80 lg:h-96 relative overflow-hidden mb-8">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
          <img src={workout.image} alt={workout.title} className="w-full h-full object-cover" />
          <div className="absolute bottom-0 inset-x-0 z-20 container px-4 pb-8">
            <Badge className="bg-primary hover:bg-primary border-none text-xs font-black uppercase tracking-tighter mb-4">{workout.category}</Badge>
            <h1 className="text-4xl md:text-6xl font-black mb-4">{workout.title}</h1>
            <div className="flex gap-6 text-sm font-bold uppercase tracking-widest text-muted-foreground">
              <span className="flex items-center gap-2"><Clock className="w-5 h-5 text-primary" /> {workout.duration} Mins</span>
              <span className="flex items-center gap-2"><Flame className="w-5 h-5 text-orange-500" /> {workout.calories} Kcal</span>
            </div>
          </div>
        </div>

        <div className="container px-4 mx-auto max-w-4xl space-y-12">
          <section>
            <h2 className="text-2xl font-black mb-4 uppercase tracking-tight">Overview</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">{workout.description}</p>
          </section>

          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black uppercase tracking-tight">Exercises ({workout.exercises.length})</h2>
            </div>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              {workout.exercises.map((exercise, index) => (
                <motion.div 
                  key={index}
                  variants={itemVariants}
                  className="p-6 rounded-[32px] bg-card border border-border/50 flex flex-col md:flex-row gap-6 items-center hover:border-primary/30 transition-colors"
                >
                  <div className="w-16 h-16 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-xl border-2 border-primary/20">
                    {index + 1}
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl font-black mb-2">{exercise.name}</h3>
                    <p className="text-muted-foreground leading-relaxed">{exercise.description}</p>
                  </div>
                  <div className="shrink-0 bg-muted/50 px-6 py-3 rounded-2xl">
                    <span className="font-bold text-sm uppercase tracking-widest text-primary">{exercise.durationOrReps}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>
        </div>
      </main>

      {/* Floating Action Block */}
      <div className="fixed bottom-0 inset-x-0 p-6 bg-gradient-to-t from-background via-background to-transparent z-50 pointer-events-none">
        <div className="container mx-auto max-w-4xl flex justify-center pointer-events-auto">
          <Button 
            size="lg" 
            onClick={() => toast.success("Workout Started! Timer initiated.")}
            className="w-full md:w-auto h-16 px-12 rounded-full font-black text-lg bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/20 flex items-center gap-3 animate-bounce shadow-[0_0_40px_rgba(var(--primary),0.3)]"
          >
            <Play className="w-6 h-6 fill-current" />
            BEGIN SESSION
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WorkoutSession;
