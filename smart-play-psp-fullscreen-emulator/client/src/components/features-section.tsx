import { motion } from "framer-motion";
import { Users, Cloud, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import ScrollReveal from "./scroll-reveal";

export default function FeaturesSection() {
  const { toast } = useToast();

  const features = [
    {
      icon: Users,
      title: "Multiplayer Gaming",
      description: "Connect with friends for PSP multiplayer games over the internet",
      action: "Configure",
      color: "from-deep-blue to-sky-blue",
      onClick: () => toast({
        title: "Multiplayer Setup",
        description: "Opening multiplayer configuration...",
      }),
    },
    {
      icon: Cloud,
      title: "Cloud Synchronization",
      description: "Sync your save states across all your devices seamlessly",
      action: "Setup Sync",
      color: "from-accent-blue to-sky-blue",
      onClick: () => toast({
        title: "Cloud Sync",
        description: "Configuring cloud synchronization...",
      }),
    },
    {
      icon: Wand2,
      title: "Graphics Filters",
      description: "Advanced upscaling and filters to enhance visual quality",
      action: "Enhance",
      color: "from-deep-blue to-accent-blue",
      onClick: () => toast({
        title: "Graphics Enhancement",
        description: "Opening graphics settings...",
      }),
    },
  ];

  return (
    <section className="py-16 relative" id="multiplayer">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-sky-blue to-accent-blue bg-clip-text text-transparent">
              Advanced Features
            </h2>
            <p className="text-gray-300 text-lg">Professional-grade emulation with modern enhancements</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <ScrollReveal key={feature.title} delay={index * 0.1}>
                <motion.div
                  className="glass-effect rounded-xl p-6 hover-lift text-center"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4 animate-glow`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-300 mb-4">{feature.description}</p>
                  <Button
                    onClick={feature.onClick}
                    className={`bg-gradient-to-r ${feature.color} hover:scale-105 transition-transform duration-300`}
                  >
                    {feature.action}
                  </Button>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
