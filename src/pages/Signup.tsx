
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, ArrowRight, ArrowLeft, Activity, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useAppContext } from "@/context/AppContext";

const Signup = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const { login } = useAppContext();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate sending verification code
    setTimeout(() => {
      setLoading(false);
      setStep(2);
      toast.info("A verification code has been sent to your email.");
    }, 1500);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate verification
    setTimeout(() => {
      setLoading(false);
      login(email, name);
      setStep(3);
      toast.success("Email verified successfully!");
    }, 1500);
  };

  const slideVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent py-20 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
      
      <div className="max-w-md w-full">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
            <Activity className="w-8 h-8 text-primary shrink-0" />
            <span className="text-2xl font-black gradient-text">FITNESS HEAVEN</span>
          </Link>
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`w-12 h-1.5 rounded-full transition-all duration-300 ${s <= step ? "bg-primary" : "bg-muted"}`} 
              />
            ))}
          </div>
        </div>

        <div className="p-8 rounded-[32px] bg-card border border-border/50 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" {...slideVariants}>
                <h2 className="text-2xl font-black mb-1">Create Account</h2>
                <p className="text-muted-foreground text-sm mb-8">Join the elite fitness community today</p>
                
                <form onSubmit={handleSignup} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative group">
                      <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input 
                        id="name" 
                        placeholder="John Doe" 
                        className="pl-10 h-12 rounded-xl"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email address</Label>
                    <div className="relative group">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="name@example.com" 
                        className="pl-10 h-12 rounded-xl" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative group">
                      <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
                      <Input id="password" type="password" placeholder="••••••••" className="pl-10 h-12 rounded-xl" required />
                    </div>
                  </div>

                  <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl font-bold bg-primary hover:bg-primary/90 text-white">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Continue <ArrowRight className="ml-2 w-5 h-5" /></>}
                  </Button>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" {...slideVariants}>
                <button onClick={() => setStep(1)} className="flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back to details
                </button>
                <h2 className="text-2xl font-black mb-1">Verify Email</h2>
                <p className="text-muted-foreground text-sm mb-8">We've sent a 6-digit code to <span className="text-foreground font-bold">{email}</span></p>

                <form onSubmit={handleVerify} className="space-y-8 flex flex-col items-center">
                  <InputOTP maxLength={6} className="gap-2">
                    <InputOTPGroup className="gap-2">
                      {[0, 1, 2, 3, 4, 5].map((idx) => (
                        <InputOTPSlot key={idx} index={idx} className="w-12 h-14 rounded-xl border-border bg-card ring-primary/50 text-xl font-black" />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>

                  <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl font-bold bg-primary hover:bg-primary/90 text-white transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Verify Account <CheckCircle2 className="ml-2 w-5 h-5" /></>}
                  </Button>
                  
                  <p className="text-xs text-muted-foreground">
                    Didn't receive code? <button type="button" className="text-primary font-bold hover:underline">Resend code</button>
                  </p>
                </form>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" {...slideVariants} className="text-center py-6">
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8 text-green-500 border border-green-500/20">
                  <CheckCircle2 className="w-12 h-12 animate-pulse" />
                </div>
                <h2 className="text-3xl font-black mb-4">Registration Complete</h2>
                <p className="text-muted-foreground text-lg mb-12">Your account is active. Redirecting you to your fitness dashboard...</p>
                <Button onClick={() => navigate("/dashboard")} className="w-full h-14 rounded-2xl font-bold text-lg bg-green-500 hover:bg-green-600 shadow-xl shadow-green-500/20 transition-all transform hover:translate-y-[-2px]">
                  Go to Dashboard
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {step < 3 && (
          <p className="mt-8 text-center text-muted-foreground text-sm">
            Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Log in</Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default Signup;
