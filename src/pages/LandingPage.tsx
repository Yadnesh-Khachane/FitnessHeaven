
import { motion } from "framer-motion";
import { ChevronRight, ArrowRight, Activity, Zap, CheckCircle, Smartphone, Award, Globe, Users, CheckCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const LandingPage = () => {
  const navigate = useNavigate();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const features = [
    { icon: Activity, title: "Personalized Coaching", desc: "Get tailored workout plans that evolve with your progress." },
    { icon: Zap, title: "Dynamic Workouts", desc: "Access high-intensity routines that keep you motivated." },
    { icon: CheckCircle, title: "Real-time Tracking", desc: "Monitor your stats and milestones with precision." },
    { icon: Smartphone, title: "Mobile Integration", desc: "Sync with your favorite fitness apps and wearables." },
    { icon: Award, title: "Elite Community", desc: "Join thousands of members on their fitness journey." },
    { icon: Globe, title: "Global Access", desc: "Train anywhere, anytime, with our cloud-based platform." }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-transparent">
      {/* Navigation */}
      <header className="fixed top-0 inset-x-0 z-50 bg-background/50 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <Activity className="w-8 h-8 text-primary" />
            <span className="text-2xl font-black gradient-text">FITNESS HEAVEN</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-bold hover:text-primary transition-colors">Home</Link>
            <button onClick={() => toast.info("Coming soon!")} className="text-sm font-bold hover:text-primary transition-colors">Classes</button>
            <button onClick={() => toast.info("Coming soon!")} className="text-sm font-bold hover:text-primary transition-colors">Trainers</button>
            <button onClick={() => toast.info("Coming soon!")} className="text-sm font-bold hover:text-primary transition-colors">Pricing</button>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost" className="font-bold">Login</Button>
            </Link>
            <Link to="/signup">
              <Button className="font-black px-6 bg-primary hover:bg-primary/90 rounded-full">Join Now</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-background/95 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=80" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom" 
            alt="Hero Background"
          />
        </div>

        <div className="container relative z-20 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="inline-block p-1 mb-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20"
          >
            <span className="px-4 py-1 text-xs font-semibold tracking-wider text-primary uppercase">
              Transformation Starts Here
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-8xl font-black mb-6 tracking-tight gradient-text"
          >
            FITNESS <span className="text-white">HEAVEN</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed"
          >
            Experience the ultimate fusion of technology and fitness. Elevate your performance, track your journey, and join the elite community.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/signup">
              <Button size="lg" className="rounded-full h-14 px-8 text-lg font-bold group bg-primary hover:bg-primary/90">
                Join the Revolution
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg font-bold backdrop-blur-sm bg-white/5 border-white/20">
                Explore plans
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card/30 border-y border-border/50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val: "50k+", label: "Active Members" },
              { val: "200+", label: "Expert Trainers" },
              { val: "1k+", label: "Workout Plans" },
              { val: "99%", label: "Success Rate" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <h3 className="text-4xl font-bold mb-2 gradient-text">{stat.val}</h3>
                <p className="text-muted-foreground text-sm uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] -z-10" />
        
        <div className="container px-4 mx-auto">
          <div className="text-center mb-20">
            <motion.h2 
              {...fadeInUp}
              className="text-4xl md:text-6xl font-black mb-6 tracking-tight"
            >
              PREMIUM EXPERIENCE
            </motion.h2>
            <motion.p 
              {...fadeInUp}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              We provide the tools and support you need to reach your peak potential. Our platform is designed for winners.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32 bg-card/50">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-6">CHOOSE YOUR PATH</h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">No hidden fees. Just results.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Basic", price: "29", features: ["Access to all gyms", "2 Personal sessions/mo", "Mobile App", "Community Support"] },
              { name: "Pro", price: "59", features: ["Unlimited classes", "Weekly 1v1 coaching", "Nutrition Plans", "Elite Recovery Zone"], popular: true },
              { name: "Elite", price: "99", features: ["24/7 VIP Access", "Personal Chef", "Private Locker", "Bi-weekly bloodwork"] }
            ].map((plan, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-10 rounded-[32px] border ${plan.popular ? "border-primary bg-primary/5 shadow-2xl shadow-primary/10 relative" : "border-border/50 bg-card"} flex flex-col`}
              >
                {plan.popular && <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full font-black">MOST POPULAR</Badge>}
                <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-black">${plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm font-medium">
                      <CheckCircle2 className="w-5 h-5 text-primary" /> {f}
                    </li>
                  ))}
                </ul>
                <Button className={`w-full h-12 rounded-xl font-bold ${plan.popular ? "bg-primary" : "bg-muted"}`}>
                  Get Started
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 container px-4 mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-12 md:p-20 rounded-[40px] bg-gradient-to-br from-primary to-blue-600 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">READY TO PUSH YOUR LIMITS?</h2>
            <p className="text-xl mb-12 opacity-90">Join now and get 30 days free access to all premium workout modules and nutrition plans.</p>
            <Link to="/signup">
              <Button size="lg" variant="secondary" className="rounded-full h-16 px-12 text-xl font-bold text-primary hover:scale-105 transition-transform">
                Get Started Now
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-border/50">
        <div className="container px-4 mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Activity className="w-8 h-8 text-primary" />
                <span className="text-2xl font-black gradient-text">FITNESS HEAVEN</span>
              </div>
              <p className="text-muted-foreground text-lg max-w-md">
                The world's most advanced digital fitness ecosystem. Built for those who dare to be great.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Pages</h4>
              <ul className="space-y-4 text-muted-foreground text-sm">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/classes">Classes</Link></li>
                <li><Link to="/trainers">Trainers</Link></li>
                <li><Link to="/pricing">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-muted-foreground text-sm">
                <li><Link to="/faq">FAQ</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/privacy">Privacy Policy</Link></li>
                <li><Link to="/terms">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-border/20">
            <p className="text-muted-foreground text-sm text-center">© 2026 FitnessHeaven. All rights reserved.</p>
            <div className="flex gap-6">
              {[Globe, Users, Activity].map((Icon, i) => (
                <Icon key={i} className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
