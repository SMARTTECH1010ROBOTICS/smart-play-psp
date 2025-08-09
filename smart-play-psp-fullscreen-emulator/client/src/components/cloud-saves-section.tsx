import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Cloud, Download, Upload, Trash2, RefreshCw, HardDrive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { SaveState, Game } from "@shared/schema";
import ScrollReveal from "./scroll-reveal";
import { format } from "date-fns";

export default function CloudSavesSection() {
  const [syncProgress, setSyncProgress] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: games = [] } = useQuery<Game[]>({
    queryKey: ["/api/games"],
  });

  // Mock cloud save states data
  const [cloudSaves] = useState([
    {
      id: "save1",
      gameId: games[0]?.id || "game1",
      gameTitle: "God of War: Chains of Olympus",
      stateName: "Chapter 5 - Temple",
      lastSync: new Date(),
      size: "2.1 MB",
      cloudStatus: "synced",
    },
    {
      id: "save2", 
      gameId: games[1]?.id || "game2",
      gameTitle: "Gran Turismo PSP",
      stateName: "Championship Mode",
      lastSync: new Date(Date.now() - 3600000),
      size: "1.8 MB",
      cloudStatus: "pending",
    },
    {
      id: "save3",
      gameId: games[2]?.id || "game3", 
      gameTitle: "Final Fantasy VII: Crisis Core",
      stateName: "Mission 7-3-1",
      lastSync: new Date(Date.now() - 7200000),
      size: "3.2 MB",
      cloudStatus: "synced",
    },
  ]);

  const handleSyncAll = async () => {
    setIsSyncing(true);
    setSyncProgress(0);
    
    const interval = setInterval(() => {
      setSyncProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSyncing(false);
          toast({
            title: "Sync Complete",
            description: "All save states have been synchronized to the cloud.",
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDownloadSave = (saveId: string, saveTitle: string) => {
    toast({
      title: "Downloading Save State",
      description: `Downloading ${saveTitle} from cloud storage.`,
    });
  };

  const handleUploadSave = (gameTitle: string) => {
    toast({
      title: "Uploading Save State", 
      description: `Uploading ${gameTitle} save to cloud storage.`,
    });
  };

  const handleDeleteCloudSave = (saveId: string, saveTitle: string) => {
    toast({
      title: "Save State Deleted",
      description: `${saveTitle} has been removed from cloud storage.`,
      variant: "destructive",
    });
  };

  return (
    <section className="py-16 relative" id="cloud-saves">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-sky-blue to-accent-blue bg-clip-text text-transparent">
              Cloud Save Synchronization
            </h2>
            <p className="text-gray-300 text-lg">Access your save states from anywhere</p>
          </div>
        </ScrollReveal>

        <div className="max-w-6xl mx-auto space-y-6">
          {/* Cloud Storage Overview */}
          <ScrollReveal>
            <Card className="glass-effect p-6 hover-lift">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <motion.div
                    className="w-12 h-12 bg-gradient-to-r from-deep-blue to-sky-blue rounded-full flex items-center justify-center"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Cloud className="w-6 h-6 text-gray-300" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-semibold text-sky-blue">Cloud Storage Status</h3>
                    <p className="text-gray-400">3 games • 7.1 MB used of 1 GB</p>
                  </div>
                </div>
                <Button
                  onClick={handleSyncAll}
                  disabled={isSyncing}
                  className="bg-gradient-to-r from-accent-blue to-sky-blue hover:scale-105 transition-transform duration-300"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
                  {isSyncing ? 'Syncing...' : 'Sync All'}
                </Button>
              </div>

              {isSyncing && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-300">Synchronizing save states</span>
                    <span className="text-sm text-sky-blue">{syncProgress}%</span>
                  </div>
                  <Progress value={syncProgress} className="h-2" />
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="bg-dark-blue/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-sky-blue mb-1">3</div>
                  <div className="text-sm text-gray-400">Games Synced</div>
                </div>
                <div className="bg-dark-blue/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-accent-blue mb-1">7.1</div>
                  <div className="text-sm text-gray-400">MB Used</div>
                </div>
                <div className="bg-dark-blue/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-sky-blue mb-1">1 GB</div>
                  <div className="text-sm text-gray-400">Total Space</div>
                </div>
                <div className="bg-dark-blue/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-400 mb-1">99%</div>
                  <div className="text-sm text-gray-400">Available</div>
                </div>
              </div>
            </Card>
          </ScrollReveal>

          {/* Cloud Save States List */}
          <ScrollReveal>
            <Card className="glass-effect p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-300">Cloud Save States</h3>
                <div className="flex items-center space-x-2">
                  <HardDrive className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-400">Last sync: Just now</span>
                </div>
              </div>

              <div className="space-y-4">
                {cloudSaves.map((save, index) => (
                  <ScrollReveal key={save.id} delay={index * 0.1}>
                    <motion.div
                      className="glass-effect rounded-lg p-4 hover-lift"
                      whileHover={{ scale: 1.01 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`w-3 h-3 rounded-full ${
                            save.cloudStatus === 'synced' ? 'bg-green-400' : 'bg-yellow-400'
                          } animate-pulse`}></div>
                          <div>
                            <h4 className="font-semibold text-gray-300">{save.gameTitle}</h4>
                            <p className="text-sm text-gray-400">{save.stateName}</p>
                            <p className="text-xs text-gray-500">
                              Last sync: {format(save.lastSync, 'MMM d, yyyy h:mm a')} • {save.size}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDownloadSave(save.id, save.stateName)}
                            className="glass-effect border-sky-blue text-gray-300 hover:bg-sky-blue hover:bg-opacity-20"
                          >
                            <Download className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleUploadSave(save.gameTitle)}
                            className="glass-effect border-accent-blue text-gray-300 hover:bg-accent-blue hover:bg-opacity-20"
                          >
                            <Upload className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteCloudSave(save.id, save.stateName)}
                            className="glass-effect border-red-500 text-gray-300 hover:bg-red-500 hover:bg-opacity-20"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  </ScrollReveal>
                ))}
              </div>
            </Card>
          </ScrollReveal>

          {/* Cloud Sync Settings */}
          <ScrollReveal>
            <Card className="glass-effect p-6">
              <h3 className="text-xl font-semibold text-sky-blue mb-4">Sync Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Auto-sync on game close</span>
                    <div className="w-12 h-6 bg-sky-blue rounded-full relative">
                      <div className="w-5 h-5 bg-gray-300 rounded-full absolute top-0.5 right-0.5"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Compress save states</span>
                    <div className="w-12 h-6 bg-sky-blue rounded-full relative">
                      <div className="w-5 h-5 bg-gray-300 rounded-full absolute top-0.5 right-0.5"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Wi-Fi only sync</span>
                    <div className="w-12 h-6 bg-gray-600 rounded-full relative">
                      <div className="w-5 h-5 bg-gray-300 rounded-full absolute top-0.5 left-0.5"></div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Button className="w-full bg-gradient-to-r from-deep-blue to-sky-blue">
                    Backup All Saves Now
                  </Button>
                  <Button variant="outline" className="w-full glass-effect border-sky-blue text-gray-300">
                    Restore from Backup
                  </Button>
                  <Button variant="outline" className="w-full glass-effect border-red-500 text-gray-300">
                    Clear Cloud Storage
                  </Button>
                </div>
              </div>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}