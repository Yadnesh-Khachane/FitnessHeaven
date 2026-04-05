import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, Calendar, Dumbbell, Users, Settings, Search, Bell, ChevronRight, 
  Flame, Clock, ChevronRightCircle, Menu, X, Plus, TrendingUp, Target, Zap, 
  LogOut, User, Shield, Smartphone, CheckCircle2
} from "lucide-react";

import { useAppContext } from "@/context/AppContext";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { toast } from "sonner";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "react-router-dom";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


const analyticsData = [
  { name: 'Mon', calories: 450, minutes: 45 },
  { name: 'Tue', calories: 300, minutes: 30 },
  { name: 'Wed', calories: 600, minutes: 60 },
  { name: 'Thu', calories: 400, minutes: 40 },
  { name: 'Fri', calories: 500, minutes: 55 },
  { name: 'Sat', calories: 800, minutes: 90 },
  { name: 'Sun', calories: 200, minutes: 20 },
];

const DashboardLayout = () => {
  const { user, logout, profileData, scheduleItems, addScheduleItem, updateProfile, workouts, trainers } = useAppContext();
  const [activeTab, setActiveTab] = useState("workouts");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  if (!user) return null;

  const sidebarItems = [
    { id: "workouts", label: "Workouts", icon: Dumbbell },
    { id: "trainers", label: "Trainers", icon: Users },
    { id: "schedule", label: "Schedule", icon: Calendar },
    { id: "analytics", label: "Analytics", icon: Activity },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const externalModules = [
    { id: "community", label: "Community Feed", icon: Users, path: "/community" },
    { id: "nutrition", label: "Macro Engine", icon: Target, path: "/nutrition" },
    { id: "progress", label: "Biometrics", icon: TrendingUp, path: "/progress" },
    { id: "shop", label: "Pro Shop", icon: Shield, path: "/shop" },
  ];

  const handleAction = (msg: string) => {
    toast.success(msg);
  };

  const handleLogout = () => {
    toast.info("Logging out...");
    setTimeout(() => {
      logout();
      navigate("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      {/* Mobile Floating Menu Button */}
      <button 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-primary text-white shadow-2xl flex items-center justify-center hover:scale-105 transition-transform active:scale-95"
      >
        {sidebarOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
      </button>

      {/* Sidebar */}
      <div className={`fixed md:sticky top-0 left-0 z-40 h-screen w-full md:w-64 bg-card border-r border-border/50 py-8 px-4 transition-transform duration-300 transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 cursor-pointer" onClick={() => navigate("/")}>
            <Activity className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-black gradient-text">FITNESS HEAVEN</span>
        </div>

        <nav className="space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-bold transition-all duration-200 group ${
                activeTab === item.id 
                  ? "bg-primary text-black shadow-lg shadow-primary/20" 
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              }`}
            >
              <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${activeTab === item.id ? "text-black" : "text-primary/70"}`} />
              <span className="flex-1 text-left">{item.label}</span>
              {activeTab === item.id && <ChevronRight className="w-4 h-4" />}
            </button>
          ))}
          
          <div className="pt-6 pb-2">
            <p className="px-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Expansion Modules</p>
          </div>
          
          {externalModules.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className="w-full flex items-center gap-4 px-4 py-3 rounded-xl font-bold transition-all duration-200 group text-muted-foreground hover:bg-muted/50 hover:text-foreground"
            >
              <item.icon className="w-5 h-5 transition-transform group-hover:scale-110 text-primary/70" />
              <span className="flex-1 text-left">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-10 left-4 right-4 space-y-4">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-600 to-primary text-white relative overflow-hidden">
            <div className="absolute top-[-10px] right-[-10px] w-20 h-20 bg-white/10 rounded-full blur-2xl" />
            <h4 className="font-black text-sm mb-2 uppercase tracking-widest">Upgrade to Pro</h4>
            <p className="text-xs text-white/80 mb-4 font-medium">Extra meal plans and 1v1 coaching.</p>
            <Button size="sm" variant="secondary" className="w-full text-xs font-bold rounded-lg h-9 bg-white text-primary hover:bg-white/90" onClick={() => navigate("/pricing")}>Upgrade Now</Button>
          </div>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-all font-bold"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-black mb-2 flex items-center gap-2">
              Welcome back, {user.name.split(' ')[0]}! <span className="animate-wiggle">👋</span>
            </h1>
            <p className="text-muted-foreground font-medium">You've completed <span className="text-primary font-bold">85%</span> of your weekly goal.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 bg-card border border-border/50 rounded-xl w-64 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
              />
            </div>
            <button 
              onClick={() => handleAction("All notifications cleared.")}
              className="relative w-11 h-11 rounded-xl bg-card border border-border/50 flex items-center justify-center hover:bg-muted/50 transition-colors group"
            >
              <Bell className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-card" />
            </button>
            <div 
              onClick={() => setActiveTab("settings")}
              className="w-11 h-11 rounded-xl overflow-hidden border-2 border-primary/20 hover:border-primary/50 cursor-pointer transition-all"
            >
              <img src={profileData.avatar} alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Content Tabs */}
        <AnimatePresence mode="wait">
          {activeTab === "workouts" && (
            <motion.div
              key="workouts"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black uppercase tracking-tight">FEATURED WORKOUTS</h2>
                <div className="flex gap-2">
                  {['All', 'Strength', 'HIIT', 'Yoga'].map(cat => (
                    <Badge 
                      key={cat} 
                      variant={cat === 'All' ? 'default' : 'outline'} 
                      className={`rounded-md px-4 py-1.5 font-bold cursor-pointer transition-colors ${cat === 'All' ? 'bg-primary' : 'hover:bg-primary/10'}`}
                      onClick={() => handleAction(`Filtered by ${cat}`)}
                    >
                      {cat}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {workouts.filter(w => w.title.toLowerCase().includes(searchQuery.toLowerCase())).map((w, i) => (
                  <motion.div
                    key={w.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="group rounded-[32px] bg-card border border-border/50 overflow-hidden hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
                  >
                    <div className="h-56 relative overflow-hidden">
                      <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent z-10 flex justify-between items-end">
                        <div className="flex gap-4 text-white text-xs font-bold uppercase tracking-widest">
                          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-primary" /> {w.duration}m</span>
                          <span className="flex items-center gap-1.5"><Flame className="w-3.5 h-3.5 text-orange-500" /> {w.calories} kcal</span>
                        </div>
                        <Badge className="bg-primary hover:bg-primary border-none text-[10px] font-black uppercase tracking-tighter h-6 px-2.5">{w.category}</Badge>
                      </div>
                      <img src={w.image} alt={w.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-white text-primary flex items-center justify-center scale-90 group-hover:scale-100 transition-transform">
                          <Plus className="w-8 h-8 font-black" />
                        </div>
                      </div>
                    </div>
                    <div className="p-8">
                      <h3 className="text-xl font-black mb-3 group-hover:text-primary transition-colors">{w.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-2">{w.description}</p>
                      <Button 
                        onClick={() => navigate(`/workout/${w.id}`)}
                        className="w-full h-12 rounded-xl font-bold bg-muted hover:bg-primary hover:text-white transition-all text-foreground border-none"
                      >
                        Start Session <ChevronRightCircle className="ml-2 w-5 h-5" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "trainers" && (
            <motion.div
              key="trainers"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <h2 className="text-2xl font-black">ELITE TRAINERS</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {trainers.map((t, i) => (
                  <div 
                    key={t.id}
                    className="p-8 rounded-[40px] bg-card border border-border/50 text-center hover:shadow-2xl hover:shadow-primary/5 transition-all group"
                  >
                    <div className="w-28 h-28 rounded-3xl overflow-hidden mx-auto mb-6 border-4 border-primary/10 group-hover:border-primary/40 transition-all transform group-hover:rotate-3">
                      <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-xl font-black mb-1">{t.name}</h3>
                    <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-none font-bold">{t.specialty}</Badge>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-8">{t.bio}</p>
                    <Button 
                      variant="outline" 
                      className="w-full rounded-xl border-dashed border-2 hover:border-primary hover:bg-primary/5 font-bold h-12"
                      onClick={() => navigate(`/video-call/${t.id}`)}
                    >
                      Book 1-on-1
                    </Button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "schedule" && (
            <motion.div
              key="schedule"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black">MY SCHEDULE</h2>
                
                <Dialog open={isEventModalOpen} onOpenChange={setIsEventModalOpen}>
                  <DialogTrigger asChild>
                    <Button className="rounded-xl font-bold bg-primary hover:bg-primary/90">Add Event <Plus className="ml-2 w-5 h-5" /></Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px] bg-card border-border/50">
                    <DialogHeader>
                      <DialogTitle>Add New Session</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const formData = new FormData(e.currentTarget);
                      addScheduleItem({
                        time: formData.get('time') as string,
                        day: formData.get('day') as string,
                        workoutId: formData.get('workoutId') as string,
                        trainerId: formData.get('trainerId') as string,
                      });
                      toast.success("Session added to your schedule!");
                      setIsEventModalOpen(false);
                    }} className="space-y-4 pt-4">
                      <div className="space-y-2">
                        <Label>Time</Label>
                        <input name="time" type="time" required className="w-full h-10 bg-muted/50 border border-border/50 rounded-lg px-3 outline-none" />
                      </div>
                      <div className="space-y-2">
                        <Label>Day</Label>
                        <Select name="day" required>
                          <SelectTrigger className="w-full bg-muted/50 border-border/50"><SelectValue placeholder="Select a day" /></SelectTrigger>
                          <SelectContent>
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Workout</Label>
                        <Select name="workoutId" required>
                          <SelectTrigger className="w-full bg-muted/50 border-border/50"><SelectValue placeholder="Select a workout" /></SelectTrigger>
                          <SelectContent>
                            {workouts.map(w => <SelectItem key={w.id} value={w.id}>{w.title}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Trainer</Label>
                        <Select name="trainerId" required>
                          <SelectTrigger className="w-full bg-muted/50 border-border/50"><SelectValue placeholder="Select a trainer" /></SelectTrigger>
                          <SelectContent>
                            {trainers.map(t => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <DialogFooter className="pt-4">
                        <Button type="submit" className="w-full font-bold">Save Session</Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>

              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <div key={day} className="space-y-4">
                    <h4 className="text-center font-black text-muted-foreground uppercase text-xs tracking-widest bg-muted/30 py-2 rounded-lg">{day}</h4>
                    {scheduleItems.filter(s => s.day === day).map(item => {
                      const workout = workouts.find(w => w.id === item.workoutId);
                      const trainer = trainers.find(t => t.id === item.trainerId);
                      return (
                        <div key={item.id} className="p-4 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all cursor-pointer group">
                          <p className="text-[10px] font-black text-primary mb-1">{item.time}</p>
                          <h5 className="font-bold text-sm mb-1 group-hover:text-primary transition-colors">{workout?.title}</h5>
                          <p className="text-[10px] text-muted-foreground">with {trainer?.name}</p>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "analytics" && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <h2 className="text-2xl font-black">PROGRESS ANALYTICS</h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { label: "Total Calories", value: "12,450", icon: Flame, color: "text-orange-500", trend: "+12%" },
                  { label: "Active Minutes", value: "340", icon: Clock, color: "text-primary", trend: "+5%" },
                  { label: "Workout Streak", value: "12 Days", icon: Zap, color: "text-amber-500", trend: "Elite" }
                ].map((stat, i) => (
                  <Card key={i} className="bg-card border-border/50 rounded-3xl p-6">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 p-0">
                      <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground">{stat.label}</CardTitle>
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </CardHeader>
                    <CardContent className="p-0 pt-4">
                      <div className="text-3xl font-black">{stat.value}</div>
                      <p className="text-xs text-muted-foreground font-bold mt-1">
                        <span className="text-green-500">{stat.trend}</span> from last month
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-card border-border/50 rounded-[40px] overflow-hidden">
                <CardHeader className="p-8">
                  <CardTitle className="text-xl font-black">ACTIVITY SUMMARY</CardTitle>
                </CardHeader>
                <CardContent className="h-[350px] p-8 pt-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analyticsData}>
                      <defs>
                        <linearGradient id="colorCals" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                      <RechartsTooltip contentStyle={{backgroundColor: '#111', borderRadius: '12px', border: '1px solid #333'}} />
                      <Area type="monotone" dataKey="calories" stroke="hsl(var(--primary))" strokeWidth={4} fillOpacity={1} fill="url(#colorCals)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <h2 className="text-2xl font-black">ACCOUNT SETTINGS</h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                  <section className="p-8 rounded-[40px] bg-card border border-border/50 space-y-6">
                    <h3 className="text-xl font-black flex items-center gap-2 mb-4"><User className="w-6 h-6 text-primary" /> Profile Information</h3>
                    
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const formData = new FormData(e.currentTarget);
                      updateProfile({
                        name: formData.get('name') as string,
                        email: formData.get('email') as string
                      });
                      toast.success("Profile saved securely to database!");
                    }}>
                      <div className="grid grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                          <Label>Full Name</Label>
                          <input name="name" className="w-full h-12 bg-muted/30 border border-border/50 rounded-xl px-4 outline-none focus:ring-2 focus:ring-primary/20" defaultValue={profileData.name} required />
                        </div>
                        <div className="space-y-2">
                          <Label>Email</Label>
                          <input name="email" type="email" className="w-full h-12 bg-muted/30 border border-border/50 rounded-xl px-4 outline-none focus:ring-2 focus:ring-primary/20" defaultValue={profileData.email} required/>
                        </div>
                      </div>
                      <Button type="submit" className="rounded-xl font-bold px-8 bg-primary hover:bg-primary/90">Save Changes</Button>
                    </form>

                  </section>

                  <section className="p-8 rounded-[40px] bg-card border border-border/50 space-y-6">
                    <h3 className="text-xl font-black flex items-center gap-2 mb-4"><Bell className="w-6 h-6 text-primary" /> Notification Preferences</h3>
                    <div className="space-y-6">
                      {[
                        { label: "Workout Reminders", desc: "Get notified before your session starts.", checked: true },
                        { label: "Community Messages", desc: "Know when your trainer sends a message.", checked: true },
                        { label: "Progress Reports", desc: "Weekly analytics sent to your email.", checked: false }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <div>
                            <p className="font-bold">{item.label}</p>
                            <p className="text-xs text-muted-foreground">{item.desc}</p>
                          </div>
                          <Switch defaultChecked={item.checked} onCheckedChange={() => handleAction(`${item.label} updated.`)} />
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <div className="space-y-8">
                  <section className="p-8 rounded-[40px] bg-card border border-border/50 text-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 border-4 border-primary shadow-xl shadow-primary/20">
                      <img src={profileData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                    <h4 className="font-black text-xl mb-1">{profileData.name}</h4>
                    <p className="text-muted-foreground text-sm font-medium mb-6">{profileData.email}</p>
                    <Button variant="outline" className="w-full rounded-xl border-dashed border-2 hover:border-primary font-bold h-12" onClick={() => handleAction("Opening avatar upload...")}>Change Photo</Button>
                  </section>

                  <div className="p-6 rounded-[32px] bg-primary/10 border border-primary/20 space-y-4">
                    <h4 className="font-black text-sm uppercase tracking-widest flex items-center gap-2"><Shield className="w-4 h-4" /> Account Security</h4>
                    <p className="text-sm text-muted-foreground font-medium">Your account is secured with 2FA.</p>
                    <button className="text-primary text-sm font-black hover:underline" onClick={() => handleAction("Opening security settings...")}>Manage Security</button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default DashboardLayout;
