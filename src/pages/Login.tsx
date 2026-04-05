
import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight, Activity, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useAppContext } from "@/context/AppContext";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAppContext();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const defaultName = email.split('@')[0] || 'User';

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      login(email, defaultName, 'user');
      toast.success("Welcome back to FitnessHeaven!");
      navigate("/dashboard");
    }, 1500);
  };

  const handleDummyLogin = (email: string, name: string, role: 'user' | 'admin' | 'trainer', path: string, message: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login(email, name, role);
      toast.success(message);
      navigate(path);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent py-20 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[150px] -z-10" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/20">
              <Activity className="w-6 h-6 text-white" />
            </div>
          </Link>
          <h1 className="text-3xl font-black mb-3">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to continue your fitness journey</p>
        </div>

        <div className="p-8 rounded-[32px] bg-card border border-border/50 shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <div className="relative group">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                <Input 
                  id="email" 
                  name="email"
                  type="email" 
                  placeholder="name@example.com" 
                  className="pl-10 h-12 rounded-xl focus-visible:ring-primary/50" 
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link to="/forgot-password" title="Forgot Password?" className="text-xs text-primary hover:underline">Forgot password?</Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-10 h-12 rounded-xl focus-visible:ring-primary/50" 
                  required
                />
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl font-bold bg-primary hover:bg-primary/90 text-white transition-all transform hover:scale-[1.02] active:scale-[0.98]">
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>Sign In <ArrowRight className="ml-2 w-5 h-5" /></>
              )}
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-border/50 text-center">
            <p className="text-muted-foreground text-xs mb-4 uppercase tracking-widest font-black">
              DEMO ACCESS
            </p>
            <div className="grid grid-cols-1 gap-3">
              <Button variant="outline" onClick={() => handleDummyLogin('user@demo.com', 'Demo User', 'user', '/dashboard', 'User session initiated')} className="w-full font-bold border-primary/20 hover:bg-primary/5 text-primary">
                Login as Customer
              </Button>
              <Button variant="outline" onClick={() => handleDummyLogin('trainer@demo.com', 'Alex Rivera', 'trainer', '/trainer-dashboard', 'Trainer session initiated')} className="w-full font-bold border-orange-500/20 hover:bg-orange-500/5 text-orange-500">
                Login as Trainer
              </Button>
              <Button variant="outline" onClick={() => handleDummyLogin('admin@demo.com', 'System Admin', 'admin', '/admin-dashboard', 'Administrator clearance granted')} className="w-full font-bold border-blue-500/20 hover:bg-blue-500/5 text-blue-500">
                Login as HQ Admin
              </Button>
            </div>
            <p className="text-muted-foreground text-sm mt-6">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary font-bold hover:underline">Create an account</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
