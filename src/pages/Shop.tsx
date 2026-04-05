import { Link } from "react-router-dom";
import { ArrowLeft, Activity, Droplets, Flame, Apple, Search, ShoppingCart, Star } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";

const Shop = () => {
  const { products } = useAppContext();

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
          <div className="flex items-center gap-4">
             <div className="relative group hidden sm:block">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground group-focus-within:text-primary" />
              <input type="text" placeholder="Search gear..." className="pl-9 h-10 bg-card border border-border/50 rounded-lg w-64 focus:outline-none focus:border-primary transition-all text-sm font-medium" />
            </div>
            <Button variant="outline" className="gap-2 font-bold border-border/50 bg-card">
              <ShoppingCart className="w-4 h-4" /> Cart (0)
            </Button>
          </div>
        </header>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tight">Pro Shop</h1>
          <p className="text-muted-foreground text-lg">Fuel your progression with elite supplements and gear.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products && products.map((item) => (
            <div key={item.id} className="bg-card border border-border/50 rounded-[32px] overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="h-64 w-full bg-zinc-900 relative overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest text-primary">
                  {item.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 text-primary mb-2">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <h3 className="text-xl font-black mb-2 leading-tight">{item.name}</h3>
                <div className="flex items-end justify-between mt-6">
                  <span className="text-3xl font-black">${item.price}</span>
                  <Button className="bg-primary hover:bg-primary/90 text-black font-black rounded-xl w-12 h-12 flex items-center justify-center p-0">
                    +
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
