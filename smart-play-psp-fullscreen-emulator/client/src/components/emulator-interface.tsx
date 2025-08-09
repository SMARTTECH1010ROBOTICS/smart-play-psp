import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Save, 
  FolderOpen, 
  ChevronUp, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight,
  Triangle,
  X,
  Gamepad2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { GameSettings } from "@shared/schema";
import ScrollReveal from "./scroll-reveal";
import FullscreenEmulator from "./fullscreen-emulator";

export default function EmulatorInterface() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showFullscreenEmulator, setShowFullscreenEmulator] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: settings } = useQuery<GameSettings>({
    queryKey: ["/api/settings"],
  });

  const updateSettingsMutation = useMutation({
    mutationFn: async (newSettings: Partial<GameSettings>) => {
      const response = await apiRequest("PUT", "/api/settings", newSettings);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
    },
  });

  const handlePlayPause = () => {
    if (!isPlaying) {
      setShowFullscreenEmulator(true);
    } else {
      setIsPlaying(!isPlaying);
    }
    toast({
      title: isPlaying ? "Game Paused" : "Starting Fullscreen Mode",
      description: isPlaying ? "Emulation paused" : "Launching in fullscreen emulator",
    });
  };

  const handleReset = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsPlaying(false);
      toast({
        title: "Game Reset",
        description: "Emulation has been reset",
      });
    }, 1000);
  };

  const handleSaveState = () => {
    toast({
      title: "Save State Created",
      description: "Game state saved successfully",
    });
  };

  const handleLoadState = () => {
    toast({
      title: "Save State Loaded",
      description: "Game state loaded successfully",
    });
  };

  const handleControlInput = (key: string) => {
    toast({
      title: `Button Pressed: ${key.toUpperCase()}`,
      description: "Control input registered",
    });
  };

  const handleSettingChange = (key: keyof GameSettings, value: any) => {
    updateSettingsMutation.mutate({ [key]: value });
  };

  return (
    <section className="py-16 relative" id="emulator">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-200 to-sky-blue bg-clip-text text-transparent">
              Emulator Interface
            </h2>
            <p className="text-gray-300 text-lg">Full-featured PSP emulation with enhanced graphics</p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="max-w-6xl mx-auto">
            <div className="glass-effect rounded-2xl p-6 hover-lift">
              {/* Emulator Screen */}
              <div className="emulator-screen aspect-video rounded-xl mb-6 flex items-center justify-center relative">
                {!isLoading ? (
                  <div className="text-center animate-fade-in">
                    <motion.div
                      animate={{ 
                        rotate: isPlaying ? 360 : 0,
                        scale: isPlaying ? [1, 1.1, 1] : 1 
                      }}
                      transition={{ 
                        rotate: { duration: 2, repeat: isPlaying ? Infinity : 0, ease: "linear" },
                        scale: { duration: 1, repeat: isPlaying ? Infinity : 0 }
                      }}
                    >
                      <Gamepad2 className="w-16 h-16 text-sky-blue mb-4" />
                    </motion.div>
                    <p className="text-xl text-gray-300">Game Display Area</p>
                    <p className="text-sm text-gray-400 mt-2">
                      {isPlaying ? "Game Running - Enhanced graphics active" : "Enhanced graphics and smooth gameplay"}
                    </p>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-sky-blue mx-auto mb-4"></div>
                    <p className="text-gray-300">Loading Game...</p>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left Controls */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-sky-blue mb-3">Game Controls</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      className="control-button py-3 px-4 glass-effect text-white hover:bg-sky-blue hover:bg-opacity-20"
                      onClick={() => handleControlInput("up")}
                    >
                      <ChevronUp className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      className="control-button py-3 px-4 glass-effect text-white hover:bg-sky-blue hover:bg-opacity-20"
                      onClick={() => handleControlInput("triangle")}
                    >
                      <Triangle className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      className="control-button py-3 px-4 glass-effect text-white hover:bg-sky-blue hover:bg-opacity-20"
                      onClick={() => handleControlInput("left")}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      className="control-button py-3 px-4 glass-effect text-white hover:bg-sky-blue hover:bg-opacity-20"
                      onClick={() => handleControlInput("right")}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      className="control-button py-3 px-4 glass-effect text-white hover:bg-sky-blue hover:bg-opacity-20"
                      onClick={() => handleControlInput("down")}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      className="control-button py-3 px-4 glass-effect text-white hover:bg-sky-blue hover:bg-opacity-20"
                      onClick={() => handleControlInput("x")}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Center Controls */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-sky-blue mb-3">System Controls</h3>
                  <div className="space-y-2">
                    <Button
                      onClick={handlePlayPause}
                      className="w-full glass-effect hover:bg-green-500 hover:bg-opacity-20"
                      variant="outline"
                    >
                      {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                      {isPlaying ? "Pause" : "Play"}
                    </Button>
                    <Button
                      onClick={handleReset}
                      className="w-full glass-effect hover:bg-red-500 hover:bg-opacity-20"
                      variant="outline"
                      disabled={isLoading}
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset
                    </Button>
                    <Button
                      onClick={handleSaveState}
                      className="w-full glass-effect hover:bg-yellow-500 hover:bg-opacity-20"
                      variant="outline"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save State
                    </Button>
                    <Button
                      onClick={handleLoadState}
                      className="w-full glass-effect hover:bg-blue-500 hover:bg-opacity-20"
                      variant="outline"
                    >
                      <FolderOpen className="w-4 h-4 mr-2" />
                      Load State
                    </Button>
                  </div>
                </div>

                {/* Right Controls */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-sky-blue mb-3">Quick Settings</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-300">Graphics Filter</label>
                      <Select
                        value={settings?.graphicsFilter || "none"}
                        onValueChange={(value) => handleSettingChange("graphicsFilter", value)}
                      >
                        <SelectTrigger className="w-32 bg-dark-blue border-sky-blue text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None</SelectItem>
                          <SelectItem value="2x">2x Scale</SelectItem>
                          <SelectItem value="4x">4x Scale</SelectItem>
                          <SelectItem value="aa">Anti-aliasing</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-300">Frame Skip</label>
                      <Select
                        value={settings?.frameSkip || "auto"}
                        onValueChange={(value) => handleSettingChange("frameSkip", value)}
                      >
                        <SelectTrigger className="w-32 bg-dark-blue border-sky-blue text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="auto">Auto</SelectItem>
                          <SelectItem value="off">Off</SelectItem>
                          <SelectItem value="1">1</SelectItem>
                          <SelectItem value="2">2</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-300">Speed</label>
                      <div className="flex items-center space-x-2 flex-1 ml-3">
                        <Slider
                          value={[settings?.emulationSpeed || 100]}
                          onValueChange={([value]) => handleSettingChange("emulationSpeed", value)}
                          max={200}
                          min={50}
                          step={10}
                          className="flex-1"
                        />
                        <span className="text-xs text-gray-400 w-8">
                          {settings?.emulationSpeed || 100}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Fullscreen Emulator */}
      <FullscreenEmulator 
        isOpen={showFullscreenEmulator}
        onClose={() => setShowFullscreenEmulator(false)}
        gameName="God of War: Chains of Olympus"
        gameImage="https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200"
      />
    </section>
  );
}
