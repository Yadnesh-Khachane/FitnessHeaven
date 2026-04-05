import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Heart, MessageCircle, Share2, Activity, Send } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";

const Community = () => {
  const { feed } = useAppContext();
  const [newPost, setNewPost] = useState("");

  const handlePost = () => {
    // Ideally this would save to the server via context.
    console.log("Posting:", newPost);
    setNewPost("");
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-8 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
      
      <div className="container mx-auto max-w-3xl">
        <header className="flex items-center justify-between mb-8">
          <Link to="/dashboard">
            <Button variant="ghost" className="font-bold flex items-center gap-2 text-muted-foreground hover:text-white">
              <ArrowLeft className="w-5 h-5" /> Back
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-primary" />
            <span className="text-xl font-black gradient-text tracking-tight uppercase">Community</span>
          </div>
        </header>

        {/* Post Creation input */}
        <div className="p-6 bg-card border border-border/50 rounded-3xl mb-8 flex gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-primary/20">
            <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&q=80" alt="me" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 relative">
            <textarea 
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Share your workout progress..." 
              className="w-full h-full min-h-[50px] bg-transparent resize-none outline-none font-medium text-white placeholder:text-muted-foreground pt-3"
            />
          </div>
          <Button onClick={handlePost} size="icon" className="w-12 h-12 rounded-full shrink-0 bg-primary hover:bg-primary/90 text-black">
            <Send className="w-5 h-5" />
          </Button>
        </div>

        {/* Feed List */}
        <div className="space-y-6 pb-20">
          {feed.map((post) => (
            <div key={post.id} className={`p-6 rounded-[32px] bg-card border ${post.isTrainer ? 'border-primary/50 shadow-lg shadow-primary/5' : 'border-border/50'}`}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
                  <img src={post.authorImage} alt={post.authorName} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-black flex items-center gap-2">
                    {post.authorName} 
                    {post.isTrainer && <span className="bg-primary/20 text-primary text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">Coach</span>}
                  </h4>
                  <p className="text-xs text-muted-foreground">{post.time}</p>
                </div>
              </div>
              
              <p className="mb-4 text-zinc-300 leading-relaxed font-medium">{post.content}</p>
              
              {post.image && (
                <div className="w-full h-64 rounded-2xl overflow-hidden mb-6">
                  <img src={post.image} alt="post media" className="w-full h-full object-cover" />
                </div>
              )}

              <div className="flex items-center gap-6 border-t border-border/50 pt-4">
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold text-sm">
                  <Heart className="w-5 h-5" /> {post.likes}
                </button>
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold text-sm">
                  <MessageCircle className="w-5 h-5" /> {post.comments}
                </button>
                <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold text-sm ml-auto">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
