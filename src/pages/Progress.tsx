import { Link } from "react-router-dom";
import { ArrowLeft, Activity, Droplets, Flame, Apple, Search, ShoppingCart, Star } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";

const Progress = () => {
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
             <span className="text-xl font-black gradient-text tracking-tight uppercase">Progress Analytics</span>
          </div>
        </header>

        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tight">Body Metrics</h1>
          <p className="text-muted-foreground text-lg">Track your transformation vector.</p>
        </div>

        <div className="flex flex-col items-center justify-center p-12 bg-card border border-border/50 rounded-[40px]">
          <Activity className="w-20 h-20 text-muted-foreground mb-6 opacity-20" />
          <h3 className="text-2xl font-black mb-2 uppercase tracking-widest text-primary">Biometric Sync Required</h3>
          <p className="text-muted-foreground text-center max-w-md">Connect your HealthKit or Garmin account to automatically parse and render your body composition vectors.</p>
          <Button className="mt-8 bg-primary hover:bg-primary/90 text-black font-black rounded-xl h-12 px-8">
            Connect Devices
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Progress;
