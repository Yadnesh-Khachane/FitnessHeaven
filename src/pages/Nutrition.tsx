import { Link } from "react-router-dom";
import { ArrowLeft, Activity, Droplets, Flame, Apple, Target } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";

const Nutrition = () => {
  const { nutrition } = useAppContext();
  const today = nutrition?.[0] || { protein: 0, carbs: 0, fats: 0, calories: 0, waterOunces: 0 };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-8 px-4 pb-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background -z-10" />
      
      <div className="container mx-auto max-w-5xl">
        <header className="flex items-center justify-between mb-12">
          <Link to="/dashboard">
            <Button variant="ghost" className="font-bold flex items-center gap-2 text-muted-foreground hover:text-white">
              <ArrowLeft className="w-5 h-5" /> Dashboard
            </Button>
          </Link>
          <div className="flex items-center gap-2">
             <Activity className="w-6 h-6 text-primary" />
             <span className="text-xl font-black gradient-text tracking-tight uppercase">Macro Engine</span>
          </div>
        </header>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tight">Nutrition Tracker</h1>
          <p className="text-muted-foreground text-lg">Your daily caloric vectors and macro-nutrient distribution.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-card border border-border/50 rounded-3xl p-6 flex flex-col Items-center justify-center text-center">
            <Flame className="w-8 h-8 text-orange-500 mb-4 mx-auto" />
            <h3 className="text-3xl font-black mb-1">{today.calories}</h3>
            <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Kcal Consumed</p>
          </div>
          <div className="bg-card border border-border/50 rounded-3xl p-6 flex flex-col Items-center justify-center text-center">
            <Target className="w-8 h-8 text-primary mb-4 mx-auto" />
            <h3 className="text-3xl font-black mb-1">{today.protein}g</h3>
            <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Proteins</p>
          </div>
          <div className="bg-card border border-border/50 rounded-3xl p-6 flex flex-col Items-center justify-center text-center">
            <Apple className="w-8 h-8 text-green-500 mb-4 mx-auto" />
            <h3 className="text-3xl font-black mb-1">{today.carbs}g</h3>
            <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Carbohydrates</p>
          </div>
          <div className="bg-card border border-border/50 rounded-3xl p-6 flex flex-col Items-center justify-center text-center">
            <Droplets className="w-8 h-8 text-blue-500 mb-4 mx-auto" />
            <h3 className="text-3xl font-black mb-1">{today.waterOunces}oz</h3>
            <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Hydration</p>
          </div>
        </div>

        <div className="bg-card border border-border/50 rounded-[40px] p-8">
           <h2 className="text-2xl font-black mb-6 uppercase tracking-tight">Today's Protocol</h2>
           <div className="space-y-4">
             <div className="p-4 rounded-2xl bg-zinc-900 border border-border/50 flex justify-between items-center">
               <div>
                 <h4 className="font-bold">Oats & Whey Isolate</h4>
                 <p className="text-xs text-muted-foreground">Breakfast</p>
               </div>
               <span className="font-black text-primary">450 kcal</span>
             </div>
             <div className="p-4 rounded-2xl bg-zinc-900 border border-border/50 flex justify-between items-center">
               <div>
                 <h4 className="font-bold">Chicken Breast & Jasmine Rice</h4>
                 <p className="text-xs text-muted-foreground">Post-Workout Meal</p>
               </div>
               <span className="font-black text-primary">620 kcal</span>
             </div>
             <Button className="w-full h-12 rounded-xl border-dashed border-2 bg-transparent hover:bg-primary/10 hover:border-primary text-muted-foreground hover:text-primary font-bold mt-4">
               + Log New Meal
             </Button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
