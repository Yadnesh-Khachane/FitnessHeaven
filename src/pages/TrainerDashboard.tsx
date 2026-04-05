import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, Users, Settings, Bell, LogOut, Video, 
  CalendarDays, DollarSign, TrendingUp, MessageSquare, Edit3
} from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const TrainerDashboard = () => {
  const { user, logout, profileData } = useAppContext();
  const [activeTab, setActiveTab] = useState("clients");
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'trainer') {
      navigate("/");
    }
  }, [user, navigate]);

  if (!user || user.role !== 'trainer') return null;

  const handleLogout = () => {
    toast.info("Logging out...");
    setTimeout(() => {
      logout();
      navigate("/");
    }, 1000);
  };

  const handleAction = (msg: string) => {
    toast.success(msg);
  };

  const upcomingClients = [
    { id: '1', name: 'Yadnesh', time: '10:00 AM', status: 'Online', type: '1-on-1 HIIT' },
    { id: '2', name: 'Alex Rivera', time: '11:30 AM', status: 'Offline', type: 'Nutrition Consult' },
    { id: '3', name: 'Sarah Chen', time: '02:00 PM', status: 'Offline', type: 'Powerlifting Check-in' },
    { id: '4', name: 'Marcus Thorne', time: '04:30 PM', status: 'Offline', type: 'Mobility Flow' },
  ];

  const earningsData = [
    { name: 'Mon', revenue: 120 },
    { name: 'Tue', revenue: 300 },
    { name: 'Wed', revenue: 150 },
    { name: 'Thu', revenue: 400 },
    { name: 'Fri', revenue: 250 },
    { name: 'Sat', revenue: 600 },
    { name: 'Sun', revenue: 100 },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="md:sticky top-0 left-0 z-40 h-screen w-full md:w-64 bg-card border-r border-border/50 py-8 px-4 flex flex-col">
        <div className="flex items-center gap-3 mb-10 px-2 cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-black text-orange-500 tracking-tight">TRAINER PRO</span>
        </div>

        <nav className="space-y-2 flex-1">
          {[
            { id: 'clients', label: 'My Roster', icon: Users },
            { id: 'schedule', label: 'Schedule', icon: CalendarDays },
            { id: 'earnings', label: 'Earnings', icon: DollarSign },
            { id: 'settings', label: 'Profile Settings', icon: Settings }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)} 
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-bold transition-all duration-200 ${
                activeTab === tab.id 
                  ? "bg-orange-500/10 text-orange-500 shadow-lg" 
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              }`}
            >
              <tab.icon className="w-5 h-5" /> {tab.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4 pt-8">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all font-bold">
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-black mb-2">Trainer Dashboard</h1>
            <p className="text-muted-foreground font-medium">
              Welcome back, Coach {user.name.split(' ')[0]}. You have <span className="text-orange-500 font-bold">{upcomingClients.length} sessions</span> today.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative w-11 h-11 rounded-xl bg-card border border-border/50 flex items-center justify-center hover:bg-muted/50 transition-colors group">
              <Bell className="w-5 h-5 text-muted-foreground group-hover:text-orange-500 transition-colors" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-orange-500 rounded-full border-2 border-card" />
            </button>
            <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-orange-500/20">
              <img src={profileData.avatar} alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === "clients" && (
            <motion.div key="clients" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black uppercase tracking-tight">Today's Roster</h2>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl h-10">Add Client</Button>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingClients.map((client, i) => (
                  <div key={i} className="p-6 rounded-[32px] bg-card border border-border/50 hover:border-orange-500/30 hover:shadow-xl hover:shadow-orange-500/5 transition-all flex flex-col items-center text-center group">
                    <div className="relative mb-4">
                      <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center text-xl font-black text-muted-foreground group-hover:bg-orange-500/10 transition-colors">
                        {client.name[0]}
                      </div>
                      {client.status === 'Online' && (
                        <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-4 border-card" />
                      )}
                    </div>
                    <h3 className="text-xl font-black mb-1">{client.name}</h3>
                    <p className="text-xs text-muted-foreground mb-4 font-bold">{client.type}</p>
                    
                    <div className="w-full bg-muted/30 rounded-xl p-3 mb-6">
                      <p className="text-sm font-black text-orange-500 flex items-center justify-center gap-2">
                        <CalendarDays className="w-4 h-4" /> {client.time}
                      </p>
                    </div>

                    <div className="flex w-full gap-2 mt-auto">
                      <Button 
                        onClick={() => handleAction(`Messaging ${client.name}...`)}
                        variant="outline" 
                        className="flex-1 rounded-xl h-12 border-border/50 hover:bg-muted"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                      <Button 
                        onClick={() => navigate(`/video-call/${user.id}`)}
                        className="flex-[2] rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold h-12"
                      >
                        Broadcast
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "schedule" && (
            <motion.div key="schedule" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
              <h2 className="text-2xl font-black uppercase tracking-tight">Availability Blocks</h2>
              
              <div className="grid md:grid-cols-7 gap-4">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <div key={day} className="bg-card border border-border/50 rounded-2xl p-4 min-h-[300px]">
                    <h4 className="text-center font-black text-muted-foreground uppercase text-xs tracking-widest bg-muted/30 py-2 rounded-lg mb-4">{day}</h4>
                    {['Mon', 'Wed', 'Fri'].includes(day) && (
                      <div className="space-y-3">
                        <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-bold text-center">
                          08:00 AM - 12:00 PM
                        </div>
                        <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-bold text-center">
                          03:00 PM - 07:00 PM
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "earnings" && (
            <motion.div key="earnings" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
              <h2 className="text-2xl font-black uppercase tracking-tight">Financial Overview</h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                 {[
                  { label: "Weekly Revenue", value: "$1,920", icon: DollarSign, trend: "+15%" },
                  { label: "Active Clients", value: "24", icon: Users, trend: "+2" },
                  { label: "Completion Rate", value: "98%", icon: Activity, trend: "Stable" }
                ].map((stat, i) => (
                  <Card key={i} className="bg-card border-border/50 rounded-3xl p-6 hover:border-orange-500/30 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 p-0">
                      <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground">{stat.label}</CardTitle>
                      <stat.icon className="h-6 w-6 text-orange-500" />
                    </CardHeader>
                    <CardContent className="p-0 pt-4">
                      <div className="text-3xl font-black">{stat.value}</div>
                      <p className="text-xs font-bold mt-1 text-green-500">{stat.trend} this week</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-card border-border/50 rounded-[40px] overflow-hidden">
                <CardHeader className="p-8">
                  <CardTitle className="text-xl font-black">REVENUE TRENDS</CardTitle>
                </CardHeader>
                <CardContent className="h-[350px] p-8 pt-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={earningsData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} tickFormatter={(value) => `$${value}`} />
                      <RechartsTooltip cursor={{fill: '#222'}} contentStyle={{backgroundColor: '#111', borderRadius: '12px', border: '1px solid #333'}} />
                      <Bar dataKey="revenue" fill="#f97316" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div key="settings" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8 max-w-3xl">
              <h2 className="text-2xl font-black uppercase tracking-tight">Trainer Settings</h2>
              
              <div className="bg-card border border-border/50 rounded-[40px] p-8 space-y-8">
                <div className="flex items-center gap-6 pb-8 border-b border-border/50">
                   <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-orange-500 shadow-xl shadow-orange-500/20 shrink-0">
                      <img src={profileData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-black mb-1">{user.name}</h3>
                      <p className="text-muted-foreground font-medium mb-3">Senior Coach & Nutritionist</p>
                      <Button size="sm" variant="outline" className="h-8 rounded-lg font-bold"><Edit3 className="w-3 h-3 mr-2"/> Change Photo</Button>
                    </div>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); handleAction("Profile updated successfully"); }} className="space-y-6">
                  <div className="space-y-2">
                    <Label className="font-bold">Professional Bio</Label>
                    <textarea 
                      className="w-full bg-muted/30 border border-border/50 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-500/40 min-h-[120px] resize-none"
                      defaultValue="Professional athlete with 10+ years of experience in transformation and macro-tracking. Helping busy professionals achieve absolute peak physicality."
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="font-bold">Hourly Rate ($)</Label>
                      <input type="number" className="w-full h-12 bg-muted/30 border border-border/50 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-500/40 font-bold" defaultValue={85} />
                    </div>
                    <div className="space-y-2">
                      <Label className="font-bold">Specialty Tags (Comma separated)</Label>
                      <input type="text" className="w-full h-12 bg-muted/30 border border-border/50 rounded-xl px-4 outline-none focus:ring-2 focus:ring-orange-500/40" defaultValue="HIIT, Nutrition, Powerlifting" />
                    </div>
                  </div>

                  <div className="bg-muted/30 p-6 rounded-2xl border border-border/50 space-y-6">
                    <h4 className="font-black text-sm uppercase tracking-widest text-muted-foreground">Business Toggles</h4>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-bold">Accepting New Clients</p>
                        <p className="text-xs text-muted-foreground">Show up in the public trainer directory.</p>
                      </div>
                      <Switch defaultChecked onCheckedChange={() => handleAction("Visibility updated")} />
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-bold">Auto-Approve Bookings</p>
                        <p className="text-xs text-muted-foreground">Automatically accept 1-on-1 sessions matching availability.</p>
                      </div>
                      <Switch defaultChecked={false} onCheckedChange={() => handleAction("Booking preference updated")} />
                    </div>
                  </div>

                  <Button type="submit" className="w-full h-12 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold mt-4">
                    Save Trainer Profile
                  </Button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default TrainerDashboard;
