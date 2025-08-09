import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Play, Plus, Upload, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Game } from "@shared/schema";
import ScrollReveal from "./scroll-reveal";
import FullscreenEmulator from "./fullscreen-emulator";

export default function GameLibrary() {
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showEmulator, setShowEmulator] = useState(false);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: games = [], isLoading } = useQuery<Game[]>({
    queryKey: ["/api/games"],
  });

  const uploadRomMutation = useMutation({
    mutationFn: async (formData: { fileName: string; fileSize: number }) => {
      const response = await apiRequest("POST", "/api/upload-rom", formData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/games"] });
      setShowUploadDialog(false);
      setUploading(false);
      toast({
        title: "Success",
        description: "ROM uploaded successfully!",
      });
    },
    onError: () => {
      setUploading(false);
      toast({
        title: "Error",
        description: "Failed to upload ROM. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteGameMutation = useMutation({
    mutationFn: async (gameId: string) => {
      await apiRequest("DELETE", `/api/games/${gameId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/games"] });
      toast({
        title: "Success",
        description: "Game removed from library.",
      });
    },
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploading(true);
      uploadRomMutation.mutate({
        fileName: file.name,
        fileSize: file.size,
      });
    }
  };

  const handlePlayGame = (game: Game) => {
    setSelectedGame(game);
    setShowEmulator(true);
    toast({
      title: `Launching ${game.title}`,
      description: "Starting emulation in fullscreen mode...",
    });
  };

  if (isLoading) {
    return (
      <section className="py-16 relative" id="library">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-sky-blue to-accent-blue bg-clip-text text-transparent">
              Game Library
            </h2>
            <p className="text-gray-300 text-lg">Loading your PSP games...</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="glass-effect p-4 animate-pulse">
                <div className="w-full h-48 bg-gray-700 rounded-lg mb-3"></div>
                <div className="h-4 bg-gray-700 rounded mb-2"></div>
                <div className="h-3 bg-gray-700 rounded mb-3"></div>
                <div className="h-8 bg-gray-700 rounded"></div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 relative" id="library">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-sky-blue to-accent-blue bg-clip-text text-transparent">
              Game Library
            </h2>
            <p className="text-gray-300 text-lg">Your PSP games, enhanced and ready to play</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {games.map((game, index) => (
            <ScrollReveal key={game.id} delay={index * 0.1}>
              <motion.div className="game-card glass-effect rounded-xl p-4 hover-lift group">
                <div className="relative">
                  <img
                    src={game.coverUrl || "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"}
                    alt={`${game.title} Cover`}
                    className="w-full h-48 object-cover rounded-lg mb-3"
                  />
                  <button
                    onClick={() => deleteGameMutation.mutate(game.id)}
                    className="absolute top-2 right-2 p-1 bg-red-500 bg-opacity-80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Trash2 className="w-3 h-3 text-white" />
                  </button>
                </div>
                <h3 className="font-semibold text-gray-200 mb-2 truncate" title={game.title}>
                  {game.title}
                </h3>
                <p className="text-gray-400 text-sm mb-3">{game.genre}</p>
                <Button
                  onClick={() => handlePlayGame(game)}
                  className="w-full bg-gradient-to-r from-deep-blue to-sky-blue hover:scale-105 transition-transform duration-300"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Play
                </Button>
              </motion.div>
            </ScrollReveal>
          ))}

          {/* Add ROM Button */}
          <ScrollReveal delay={games.length * 0.1}>
            <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
              <DialogTrigger asChild>
                <div className="glass-effect rounded-xl p-4 hover-lift flex flex-col items-center justify-center text-center border-2 border-dashed border-sky-blue cursor-pointer">
                  <Plus className="w-12 h-12 text-sky-blue mb-4" />
                  <h3 className="font-semibold text-gray-200 mb-2">Add ROM</h3>
                  <p className="text-gray-400 text-sm mb-3">Load new PSP game</p>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-accent-blue to-sky-blue"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Browse
                  </Button>
                </div>
              </DialogTrigger>
              <DialogContent className="glass-effect border-sky-blue/30">
                <DialogHeader>
                  <DialogTitle className="text-gray-300">Upload PSP ROM</DialogTitle>
                  <DialogDescription className="text-gray-400">
                    Select a PSP ROM file to add to your game library
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div>
                    <Label htmlFor="romFile" className="text-gray-300">
                      Select ROM File
                    </Label>
                    <Input
                      id="romFile"
                      type="file"
                      accept=".iso,.cso,.pbp"
                      onChange={handleFileUpload}
                      disabled={uploading}
                      className="mt-2 bg-dark-blue border-sky-blue/30 text-white"
                    />
                  </div>
                  <p className="text-sm text-gray-400">
                    Supported formats: .iso, .cso, .pbp
                  </p>
                  {uploading && (
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-blue mx-auto mb-2"></div>
                      <p className="text-sky-blue">Processing ROM...</p>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </ScrollReveal>
        </div>
      </div>

      {/* Fullscreen Emulator */}
      <FullscreenEmulator 
        isOpen={showEmulator}
        onClose={() => setShowEmulator(false)}
        gameName={selectedGame?.title || "PSP Game"}
        gameImage={selectedGame?.coverUrl || "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200"}
      />
    </section>
  );
}
