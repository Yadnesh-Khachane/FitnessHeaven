import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, ScheduleItem } from '@/data/db';

const API_URL = 'http://localhost:5000';

interface AppContextType {
  user: User | null;
  login: (email: string, name: string, role?: 'user' | 'admin' | 'trainer') => Promise<void>;
  logout: () => void;
  updateProfile: (data: any) => Promise<void>;
  profileData: any;
  scheduleItems: ScheduleItem[];
  addScheduleItem: (item: Omit<ScheduleItem, 'id'>) => Promise<void>;
  workouts: any[];
  trainers: any[];
  feed: any[];
  nutrition: any[];
  products: any[];
  fetchPlatformData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('FH_USER');
    return saved ? JSON.parse(saved) : null;
  });

  const [profileData, setProfileData] = useState(() => {
    const saved = localStorage.getItem('FH_PROFILE');
    return saved ? JSON.parse(saved) : { name: '', email: '', level: 'Beginner', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&q=80', preferences: { notifications: true, darkMode: true }};
  });

  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>([]);
  const [workouts, setWorkouts] = useState<any[]>([]);
  const [trainers, setTrainers] = useState<any[]>([]);
  const [feed, setFeed] = useState<any[]>([]);
  const [nutrition, setNutrition] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  const fetchPlatformData = async () => {
    try {
      const [wRes, tRes, fRes, nRes, pRes] = await Promise.all([
        fetch(`${API_URL}/workouts`),
        fetch(`${API_URL}/trainers`),
        fetch(`${API_URL}/feed`),
        fetch(`${API_URL}/nutrition`),
        fetch(`${API_URL}/products`),
      ]);
      setWorkouts(await wRes.json());
      setTrainers(await tRes.json());
      setFeed(await fRes.json());
      setNutrition(await nRes.json());
      setProducts(await pRes.json());
    } catch (error) {
      console.warn("API Server not reachable, check if json-server is running.");
    }
  };

  useEffect(() => {
    fetchPlatformData();
  }, []);

  useEffect(() => {
    localStorage.setItem('FH_USER', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('FH_PROFILE', JSON.stringify(profileData));
  }, [profileData]);

  const login = async (email: string, name: string, role: 'user' | 'admin' | 'trainer' = 'user') => {
    try {
      const res = await fetch(`${API_URL}/users?email=${email}`);
      const users = await res.json();
      
      let finalUser;
      if (users.length > 0) {
        finalUser = users[0];
      } else {
        // Create new user in json-server if not found (simulating signup)
        const newPayload = { email, name, role, verified: true };
        const createRes = await fetch(`${API_URL}/users`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newPayload)
        });
        finalUser = await createRes.json();
      }

      setUser(finalUser);
      setProfileData((prev: any) => ({ ...prev, name: finalUser.name, email: finalUser.email }));
    } catch (e) {
      // Fallback
      setUser({ id: Date.now().toString(), email, name, verified: true, role });
      setProfileData((prev: any) => ({ ...prev, name, email }));
    }
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = async (data: any) => {
    setProfileData((prev: any) => ({ ...prev, ...data }));
    if (data.name && user) {
      setUser({ ...user, name: data.name });
    }
  };

  const addScheduleItem = async (item: Omit<ScheduleItem, 'id'>) => {
    try {
       const createRes = await fetch(`${API_URL}/schedule`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item)
        });
        const newItem = await createRes.json();
        setScheduleItems((prev) => [...prev, newItem]);
    } catch (e) {
      setScheduleItems((prev) => [...prev, { ...item, id: Date.now().toString() } as ScheduleItem]);
    }
  };

  return (
    <AppContext.Provider value={{ 
      user, login, logout, updateProfile, profileData, 
      scheduleItems, addScheduleItem, 
      workouts, trainers, feed, nutrition, products,
      fetchPlatformData 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
