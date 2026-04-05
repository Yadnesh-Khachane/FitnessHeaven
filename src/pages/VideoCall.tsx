import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Mic, MicOff, Video, VideoOff, PhoneOff, Settings, Maximize, AlertCircle } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { toast } from "sonner";
import { motion } from "framer-motion";

const VideoCall = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { trainers } = useAppContext();
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const trainer = trainers.find(t => t.id === id) || { name: 'Trainer', image: 'https://images.unsplash.com/photo-1548690312-e3b507d17a12?w=800&q=80' };

  useEffect(() => {
    let mounted = true;

    const startMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (!mounted) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }
        
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        toast.success(`Broadcasting live with ${trainer.name}`);
      } catch (err: any) {
        if (mounted) {
          console.error("Error accessing media devices.", err);
          setError("Cannot access camera/microphone. Please check permissions.");
          toast.error("Camera or microphone access denied.");
        }
      }
    };

    startMedia();

    return () => {
      mounted = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [trainer.name]);

  const toggleMic = () => {
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach(track => {
        track.enabled = !micOn;
      });
    }
    setMicOn(!micOn);
  };

  const toggleVideo = () => {
    if (streamRef.current) {
      streamRef.current.getVideoTracks().forEach(track => {
        track.enabled = !videoOn;
      });
    }
    setVideoOn(!videoOn);
  };

  const endCall = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    toast.error("Call ended.");
    navigate("/dashboard");
  };

  return (
    <div className="h-screen w-full bg-black flex flex-col relative overflow-hidden">
      {/* Background Main Video (Trainer) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        {/* Simulate Video Stream effect */}
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover opacity-80" />
        <div className="absolute top-8 left-8 z-20">
          <Badge className="bg-black/50 backdrop-blur-md text-white border-none py-1.5 px-4 font-bold text-sm tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> REC | {trainer.name}
          </Badge>
        </div>
      </div>

      {/* Picture in Picture (User's real camera) */}
      <motion.div 
        drag
        dragConstraints={{ top: 0, left: 0, right: window.innerWidth - 200, bottom: window.innerHeight - 300 }}
        className="absolute bottom-32 right-8 w-48 h-72 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 z-30 cursor-move bg-zinc-900"
      >
        {error ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
            <AlertCircle className="w-8 h-8 text-red-500 mb-2" />
            <p className="text-xs text-muted-foreground">{error}</p>
          </div>
        ) : (
          <>
            <video 
              ref={videoRef}
              autoPlay 
              playsInline 
              muted // Important: mute local video to prevent feedback loop
              className={`w-full h-full object-cover transform scale-x-[-1] transition-opacity duration-300 ${videoOn ? 'opacity-100' : 'opacity-0'}`}
            />
            {!videoOn && !error && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900">
                <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center text-white font-black">ME</div>
              </div>
            )}
            
            {/* Local status indicator */}
            <div className="absolute bottom-2 left-2 flex gap-1 z-10">
              {!micOn && <div className="p-1 bg-red-500 rounded-md"><MicOff className="w-3 h-3 text-white" /></div>}
              {!videoOn && <div className="p-1 bg-red-500 rounded-md"><VideoOff className="w-3 h-3 text-white" /></div>}
            </div>
          </>
        )}
      </motion.div>

      {/* Controls Bar */}
      <div className="absolute bottom-8 inset-x-0 z-40 flex justify-center">
        <div className="backdrop-blur-xl bg-black/60 border border-white/10 px-8 py-4 rounded-full flex gap-6 items-center shadow-2xl">
          <button 
            onClick={toggleMic} 
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${micOn ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
          >
            {micOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </button>
          <button 
            onClick={toggleVideo} 
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${videoOn ? 'bg-zinc-800 hover:bg-zinc-700 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
          >
            {videoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
          </button>
          
          <div className="w-px h-8 bg-zinc-700 mx-2" />

          <button onClick={endCall} className="w-16 h-14 rounded-[20px] flex items-center justify-center bg-red-600 hover:bg-red-700 text-white transition-colors shadow-lg shadow-red-600/20">
            <PhoneOff className="w-6 h-6" />
          </button>
          
          <div className="w-px h-8 bg-zinc-700 mx-2" />
          
          <button className="w-12 h-12 rounded-full flex items-center justify-center bg-transparent hover:bg-zinc-800 text-white transition-colors">
            <Maximize className="w-5 h-5" />
          </button>
          <button className="w-12 h-12 rounded-full flex items-center justify-center bg-transparent hover:bg-zinc-800 text-white transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Needed locally since we used Badge without importing it from ui
const Badge = ({ children, className }: any) => <div className={`rounded-xl ${className}`}>{children}</div>;

export default VideoCall;
