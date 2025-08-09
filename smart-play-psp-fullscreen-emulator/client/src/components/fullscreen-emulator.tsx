import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Save, 
  Upload, 
  Settings, 
  Volume2, 
  Pause, 
  Play,
  RotateCcw,
  Maximize,
  Minimize,
  Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";

interface FullscreenEmulatorProps {
  isOpen: boolean;
  onClose: () => void;
  gameName?: string;
  gameImage?: string;
}

export default function FullscreenEmulator({ 
  isOpen, 
  onClose, 
  gameName = "God of War: Chains of Olympus",
  gameImage = "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200"
}: FullscreenEmulatorProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [volume, setVolume] = useState([80]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [saveStates, setSaveStates] = useState([
    { id: 1, name: "Auto Save", date: "2024-08-08 23:15", screenshot: gameImage },
    { id: 2, name: "Chapter 5", date: "2024-08-08 22:45", screenshot: gameImage },
    { id: 3, name: "Boss Fight", date: "2024-08-08 22:20", screenshot: gameImage },
  ]);
  const emulatorRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Handle ESC key to show/hide menu
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (event.key === "Escape") {
        event.preventDefault();
        setShowMenu(!showMenu);
        if (isPlaying) {
          setIsPlaying(false);
        }
      }
      
      // Game controls
      if (!showMenu) {
        switch (event.key.toLowerCase()) {
          case "p":
            setIsPlaying(!isPlaying);
            break;
          case "r":
            handleReset();
            break;
          case "f":
            toggleFullscreen();
            break;
        }
      }
    };

    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, [isOpen, showMenu, isPlaying]);

  const handleSaveState = (slotId: number) => {
    const newSave = {
      id: slotId,
      name: `Save Slot ${slotId}`,
      date: new Date().toLocaleString(),
      screenshot: gameImage
    };
    
    setSaveStates(prev => 
      prev.map(save => save.id === slotId ? newSave : save)
    );
    
    toast({
      title: "Game Saved",
      description: `State saved to slot ${slotId}`,
    });
    
    setShowMenu(false);
    setIsPlaying(true);
  };

  const handleLoadState = (save: any) => {
    toast({
      title: "Game Loaded",
      description: `Loaded state: ${save.name}`,
    });
    
    setShowMenu(false);
    setIsPlaying(true);
  };

  const handleReset = () => {
    toast({
      title: "Game Reset",
      description: "Restarting from beginning",
    });
    setIsPlaying(true);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && emulatorRef.current) {
      emulatorRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const resumeGame = () => {
    setShowMenu(false);
    setIsPlaying(true);
  };

  if (!isOpen) return null;

  return (
    <div 
      ref={emulatorRef}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
    >
      {/* Game Display Area */}
      <div className="w-full h-full relative flex items-center justify-center">
        {/* Main Game Screen */}
        <div className="w-full max-w-6xl aspect-video bg-gradient-to-br from-gray-900 to-black rounded-lg relative overflow-hidden border-4 border-gray-700">
          {/* Game Preview */}
          <div className="w-full h-full relative">
            <img 
              src={gameImage}
              alt={gameName}
              className="w-full h-full object-cover"
            />
            
            {/* Game HUD Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent">
              {/* Top HUD */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                <div className="bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2">
                  <h3 className="text-white font-semibold text-lg">{gameName}</h3>
                  <p className="text-green-400 text-sm">
                    {isPlaying ? "● Playing" : "⏸ Paused"}
                  </p>
                </div>
                
                <div className="flex space-x-2">
                  <Button
                    onClick={toggleFullscreen}
                    size="sm"
                    variant="outline"
                    className="bg-black/70 backdrop-blur-sm border-gray-600 text-white hover:bg-gray-800"
                  >
                    {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
                  </Button>
                  <Button
                    onClick={onClose}
                    size="sm"
                    variant="outline"
                    className="bg-black/70 backdrop-blur-sm border-gray-600 text-white hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Bottom HUD */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div className="bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2">
                  <div className="flex items-center space-x-4">
                    <Button
                      onClick={() => setIsPlaying(!isPlaying)}
                      size="sm"
                      className="bg-sky-blue hover:bg-sky-blue/80"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </Button>
                    <div className="flex items-center space-x-2">
                      <Volume2 className="w-4 h-4 text-white" />
                      <Slider
                        value={volume}
                        onValueChange={setVolume}
                        max={100}
                        step={1}
                        className="w-20"
                      />
                      <span className="text-white text-sm w-8">{volume[0]}%</span>
                    </div>
                  </div>
                </div>

                <div className="text-white text-sm bg-black/70 backdrop-blur-sm rounded-lg px-3 py-2">
                  Press <span className="bg-gray-700 px-2 py-1 rounded text-xs">ESC</span> for menu
                </div>
              </div>

              {/* Pause Overlay */}
              {!isPlaying && !showMenu && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-black/80 backdrop-blur-sm rounded-2xl p-8 text-center"
                  >
                    <Pause className="w-16 h-16 text-white mx-auto mb-4" />
                    <h3 className="text-white text-2xl font-bold mb-2">Game Paused</h3>
                    <p className="text-gray-300 mb-4">Press ESC for options or click play to continue</p>
                    <Button
                      onClick={resumeGame}
                      className="bg-sky-blue hover:bg-sky-blue/80"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Resume
                    </Button>
                  </motion.div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ESC Menu Overlay */}
        <AnimatePresence>
          {showMenu && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-10"
            >
              <div className="w-full max-w-4xl h-full max-h-5xl p-8 overflow-y-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
                  {/* Save States */}
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Card className="glass-effect p-6 h-full">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-semibold text-white flex items-center">
                          <Save className="w-5 h-5 mr-2 text-sky-blue" />
                          Save States
                        </h3>
                      </div>

                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        {[1, 2, 3, 4, 5, 6].map((slotId) => {
                          const existingSave = saveStates.find(s => s.id === slotId);
                          return (
                            <motion.div
                              key={slotId}
                              className="glass-effect rounded-lg p-4 hover-lift"
                              whileHover={{ scale: 1.02 }}
                            >
                              <div className="flex items-center space-x-4">
                                <div className="w-16 h-12 bg-gray-700 rounded overflow-hidden">
                                  {existingSave && (
                                    <img 
                                      src={existingSave.screenshot} 
                                      alt={`Save ${slotId}`}
                                      className="w-full h-full object-cover"
                                    />
                                  )}
                                </div>
                                <div className="flex-1">
                                  <p className="text-white font-medium">
                                    Slot {slotId} {existingSave ? `- ${existingSave.name}` : "- Empty"}
                                  </p>
                                  {existingSave && (
                                    <p className="text-gray-400 text-sm">{existingSave.date}</p>
                                  )}
                                </div>
                                <Button
                                  onClick={() => handleSaveState(slotId)}
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  Save
                                </Button>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </Card>
                  </motion.div>

                  {/* Load States */}
                  <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Card className="glass-effect p-6 h-full">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-semibold text-white flex items-center">
                          <Upload className="w-5 h-5 mr-2 text-accent-blue" />
                          Load States
                        </h3>
                      </div>

                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        {saveStates.map((save) => (
                          <motion.div
                            key={save.id}
                            className="glass-effect rounded-lg p-4 hover-lift"
                            whileHover={{ scale: 1.02 }}
                          >
                            <div className="flex items-center space-x-4">
                              <div className="w-16 h-12 bg-gray-700 rounded overflow-hidden">
                                <img 
                                  src={save.screenshot} 
                                  alt={save.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1">
                                <p className="text-white font-medium">{save.name}</p>
                                <p className="text-gray-400 text-sm">{save.date}</p>
                              </div>
                              <Button
                                onClick={() => handleLoadState(save)}
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700"
                              >
                                Load
                              </Button>
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      {/* Quick Actions */}
                      <div className="mt-6 space-y-3 border-t border-gray-700 pt-6">
                        <Button
                          onClick={handleReset}
                          variant="outline"
                          className="w-full glass-effect border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black"
                        >
                          <RotateCcw className="w-4 h-4 mr-2" />
                          Reset Game
                        </Button>
                        
                        <Button
                          onClick={resumeGame}
                          className="w-full bg-gradient-to-r from-sky-blue to-accent-blue"
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Resume Game
                        </Button>

                        <Button
                          onClick={onClose}
                          variant="outline"
                          className="w-full glass-effect border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Exit to Menu
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}