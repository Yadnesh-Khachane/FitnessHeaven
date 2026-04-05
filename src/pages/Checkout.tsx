import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CreditCard, Lock, ArrowLeft, Loader2, ShieldCheck, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useAppContext } from "@/context/AppContext";

const Checkout = () => {
  const [searchParams] = useSearchParams();
  const plan = searchParams.get("plan") || "Pro";
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAppContext();

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(`Successfully upgraded to ${plan}!`);
      navigate("/dashboard");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pt-8 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background -z-10" />
      
      <div className="container mx-auto max-w-lg">
        <header className="flex items-center justify-between mb-12">
          <Button variant="ghost" onClick={() => navigate("/pricing")} className="font-bold flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" /> Back
          </Button>
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-primary" />
            <span className="text-xl font-black gradient-text">CHECKOUT</span>
          </div>
        </header>

        <div className="bg-card border border-border/50 rounded-[40px] p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-primary to-orange-500" />
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black mb-2">Upgrade to {plan}</h2>
            <p className="text-muted-foreground font-medium">Securely enter your payment details below.</p>
          </div>

          <form onSubmit={handlePayment} className="space-y-6">
            <div className="space-y-2">
              <Label>Cardholder Name</Label>
              <input type="text" className="w-full h-12 bg-muted/50 border border-border/50 rounded-xl px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" defaultValue={user?.name} required />
            </div>

            <div className="space-y-2">
              <Label>Card Number</Label>
              <div className="relative">
                <CreditCard className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
                <input type="text" placeholder="0000 0000 0000 0000" className="w-full h-12 bg-muted/50 border border-border/50 rounded-xl pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" required maxLength={19} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Expiry Date</Label>
                <input type="text" placeholder="MM/YY" className="w-full h-12 bg-muted/50 border border-border/50 rounded-xl px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-center" required maxLength={5} />
              </div>
              <div className="space-y-2">
                <Label>CVC</Label>
                <div className="relative">
                  <Lock className="absolute right-4 top-4 w-4 h-4 text-muted-foreground" />
                  <input type="text" placeholder="123" className="w-full h-12 bg-muted/50 border border-border/50 rounded-xl px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-center" required maxLength={4} />
                </div>
              </div>
            </div>

            <div className="pt-4 space-y-4">
              <Button type="submit" disabled={loading} className="w-full h-14 rounded-2xl font-black text-lg bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/20 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : `Pay Now`}
              </Button>
              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                256-bit SSL Encrypted
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
