import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, Users, Settings, Bell, LogOut, Database, 
  Dumbbell, TrendingUp, ShieldCheck, CreditCard, Search, Edit2, Trash2
} from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const AdminDashboard = () => {
  const { user, logout, profileData, workouts } = useAppContext();
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate("/");
    }
  }, [user, navigate]);

  if (!user || user.role !== 'admin') return null;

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

  const platformData = [
    { name: 'Jan', users: 400, revenue: 2400 },
    { name: 'Feb', users: 800, revenue: 4800 },
    { name: 'Mar', users: 1200, revenue: 7200 },
    { name: 'Apr', users: 2000, revenue: 12000 },
    { name: 'May', users: 2780, revenue: 16000 },
    { name: 'Jun', users: 3900, revenue: 21000 },
  ];

  const allUsers = [
    { id: '1', name: 'Yadnesh', email: 'yadnesh@example.com', role: 'user', status: 'Active', plan: 'Pro' },
    { id: '2', name: 'Sarah Chen', email: 'sarah@example.com', role: 'user', status: 'Active', plan: 'Premium' },
    { id: '3', name: 'Alex Rivera', email: 'alex@fitnessheaven.com', role: 'trainer', status: 'Active', plan: 'Staff' },
    { id: '4', name: 'Marcus Thorne', email: 'marcus@fitnessheaven.com', role: 'trainer', status: 'Active', plan: 'Staff' },
    { id: '5', name: 'System Admin', email: 'admin@fitnessheaven.com', role: 'admin', status: 'Active', plan: 'System' },
    { id: '6', name: 'Inactive User', email: 'old@example.com', role: 'user', status: 'Inactive', plan: 'Free' },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col md:flex-row relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />
      
      {/* Sidebar */}
      <div className="md:sticky top-0 left-0 z-40 h-screen w-full md:w-64 bg-zinc-900 border-r border-zinc-800 py-8 px-4 flex flex-col">
        <div className="flex items-center gap-3 mb-10 px-2 cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-black text-white tracking-tight">HQ ADMIN</span>
        </div>

        <nav className="space-y-2 flex-1">
          {[
            { id: 'overview', label: 'Platform Overview', icon: Activity },
            { id: 'database', label: 'User Database', icon: Database },
            { id: 'content', label: 'Content CMS', icon: Dumbbell },
            { id: 'billing', label: 'Billing & Subscriptions', icon: CreditCard },
            { id: 'settings', label: 'System Settings', icon: Settings }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)} 
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-bold transition-all duration-200 ${
                activeTab === tab.id 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              <tab.icon className="w-5 h-5" /> {tab.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4 pt-8">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:text-red-500 hover:bg-red-500/10 transition-all font-bold">
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full z-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-black mb-1">Command Center</h1>
            <p className="text-zinc-400 font-medium">
              System running optimally. Welcome, Administrator.
            </p>
          </div>
          <div className="flex items-center gap-4">
             <div className="relative group hidden md:block">
              <Search className="absolute left-3 top-3 w-5 h-5 text-zinc-400 transition-colors group-focus-within:text-blue-500" />
              <input 
                type="text" 
                placeholder="Global Search ID or Email..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 bg-zinc-900 border border-zinc-800 rounded-xl w-64 focus:outline-none focus:border-blue-500 transition-all font-medium text-white"
              />
            </div>
            <button className="relative w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 transition-colors group">
              <Bell className="w-5 h-5 text-zinc-400 group-hover:text-blue-500 transition-colors" />
            </button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div key="overview" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
              <div className="grid md:grid-cols-4 gap-6">
                 {[
                  { label: "Total MRR", value: "$21,450", icon: TrendingUp, color: "text-green-500" },
                  { label: "Active Users", value: "3,900", icon: Users, color: "text-blue-500" },
                  { label: "Elite Trainers", value: "8", icon: Activity, color: "text-orange-500" },
                  { label: "Server Health", value: "99.9%", icon: Database, color: "text-emerald-500" }
                ].map((stat, i) => (
                  <Card key={i} className="bg-zinc-900 border-zinc-800 rounded-3xl p-6">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 p-0">
                      <CardTitle className="text-sm font-black uppercase tracking-widest text-zinc-400">{stat.label}</CardTitle>
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </CardHeader>
                    <CardContent className="p-0 pt-4">
                      <div className="text-3xl font-black text-white">{stat.value}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <Card className="bg-zinc-900 border-zinc-800 rounded-[32px] overflow-hidden">
                  <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-xl font-black text-white">REVENUE GROWTH (YTD)</CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px] p-8 pt-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={platformData}>
                        <defs>
                          <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.5}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} tickFormatter={(val) => `$${val/1000}k`} />
                        <RechartsTooltip contentStyle={{backgroundColor: '#18181b', borderRadius: '12px', border: '1px solid #27272a', color: '#fff'}} />
                        <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="bg-zinc-900 border-zinc-800 rounded-[32px] p-8">
                   <CardTitle className="text-xl font-black text-white mb-6">SYSTEM LOGS</CardTitle>
                   <div className="space-y-4">
                     {[
                       { time: '10:42 AM', msg: 'User Yadnesh upgraded to Premium.', type: 'info' },
                       { time: '09:12 AM', msg: 'Trainer Marcus hosted a 50+ person broadcast.', type: 'success' },
                       { time: '08:00 AM', msg: 'Automated backup completed successfully.', type: 'success' },
                       { time: '03:15 AM', msg: 'Failed API pull from external payment gateway.', type: 'error' },
                     ].map((log, i) => (
                       <div key={i} className="flex gap-4 items-start p-4 rounded-2xl bg-zinc-800/50">
                         <Badge variant="outline" className="border-zinc-700 bg-zinc-800 text-zinc-300 font-mono text-xs">{log.time}</Badge>
                         <p className={`text-sm flex-1 ${log.type === 'error' ? 'text-red-400' : 'text-zinc-300'}`}>{log.msg}</p>
                       </div>
                     ))}
                   </div>
                </Card>
              </div>
            </motion.div>
          )}

          {activeTab === "database" && (
            <motion.div key="database" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black uppercase tracking-tight">User Database Engine</h2>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl h-10">Export CSV</Button>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-zinc-800/50 text-zinc-400 text-xs uppercase tracking-widest font-black">
                        <th className="p-6 font-bold">User</th>
                        <th className="p-6 font-bold">Role</th>
                        <th className="p-6 font-bold">Status</th>
                        <th className="p-6 font-bold">Plan</th>
                        <th className="p-6 font-bold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allUsers.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase())).map((u, i) => (
                        <tr key={u.id} className={`border-t border-zinc-800 hover:bg-zinc-800/20 transition-colors ${i%2===0 ? 'bg-zinc-900/50' : 'bg-transparent'}`}>
                          <td className="p-6">
                            <p className="font-bold text-white text-sm">{u.name}</p>
                            <p className="text-zinc-500 text-xs">{u.email}</p>
                          </td>
                          <td className="p-6">
                            <Badge className={`${u.role==='admin' ? 'bg-red-500' : u.role==='trainer' ? 'bg-orange-500' : 'bg-blue-500'} hover:opacity-80 border-none font-bold uppercase tracking-widest text-[10px]`}>{u.role}</Badge>
                          </td>
                          <td className="p-6">
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${u.status === 'Active' ? 'bg-green-500' : 'bg-zinc-500'}`} />
                              <span className="text-sm font-medium">{u.status}</span>
                            </div>
                          </td>
                          <td className="p-6">
                            <span className="text-sm font-bold text-zinc-300">{u.plan}</span>
                          </td>
                          <td className="p-6 text-right space-x-2">
                            <Button variant="ghost" size="icon" className="hover:bg-zinc-800 text-zinc-400 hover:text-white" onClick={() => handleAction(`Editing ${u.name}`)}><Edit2 className="w-4 h-4" /></Button>
                            <Button variant="ghost" size="icon" className="hover:bg-red-500/10 text-zinc-400 hover:text-red-500" onClick={() => handleAction(`Banned ${u.name}`)}><Trash2 className="w-4 h-4" /></Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "content" && (
            <motion.div key="content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
               <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black uppercase tracking-tight">Content Management</h2>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl h-10">Deploy New Workout</Button>
              </div>

               <div className="grid md:grid-cols-3 gap-6">
                 {workouts.map(w => (
                   <div key={w.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 flex gap-4 group hover:border-zinc-700 transition-colors">
                     <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                       <img src={w.image} alt={w.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                     </div>
                     <div className="flex flex-col justify-center">
                       <Badge className="bg-zinc-800 hover:bg-zinc-800 text-zinc-300 w-fit mb-1 border-none text-[10px] uppercase font-bold">{w.category}</Badge>
                       <h3 className="font-black text-sm text-white mb-1 leading-tight">{w.title}</h3>
                       <p className="text-xs text-zinc-500">{w.duration} mins • {w.exercises.length} exercises</p>
                     </div>
                   </div>
                 ))}
               </div>
            </motion.div>
          )}

          {(activeTab === "billing" || activeTab === "settings") && (
            <motion.div key="placeholder" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center justify-center h-96 bg-zinc-900 border border-zinc-800 rounded-[40px] text-zinc-500 text-center p-8">
              <Settings className="w-16 h-16 mb-4 opacity-50" />
              <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Under Maintenance</h2>
              <p className="max-w-md mx-auto">This sub-system is currently locked for secure OTA upgrades by the engineering team.</p>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};

export default AdminDashboard;
