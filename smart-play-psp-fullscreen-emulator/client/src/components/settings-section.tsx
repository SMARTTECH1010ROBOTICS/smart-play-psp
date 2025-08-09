import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Settings, Volume2, Gamepad2, Monitor, Wifi, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { GameSettings } from "@shared/schema";
import ScrollReveal from "./scroll-reveal";

export default function SettingsSection() {
  const [audioVolume, setAudioVolume] = useState([80]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [enableMultiplayer, setEnableMultiplayer] = useState(true);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: settings, isLoading } = useQuery<GameSettings>({
    queryKey: ["/api/settings"],
  });

  const updateSettingsMutation = useMutation({
    mutationFn: async (newSettings: Partial<GameSettings>) => {
      const response = await apiRequest("PUT", "/api/settings", newSettings);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({
        title: "Settings Saved",
        description: "Your preferences have been updated successfully.",
      });
    },
  });

  const handleSaveSettings = () => {
    updateSettingsMutation.mutate({
      graphicsFilter: settings?.graphicsFilter || "none",
      frameSkip: settings?.frameSkip || "auto",
      emulationSpeed: settings?.emulationSpeed || 100,
    });
  };

  const handleSettingChange = (key: keyof GameSettings, value: any) => {
    updateSettingsMutation.mutate({ [key]: value });
  };

  if (isLoading) {
    return (
      <section className="py-16 relative" id="settings">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-sky-blue to-accent-blue bg-clip-text text-transparent">
              Settings
            </h2>
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-blue mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 relative" id="settings">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-sky-blue to-accent-blue bg-clip-text text-transparent">
              Settings
            </h2>
            <p className="text-gray-300 text-lg">Configure your emulation preferences</p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="max-w-4xl mx-auto">
            <Card className="glass-effect p-6 hover-lift">
              <Tabs defaultValue="graphics" className="w-full">
                <TabsList className="grid w-full grid-cols-4 glass-effect">
                  <TabsTrigger value="graphics" className="flex items-center gap-2">
                    <Monitor className="w-4 h-4" />
                    Graphics
                  </TabsTrigger>
                  <TabsTrigger value="audio" className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4" />
                    Audio
                  </TabsTrigger>
                  <TabsTrigger value="controls" className="flex items-center gap-2">
                    <Gamepad2 className="w-4 h-4" />
                    Controls
                  </TabsTrigger>
                  <TabsTrigger value="network" className="flex items-center gap-2">
                    <Wifi className="w-4 h-4" />
                    Network
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="graphics" className="space-y-6 mt-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-semibold text-sky-blue mb-4">Graphics Settings</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-gray-300">Graphics Filter</Label>
                        <Select
                          value={settings?.graphicsFilter || "none"}
                          onValueChange={(value) => handleSettingChange("graphicsFilter", value)}
                        >
                          <SelectTrigger className="bg-dark-blue border-sky-blue text-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            <SelectItem value="2x">2x Scale</SelectItem>
                            <SelectItem value="4x">4x Scale</SelectItem>
                            <SelectItem value="aa">Anti-aliasing</SelectItem>
                            <SelectItem value="hqx">HQx Filter</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-gray-300">Frame Skip</Label>
                        <Select
                          value={settings?.frameSkip || "auto"}
                          onValueChange={(value) => handleSettingChange("frameSkip", value)}
                        >
                          <SelectTrigger className="bg-dark-blue border-sky-blue text-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="auto">Auto</SelectItem>
                            <SelectItem value="off">Off</SelectItem>
                            <SelectItem value="1">Skip 1</SelectItem>
                            <SelectItem value="2">Skip 2</SelectItem>
                            <SelectItem value="3">Skip 3</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-gray-300">Emulation Speed</Label>
                        <div className="flex items-center space-x-3">
                          <Slider
                            value={[settings?.emulationSpeed || 100]}
                            onValueChange={([value]) => handleSettingChange("emulationSpeed", value)}
                            max={200}
                            min={25}
                            step={5}
                            className="flex-1"
                          />
                          <span className="text-sm text-gray-400 w-12">
                            {settings?.emulationSpeed || 100}%
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor="fullscreen" className="text-gray-300">
                          Fullscreen Mode
                        </Label>
                        <Switch
                          id="fullscreen"
                          checked={isFullscreen}
                          onCheckedChange={setIsFullscreen}
                        />
                      </div>
                    </div>
                  </motion.div>
                </TabsContent>

                <TabsContent value="audio" className="space-y-6 mt-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-semibold text-sky-blue mb-4">Audio Settings</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-gray-300">Master Volume</Label>
                        <div className="flex items-center space-x-3">
                          <Slider
                            value={audioVolume}
                            onValueChange={setAudioVolume}
                            max={100}
                            step={1}
                            className="flex-1"
                          />
                          <span className="text-sm text-gray-400 w-12">
                            {audioVolume[0]}%
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-gray-300">Audio Quality</Label>
                        <Select defaultValue="high">
                          <SelectTrigger className="bg-dark-blue border-sky-blue text-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low (22kHz)</SelectItem>
                            <SelectItem value="medium">Medium (44kHz)</SelectItem>
                            <SelectItem value="high">High (48kHz)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor="audio-sync" className="text-gray-300">
                          Audio Sync
                        </Label>
                        <Switch id="audio-sync" defaultChecked />
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor="reverb" className="text-gray-300">
                          Reverb Effect
                        </Label>
                        <Switch id="reverb" />
                      </div>
                    </div>
                  </motion.div>
                </TabsContent>

                <TabsContent value="controls" className="space-y-6 mt-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-semibold text-sky-blue mb-4">Control Settings</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-gray-300">Control Scheme</Label>
                        <Select defaultValue="psp">
                          <SelectTrigger className="bg-dark-blue border-sky-blue text-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="psp">Default PSP</SelectItem>
                            <SelectItem value="ps4">PlayStation 4</SelectItem>
                            <SelectItem value="xbox">Xbox Controller</SelectItem>
                            <SelectItem value="custom">Custom</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-gray-300">Analog Sensitivity</Label>
                        <div className="flex items-center space-x-3">
                          <Slider
                            defaultValue={[50]}
                            max={100}
                            step={1}
                            className="flex-1"
                          />
                          <span className="text-sm text-gray-400 w-12">50%</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor="vibration" className="text-gray-300">
                          Vibration
                        </Label>
                        <Switch id="vibration" defaultChecked />
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor="touch-controls" className="text-gray-300">
                          Touch Controls
                        </Label>
                        <Switch id="touch-controls" defaultChecked />
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button className="w-full md:w-auto bg-gradient-to-r from-deep-blue to-sky-blue">
                        Configure Key Mapping
                      </Button>
                    </div>
                  </motion.div>
                </TabsContent>

                <TabsContent value="network" className="space-y-6 mt-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-semibold text-sky-blue mb-4">Network Settings</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="multiplayer" className="text-gray-300">
                          Enable Multiplayer
                        </Label>
                        <Switch
                          id="multiplayer"
                          checked={enableMultiplayer}
                          onCheckedChange={setEnableMultiplayer}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <Label htmlFor="cloud-sync" className="text-gray-300">
                          Cloud Sync
                        </Label>
                        <Switch id="cloud-sync" defaultChecked />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-gray-300">Server Region</Label>
                        <Select defaultValue="us-west">
                          <SelectTrigger className="bg-dark-blue border-sky-blue text-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="us-west">US West</SelectItem>
                            <SelectItem value="us-east">US East</SelectItem>
                            <SelectItem value="europe">Europe</SelectItem>
                            <SelectItem value="asia">Asia Pacific</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-gray-300">Connection Quality</Label>
                        <Select defaultValue="auto">
                          <SelectTrigger className="bg-dark-blue border-sky-blue text-gray-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="auto">Auto</SelectItem>
                            <SelectItem value="high">High Quality</SelectItem>
                            <SelectItem value="balanced">Balanced</SelectItem>
                            <SelectItem value="fast">Fast Connection</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="pt-4 flex gap-4">
                      <Button className="bg-gradient-to-r from-deep-blue to-sky-blue">
                        Test Connection
                      </Button>
                      <Button variant="outline" className="glass-effect border-sky-blue text-gray-300">
                        Reset Network Settings
                      </Button>
                    </div>
                  </motion.div>
                </TabsContent>

                <div className="flex justify-end pt-6 border-t border-gray-700 mt-8">
                  <Button
                    onClick={handleSaveSettings}
                    className="bg-gradient-to-r from-accent-blue to-sky-blue hover:scale-105 transition-transform duration-300"
                    disabled={updateSettingsMutation.isPending}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {updateSettingsMutation.isPending ? "Saving..." : "Save All Settings"}
                  </Button>
                </div>
              </Tabs>
            </Card>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}