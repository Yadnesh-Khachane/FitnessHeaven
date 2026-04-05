import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { ArrowLeft, Activity, CheckCircle2, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Pricing = () => {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Pro",
      price: "$19",
      period: "/month",
      desc: "Perfect for beginners getting started.",
      icon: Activity,
      color: "border-primary",
      features: ["Access to all basic workouts", "Automated tracking", "Community access", "Standard support"]
    },
    {
      name: "Premium",
      price: "$49",
      period: "/month",
      desc: "Our most popular advanced plan.",
      icon: Zap,
      color: "border-orange-500",
      featured: true,
      features: ["Everything in Pro", "Advanced analytics dashboards", "1-on-1 coaching (1 session/mo)", "Priority support", "Custom meal plans"]
    },
    {
      name: "Platinum",
      price: "$99",
      period: "/month",
      desc: "Elite level coaching and results.",
      icon: Star,
      color: "border-yellow-500",
      features: ["Everything in Premium", "Unlimited 1-on-1 coaching", "24/7 priority access", "Guaranteed results program", "Exclusive VIP gym events"]
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col pt-8 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
      
      <div className="container mx-auto max-w-6xl">
        <header className="flex items-center justify-between mb-16">
          <Button variant="ghost" onClick={() => navigate("/dashboard")} className="font-bold flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" /> Back to Dashboard
          </Button>
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-primary" />
            <span className="text-xl font-black gradient-text">FITNESS HEAVEN</span>
          </div>
        </header>

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Choose Your Path to Glory</h1>
          <p className="text-xl text-muted-foreground">Unlock your true potential with our elite membership plans.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 pb-20">
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-[40px] bg-card border-2 ${plan.featured ? 'border-primary shadow-2xl shadow-primary/20 scale-105 z-10' : 'border-border/50'} flex flex-col`}
            >
              {plan.featured && (
                <div className="absolute -top-4 inset-x-0 flex justify-center">
                  <div className="bg-primary text-white text-xs font-black uppercase tracking-widest py-1.5 px-4 rounded-full shadow-lg">MOST POPULAR</div>
                </div>
              )}
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-6">
                <plan.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-6 font-medium">{plan.desc}</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-black">{plan.price}</span>
                <span className="text-muted-foreground font-bold">{plan.period}</span>
              </div>
              
              <div className="space-y-4 mb-8 flex-1">
                {plan.features.map((f, fi) => (
                  <div key={fi} className="flex items-start gap-3">
                    <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.featured ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span className="text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>
              
              <Button 
                onClick={() => navigate(`/checkout?plan=${plan.name}`)}
                className={`w-full h-14 rounded-2xl font-bold text-lg ${plan.featured ? 'bg-primary hover:bg-primary/90 text-white' : 'bg-muted hover:bg-primary hover:text-white'}`}
              >
                Select {plan.name}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
